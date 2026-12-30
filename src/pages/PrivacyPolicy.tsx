import Footer from '../components/layout/Footer';
import { useClientSearch } from '../hooks/useClientSearch';

import { ActionChevron } from '../components/SectionCarousel';
import './PrivacyPolicy.css';

export default function PrivacyPolicy() {
  const params = new URLSearchParams(useClientSearch());
  const from = params.get("from") || "";
  const valid = /^\/(people|operations|liam|workbooks)\/?$/.test(from);
  const y = Number(params.get("y"));
  const bottom = Number(params.get("bottom") ?? -1);
  const back = valid && Number.isSafeInteger(y) && y >= 0 ? from + (from.startsWith("/liam") && params.get("stream") === "operations" ? "?from=operations" : "") + "#return-" + y + (Number.isSafeInteger(bottom) && bottom >= 0 ? "-" + bottom : "") : "/";
  return <>
    <main className="privacy-page" id="main-content">
      <article>
        <h1>Privacy Policy</h1>
        <p className="privacy-page__updated">Last updated: December 26, 2026</p>
        <p>This policy explains how Nostra Cura Consulting Group Inc. (NCCG) handles information when you visit nccg.ca or contact us through this website, including People Consulting, Operations Consulting and the Workbooks page.</p>
        <h2>Information we collect</h2>
        <p>Contact forms collect your name, email address, optional company name, optional phone number and the message you choose to send. Please include only information relevant to your enquiry. Do not send medical records, financial account details, passwords or other highly sensitive information through the form.</p>
        <p>Our infrastructure providers may process technical information, such as your IP address, browser, requested pages and request times, to deliver the website, troubleshoot problems and prevent abuse.</p>
        <h2>How we use information</h2>
        <p>We use your contact details and message to respond to your enquiry, discuss our services and follow up on your request. Submitting a form does not subscribe you to a marketing mailing list.</p>
        <h2>Services that process information</h2>
        <ul>
          <li><strong>Cloudflare Turnstile</strong> checks for automated submissions when you send a form. Cloudflare processes technical information such as your IP address and browser characteristics. Our server verifies the resulting token before sending your enquiry. <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare privacy information</a>.</li>
          <li><strong>Netlify</strong> hosts the website and runs the server function that validates and processes contact requests and applies rate limits. <a href="https://www.netlify.com/privacy/">Netlify privacy information</a>.</li>
          <li><strong>Resend</strong> delivers form messages to our business email addresses. It processes message content, recipient details, your reply-to email address and delivery events. <a href="https://resend.com/legal/privacy-policy">Resend privacy information</a>.</li>
          <li><strong>Microsoft 365</strong> provides our business email service, where enquiry emails and subsequent correspondence may be stored. <a href="https://privacy.microsoft.com/privacystatement">Microsoft privacy information</a>.</li>
          <li><strong>Cloudinary</strong> delivers website images. Image requests may include technical information such as your IP address and browser details.</li>
        </ul>
        <p>People Consulting, Operations Consulting and Workbooks enquiries are sent to <a href="mailto:info@nccg.ca">info@nccg.ca</a>; the Liam page sends them to <a href="mailto:liam@nccg.ca">liam@nccg.ca</a>. Current submissions are delivered by email rather than stored as new submissions in Netlify Forms. Older submissions made through the previous form system may remain in that dashboard.</p>
        <p>Service providers may process information outside Canada, including in the United States, where different privacy laws may apply.</p>
        <h2>Browser storage and external links</h2>

        <p>External websites, including social media services, have their own privacy practices. This policy applies to the NCCG website.</p>
        <h2>Retention and security</h2>
        <p>Enquiry correspondence is retained as needed to respond, maintain relevant business records and meet applicable obligations. Providers maintain their own delivery logs, backups and retention settings; deleting an email may not immediately remove every provider-held copy.</p>
        <p>We use HTTPS for website connections and keep the email service API key on the server. No internet transmission or storage system can be guaranteed completely secure.</p>
        <h2>Your choices and privacy questions</h2>
        <p>You can choose not to submit a form. To ask about information you have provided, request access or correction, request deletion, or ask us to stop further follow-up, email <a href="mailto:info@nccg.ca">info@nccg.ca</a>. We may need to verify your identity. Some information may need to be retained for legal or business-record purposes.</p>
        <p>We may update this policy when the website or our information-handling practices change. The date above identifies the latest version.</p>
        <a className="privacy-page__back nc-action nc-action--secondary" href={back}><ActionChevron direction="left" /> {valid ? "Back" : "Back To NCCG"}</a>
      </article>
    </main>
    <Footer />
  </>;
}
