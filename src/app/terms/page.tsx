import { InfoPage } from "../components/info-page";
import { pageMetadata } from "../metadata";
import { TERMS_SECTIONS, LAST_UPDATED } from "./terms";

export const metadata = pageMetadata(
  "/terms",
  "Terms of Service | Smells Phishy",
  "Terms for using Smells Phishy, including fair-use limits, accounts and AI assessments.",
);

export default function TermsPage() {
  return (
    <InfoPage
      title="Terms of Service"
      subtitle={`Last updated ${LAST_UPDATED}`}
      sections={TERMS_SECTIONS}
    />
  );
}
