import { InfoPage } from "../components/info-page";
import { pageMetadata } from "../metadata";
import { POLICY_SECTIONS, EFFECTIVE_DATE } from "./policy";

export const metadata = pageMetadata(
  "/privacy",
  "Privacy Policy | Smells Phishy",
  "How Smells Phishy processes checks, saves history on your iPhone and hosts only the screenshot links you confirm.",
);

export default function PrivacyPage() {
  return (
    <InfoPage
      title="Privacy Policy"
      subtitle={`Effective ${EFFECTIVE_DATE}`}
      sections={POLICY_SECTIONS}
    />
  );
}
