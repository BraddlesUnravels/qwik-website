smoke_container=""
smoke_tmpdir=""
smoke_body_file=""
smoke_headers_file=""
smoke_url=""

start_smoke_container() {
  local image="$1"
  local port="${2:-}"
  local binding status

  # Register cleanup before allocating anything; remove only the actual container we own.
  trap 'smoke_status=$?; stop_smoke_container; exit "${smoke_status}"' EXIT
  smoke_tmpdir="$(mktemp -d)"
  smoke_body_file="${smoke_tmpdir}/body"
  smoke_headers_file="${smoke_tmpdir}/headers"

  # Omit host port: Docker allocates a free loopback port.
  smoke_container="$(docker create --rm --publish "127.0.0.1:${port}:3000" "${image}")"
  docker start "${smoke_container}" >/dev/null
  binding="$(docker port "${smoke_container}" 3000/tcp)"
  if [[ ! "${binding}" =~ ^127\.0\.0\.1:([0-9]+)$ ]]; then
    echo "Could not resolve a unique loopback smoke-test port." >&2
    return 1
  fi
  smoke_url="http://${binding}"

  for _ in $(seq 1 30); do
    if status="$(curl --silent --show-error --output /dev/null \
      --write-out '%{http_code}' --max-time 10 "${smoke_url}/health" 2>/dev/null)" &&
      [[ "${status}" == '200' ]]; then
      return 0
    fi
    sleep 2
  done

  docker logs "${smoke_container}" >&2 || true
  echo "Health verification failed for ${smoke_url}/health." >&2
  return 1
}

stop_smoke_container() {
  if [[ -n "${smoke_container}" ]]; then
    docker rm -f "${smoke_container}" >/dev/null 2>&1 || true
  fi
  if [[ -n "${smoke_tmpdir}" ]]; then
    rm -rf -- "${smoke_tmpdir}"
  fi
}

fetch_smoke_page() {
  local path="$1"
  local status

  if ! status="$(curl --silent --show-error \
    --output "${smoke_body_file}" --dump-header "${smoke_headers_file}" \
    --write-out '%{http_code}' --max-time 15 "${smoke_url}${path}")"; then
    echo "HTTP request failed for ${path}." >&2
    return 1
  fi
  if [[ "${status}" != '200' ]]; then
    echo "${path} expected HTTP 200, got ${status}." >&2
    return 1
  fi
}

assert_smoke_contains() {
  if ! grep --fixed-strings --quiet -- "$2" "$1"; then
    echo "Expected '$2' in $1." >&2
    return 1
  fi
}

assert_smoke_header() {
  if ! grep --ignore-case --fixed-strings --quiet -- "$1" "${smoke_headers_file}"; then
    echo "Expected response header '$1'." >&2
    return 1
  fi
}
