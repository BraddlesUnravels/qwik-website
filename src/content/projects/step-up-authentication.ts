import type { Project } from "../types";
import BankingDesktop from "~/media/autodash/imgs/Bank_Account_Page_Desktop(redacted).png?w=640;960;1280;1600&format=webp&quality=80&withoutEnlargement&as=img";
import StepUpFlow from "~/media/diagrams/step-up-selected-action.svg?url&no-inline";
import StepUpFlowDesktop from "~/media/diagrams/step-up-selected-action-desktop.svg?url&no-inline";
import BankingDesktopFull from "~/media/autodash/imgs/Bank_Account_Page_Desktop(redacted).png?url&no-inline";

export default {
  slug: "step-up-authentication",
  path: "/projects/step-up-authentication",
  category: "Application security",
  title: "Step-up auth · Extra checks only when needed",
  description:
    "I built an API-enforced identity check that lets customers continue supported sensitive actions in the portal.",
  introduction: `
    Signing in with MFA establishes a session; it does not guarantee that the same
    person is still present when an account holder later downloads sensitive documents
    or changes recovery details. I designed a second check for higher-consequence
    actions so customers could make supported changes themselves without requiring
    a fresh challenge for routine portal use.
    `,
  featured: false,
  images: [
    {
      ...BankingDesktop,
      fullSrc: BankingDesktopFull,
      alt: "AutoDash bank-account page with account details and update controls.",
      caption:
        "Bank-account changes are one of the portal actions covered by fresh verification. This capture shows the account page, not the verification dialog.",
    },
  ],
  metrics: [
    {
      label: "Approval window",
      value: "5 minutes",
      description:
        "Approval can cover further protected actions within the same session and window.",
    },
    {
      label: "Challenge",
      value: "6-digit code",
      description: "Checks identity again before a sensitive action.",
    },
    {
      label: "Server enforcement",
      value: "Middleware",
      description:
        "Checks approval against server-side session state before the action runs.",
    },
    {
      label: "Client flow",
      value: "Hold and resume",
      description:
        "Holds the action as pending until verification, then the client resumes the action.",
    },
  ],
  sections: [
    {
      title: "The problem",
      paragraphs: [
        `
        LeaseTrack already had MFA at sign-in. Requiring the same challenge for every routine interaction would have been disruptive, 
        but trusting a long-lived session for password changes, document downloads and changes to primary contact details would have 
        left higher-consequence operations exposed to an unattended or compromised session.
        `,
      ],
    },
    {
      title: "My role",
      paragraphs: [
        `
        I designed and implemented the step-up flow in the React/Redux client and Node.js server, including its route classification, 
        challenge state, short approval period, and verification of new contact methods before those methods could be trusted.
        `,
      ],
    },
    {
      title: "How it worked",
      responsiveDiagram: {
        mobile: {
          src: StepUpFlow,
          fullSrc: StepUpFlow,
          w: 700,
          h: 1732,
        },
        desktop: {
          src: StepUpFlowDesktop,
          fullSrc: StepUpFlowDesktop,
          w: 1460,
          h: 650,
        },
        tone: "diagram",
        alt: "Selected profile or banking action held for a six-digit challenge, followed by server checks before the business handler.",
        caption:
          "The selected profile and banking flow holds the action during verification. The server checks route coverage, session proof and expiry before the business handler runs.",
      },
      subsections: [
        {
          title: "Classify protected requests on the server",
          paragraphs: [
            `
            A central route-and-HTTP-method list identified operations requiring fresh assurance. 
            The interface could open the challenge in advance, but server middleware independently checked a protected 
            request before its business handler ran. A direct API call therefore could not rely on a missing button or 
            a client-side flag to bypass the control.
            `,
          ],
        },
        {
          title: "Hold the action and resume it once",
          paragraphs: [
            `
            The React client kept the requested action and its form data in central Redux state, 
            opened a consistent six-digit verification flow and retried the action after approval. 
            Routine portal use did not require a repeat challenge, and a successful approval could be 
            reused for protected operations during its five-minute session-bound window.
            `,
          ],
        },
        {
          title: "Keep the proof on the server",
          paragraphs: [
            `
            After verification, the client received a public approval identifier and expiry. 
            The server session retained a separate secret and derived hash; middleware checked the identifier, 
            session state and expiry before allowing the operation. Missing, expired or mismatched approval data 
            stopped the action and cleared the approval state.
            `,
          ],
        },
        {
          title: "Treat a new contact channel as a separate trust decision",
          paragraphs: [
            `
            Changing an email address or phone number also required proving control of the proposed new destination. 
            The new contact record was not persisted until the code sent to that destination was verified.
            `,
          ],
        },
      ],
    },
    {
      title: "The result",
      paragraphs: [
        `
        Sensitive operations gained a fresh, server-enforced check while normal use remained uninterrupted.
        Customers could complete supported account changes in the portal without refilling their forms after verification.
        I checked the intended success and denial paths through structured manual and integration testing.
        `,
      ],
    },
  ],
  technologies: [
    { label: "Client", value: "React, Redux, central verification dialog" },
    { label: "API", value: "Node.js, Express, route/method middleware" },
    {
      label: "Assurance",
      value: "Email/SMS challenges, session-bound approval",
    },
    {
      label: "Validation",
      value: "Direct API, expiry, replay and failure-path checks",
    },
    {
      label: "Testing",
      value: "Independent unit tests, staged integration tests",
    },
  ],
  related: [
    {
      label: "AutoDash customer portal",
      href: "/projects/autodash",
    },
    { label: "Customer migration", href: "/projects/autodash-migration/" },
  ],
} satisfies Project;
