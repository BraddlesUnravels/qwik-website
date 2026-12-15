#!/usr/bin/env python3
"""Local structural and deterministic shell fixture tests; no agent or deployment execution.
Requires Python 3, PyYAML, Bash. Run: python validation/validate.py
"""
import json
import os
from pathlib import Path
import re
import subprocess
import tempfile
import yaml

ROOT = Path(__file__).resolve().parents[1]
passes = 0
def check(name, predicate):
    global passes
    assert predicate, name
    print("PASS", name)
    passes += 1

def front(p):
    return yaml.safe_load(p.read_text().split("---", 2)[1])

agents = list((ROOT/"agents").glob("*.agent.md"))
standards = {p.parent.name:p for p in (ROOT/"standards").glob("*/STANDARD.md")}
skills = list((ROOT/"skills").glob("*/SKILL.md"))
check("8 agents, 12 standards, 15 skills", (len(agents),len(standards),len(skills))==(8,12,15))
check("only Coordinator and Research Lead user-invocable", {front(p)["name"] for p in agents if front(p).get("user-invocable") is True}=={"Coordinator","Research Lead"})
check("unique named agents",len({front(p)["name"] for p in agents})==len(agents))
for k,p in standards.items():
    f=front(p)
    check("resolved standard metadata "+k, f["id"]==k and set(f.get("related",[]))<=set(standards))
for p in skills:
    check("skill name matches directory "+p.parent.name,front(p)["name"]==p.parent.name)
for p in list(standards.values())+agents+[p for p in skills if p.parent.name.startswith("speckit-") or p.parent.name in ("start-assignment","code-review")]:
    s=p.read_text()
    check("no retired standard references "+str(p.relative_to(ROOT)),not re.search(r"review-iteration|review-and-handoff|(?<!s)agent-collaboration",s))
    for link in re.findall(r"\]\(([^)]+\.md)\)",s):
        if "://" not in link:
            check("relative shared reference resolves "+str(p.relative_to(ROOT))+" -> "+link,(p.parent/link).is_file())
for p in (ROOT/"scripts").glob("*.sh"):
    check("bash syntax "+p.name,subprocess.run(["bash","-n",str(p)]).returncode==0)
for p in (ROOT/"workflows").glob("*.yml"):
    doc=yaml.load(p.read_text(),Loader=yaml.BaseLoader)
    check("workflow YAML "+p.name,"on" in doc and "jobs" in doc)
    for job in doc["jobs"].values():
        for step in job.get("steps",[]):
            if "uses" in step:
                check("full SHA syntax: "+step.get("name",step["uses"]),bool(re.search(r"@[0-9a-f]{40}$",step["uses"])))
            if "run" in step:
                # GitHub expressions are expanded before shell startup; remove for syntax-only validation.
                run=re.sub(r"\$\{\{.*?\}\}","fixture",step["run"])
                check("workflow Bash syntax: "+step.get("name","unnamed"),subprocess.run(["bash","-n"],input=run,text=True).returncode==0)

