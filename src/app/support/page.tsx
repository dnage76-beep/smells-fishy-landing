import { InfoPage } from "../components/info-page";
import { pageMetadata } from "../metadata";
import { CONTACT_EMAIL } from "../privacy/policy";

export const metadata = pageMetadata(
  "/support",
  "Support | Smells Phishy",
  "Get help with Smells Phishy, set up the screenshot shortcut or delete your account and device record.",
);

const email = (
  <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "#1C5CF7", textDecoration: "underline" }}>
    {CONTACT_EMAIL}
  </a>
);

const sections = [
  {
    title: "Get help",
    body: <>Email {email} with what you tried and what happened. Leave out private messages and passwords. You can get help without signing in.</>,
  },
  {
    id: "shortcuts",
    title: "Set up the screenshot shortcut",
    body: "In Smells Phishy, open Account and tap Set Up Action Button or Set Up Back Tap. Follow the prompts to add Analyse With Smells Phishy. Then open iPhone Settings.",
    items: [
      "For the Action Button, open Action Button and swipe to Shortcut. Tap Choose a Shortcut and select Analyse With Smells Phishy.",
      "For Back Tap, open Accessibility, then Touch, then Back Tap. Tap Double Tap and select Analyse With Smells Phishy.",
      "Return to the app to test it. Hold the Action Button or double-tap the back of your iPhone. After you agree to AI processing, the shortcut sends a screenshot for analysis.",
    ],
  },
  {
    title: "Delete your account",
    body: "In the app, open Account, then tap Delete Account and confirm. Your saved history stays on your iPhone. To clear it, open Account and tap Delete All History.",
  },
  {
    title: "Remove your anonymous device record",
    body: <>Email {email} and ask to delete your anonymous device record. You do not need an account.</>,
  },
  {
    title: "Frequently asked questions",
    items: [
      "Is it free? Yes. Fair-use limits apply to checks and Deep Dives.",
      "Do I need to sign in? No. You can sign in with Apple or Google if you want to.",
      "Who processes my checks? After you agree, our server sends your text or image to Google Gemini. You can withdraw consent in Account.",
      "Can a check be wrong? Yes. Verify important requests through an official source you look up yourself.",
      "What happens when I send a result to family? The app writes a short note on your iPhone and uploads nothing. Only if you choose a screenshot link does our server host the screenshot and result, for 90 days or until you ask us to remove it.",
    ],
  },
];

export default function SupportPage() {
  return (
    <InfoPage
      title="Support"
      subtitle={
        <>
          Smells Phishy checks for signs of scams on iPhone.
          <br />
          See what stood out and what to do next.
        </>
      }
      sections={sections}
    />
  );
}
