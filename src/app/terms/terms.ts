// Mirrors Domain/TermsOfService.swift in the iOS app.
import { CONTACT_EMAIL } from "../privacy/policy";

export const LAST_UPDATED = "September 5, 2026";

export const TERMS_SECTIONS = [
  {
    title: "1. Agreement to Terms",
    body: "These Terms govern your use of Smells Phishy, the iPhone app, its Shortcuts integration, and the website (together, the \"Service\"), operated by Derek Nagel (\"we\", \"us\"). By using the Service you agree to these Terms. If you do not agree, do not use the Service."
  },
  {
    title: "2. What the Service does",
    body: "You submit a screenshot, photo, or pasted text that you think may be a scam or misleading. The Service returns a hedged assessment: the warning signs it noticed, how risky the content looks, and what to do next. A Deep Dive or Fact Check compares the content against current public reporting and lists the sources it used. The Service describes what content appears to show or resemble. It does not make definitive determinations and is not a substitute for professional advice, law enforcement, or verifying directly with the company or person involved."
  },
  {
    title: "3. AI disclaimer",
    body: "Assessments are produced by artificial intelligence (currently Google's Gemini service). AI analysis is imperfect. You acknowledge that:",
    items: [
      "The Service can miss a scam, and it can flag something that is legitimate.",
      "A low-risk result is not a guarantee of safety, and a high-risk result is not proof of fraud.",
      "You remain responsible for decisions you make, including any money you send or information you share.",
      "For anything important, verify through an official channel you look up yourself.",
    ]
  },
  {
    title: "4. Devices and fair use",
    body: "The Service works without an account. The app registers your device anonymously and issues it a key used to enforce fair-use limits. You are responsible for activity from your device. We may suspend devices that violate these Terms or are used abusively."
  },
  {
    title: "5. Accounts",
    body: "An account is optional; the Service works fully without one. If you create one, you may sign in with Apple or Google, and you are responsible for keeping access to that sign-in secure. Accounts are for your own personal use. You may delete your account at any time from Account → Delete Account in the app, which removes the account and its data and returns your iPhone to anonymous use; the check history saved on your iPhone is not affected. We may suspend or close an account used in breach of these Terms."
  },
  {
    title: "6. Free service and limits",
    body: "The Service is currently offered free of charge with usage limits, such as a daily cap on checks and a limited number of Deep Dives. Limits and features may change as the Service evolves. There is nothing to purchase in the app today; if paid features are introduced, they will be described before you are charged."
  },
  {
    title: "7. Acceptable use",
    body: "You agree not to:",
    items: [
      "Submit content you do not have the right to share, including other people's private information without their permission.",
      "Use the Service to develop, test, or improve scams or misleading content.",
      "Interfere with the Service, circumvent limits, or access it by any means other than the app.",
      "Use the Service where doing so is unlawful.",
    ]
  },
  {
    title: "8. Your content and our property",
    body: "You keep ownership of anything you submit. You grant us a limited licence to process it solely to provide the Service; for ordinary checks that licence ends when the analysis completes and the content is not stored. If you confirm a public screenshot link, the licence also covers hosting that screenshot and result until the link expires or is removed. The Smells Phishy name, artwork, app, website, and underlying technology are ours; do not use our branding without written permission."
  },
  {
    title: "9. Disclaimer of warranties and limitation of liability",
    body: "THE SERVICE IS PROVIDED \"AS IS\" AND \"AS AVAILABLE\" WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE ARE NOT LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR FOR ANY LOSS ARISING FROM RELIANCE ON AN ASSESSMENT, INCLUDING MONEY SENT OR INFORMATION SHARED. OUR TOTAL LIABILITY FOR ANY CLAIM SHALL NOT EXCEED FIFTY DOLLARS ($50 USD). Some jurisdictions do not allow these limits, in which case they apply to the extent permitted."
  },
  {
    title: "10. Indemnification",
    body: "You agree to indemnify and hold us harmless from claims, losses, and expenses (including reasonable attorneys' fees) arising from your use of the Service, your violation of these Terms, or content you submit."
  },
  {
    title: "11. Governing law and disputes",
    body: "These Terms are governed by the laws of the United States and the state in which the operator resides, without regard to conflict of law rules. Disputes will be resolved in the state or federal courts of that state, or in small claims court where eligible. Either party may seek injunctive relief in any court of competent jurisdiction."
  },
  {
    title: "12. Changes to these Terms",
    body: "We may update these Terms. Material changes will be reflected in the \"Last updated\" date above and, where the app is affected, shown in the app before they apply. Continued use after changes are posted means you accept them."
  },
  {
    title: "13. Severability",
    body: "If any provision of these Terms is unenforceable, the rest remain in full force and effect."
  },
  {
    title: "14. Contact",
    body: `Questions about these Terms: ${CONTACT_EMAIL}`
  },
];