# Deterministic external process fixture. No Docker daemon, network or cloud calls.
with tempfile.TemporaryDirectory() as t:
    d=Path(t); bin=d/"bin"; bin.mkdir(); temp=d/"temp"; temp.mkdir()
    docker=bin/"docker"
    docker.write_text("""#!/usr/bin/env bash
printf '%s\\n' "$*" >> "$FIXTURE_LOG"
case "$1" in
create) [[ "${FIXTURE_CASE}" != create-fail ]] || exit 8; printf 'fixture-container\\n';;
start) [[ "${FIXTURE_CASE}" != start-fail ]] || exit 9;;
port) printf '127.0.0.1:43219\\n';;
rm|logs) :;;
*) exit 22;;
esac
""")
    curl=bin/"curl"
    curl.write_text("""#!/usr/bin/env python3
import os,sys,pathlib
args=sys.argv[1:]; url=args[-1]
kind=os.environ["FIXTURE_CASE"]
with open(os.environ["FIXTURE_LOG"],"a") as f: f.write("curl "+url+" "+str("--max-time" in args)+"\\n")
if kind=="transport-fail" and not url.endswith("/health"):
 print("200"); sys.exit(7)
status="200"
if kind=="http-fail" and not url.endswith("/health"): status="500"
body="ordinary page";headers="HTTP/1.1 200 OK\\r\\n"
if kind in ("enabled","disabled-unexpected"):
 body='<script type="text/partytown" data-ptworkeronly src="https://www.googletagmanager.com/gtag/js?id=G-TEST123456"></script><script type="text/partytown" data-ptworkeronly></script>'
 headers+="Content-Security-Policy: script-src 'self' 'unsafe-inline'; frame-src 'self'\\r\\n"
if "/~partytown/" in url:
 headers+="Cache-Control: public, "+("max-age=0, must-revalidate" if url.endswith("partytown-sw.js") else "max-age=31536000, immutable")+"\\r\\nContent-Type: application/javascript\\r\\n"
for key,val in [("--output",body),("--dump-header",headers)]:
 if key in args: pathlib.Path(args[args.index(key)+1]).write_text(val)
print(status,end="")
""")
    for f in (docker,curl): f.chmod(0o755)
    for case,enabled,success,owned in [
        ("disabled",False,True,True),("enabled",True,True,True),
        ("disabled-unexpected",False,False,True),("http-fail",False,False,True),
        ("transport-fail",False,False,True),("create-fail",False,False,False),
        ("start-fail",False,False,True)
    ]:
        log=d/"log"; log.write_text("")
        env=dict(os.environ,PATH=str(bin)+os.pathsep+os.environ["PATH"],TMPDIR=str(temp),FIXTURE_CASE=case,FIXTURE_LOG=str(log))
        script=ROOT/"scripts"/("smoke-test-analytics-enabled.sh" if enabled else "smoke-test-analytics-disabled.sh")
        args=["bash",str(script),"fixture-image"]+ (["G-TEST123456","/~partytown/test/"] if enabled else [])
        run=subprocess.run(args,env=env,capture_output=True,text=True,timeout=10)
        check("fixture result "+case,(run.returncode==0)==success)
        evidence=log.read_text()
        check("fixture cleanup ownership "+case,("rm -f fixture-container" in evidence)==owned and not list(temp.iterdir()))
        check("fixture isolated port "+case,"create --rm --publish 127.0.0.1::3000 fixture-image" in evidence)
        check("fixture timeouts "+case,all(line.endswith("True") for line in evidence.splitlines() if line.startswith("curl ")))
# Exercise registry-label guard with isolated fake docker and smoke scripts.
import hashlib
release=yaml.load((ROOT/"workflows/release.yml").read_text(),Loader=yaml.BaseLoader)
guard=next(step["run"] for step in release["jobs"]["verify-test-build-push"]["steps"] if step.get("name")=="Verify selected registry image analytics configuration")
with tempfile.TemporaryDirectory() as t:
    d=Path(t); (d/"bin").mkdir(); (d/".github/scripts").mkdir(parents=True)
    dock=d/"bin/docker"
    dock.write_text("""#!/usr/bin/env bash
case "$1 $2" in
"pull "*) exit 0;;
"image inspect") case "$4" in
*org.opencontainers.image.revision*) printf '%s' "$FIXTURE_SOURCE";;
*io.qwik-website.analytics-config-sha256*) printf '%s' "$FIXTURE_CONFIG";;
*) exit 3;;
esac;;
*) exit 4;;
esac
""")
    dock.chmod(0o755)
    for kind in ("enabled","disabled"):
        (d/f".github/scripts/smoke-test-analytics-{kind}.sh").write_text('echo '+kind+' > "$FIXTURE_LOG"\n')
    sha="a"*40
    for kind,source,matching,expected in [
        ("matching source/config",sha,True,True),
        ("wrong source","b"*40,True,False),
        ("legacy/unlabelled","",True,False),
        ("wrong config",sha,False,False)
    ]:
        log=d/"smoke.log"; log.unlink(missing_ok=True)
        env=dict(os.environ,PATH=str(d/"bin")+os.pathsep+os.environ["PATH"], ACR_LOGIN_SERVER="fixture.invalid",CONTAINER_REPOSITORY="fixture",IMAGE_DIGEST="sha256:"+"1"*64,SOURCE_SHA=sha,PUBLIC_GA_MEASUREMENT_ID="G-TEST123456",PARTYTOWN_LIBRARY_PATH="/~partytown/test/",FIXTURE_SOURCE=source,FIXTURE_CONFIG=hashlib.sha256(b"G-TEST123456").hexdigest() if matching else "bad",FIXTURE_LOG=str(log))
        run=subprocess.run(["bash","-c",guard],env=env,cwd=d,capture_output=True,text=True,timeout=10)
        check("registry guard fixture "+kind,(run.returncode==0)==expected and log.exists()==expected)
print(f"\n{passes} checks passed. Structural/shell fixture checks only; not live agent, Docker, CI or Azure execution.")
