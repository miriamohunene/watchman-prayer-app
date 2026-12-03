import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";

type LegalKind = "privacy" | "terms";

const privacySections = [
  ["What The watchman collects", "When you create an account, The watchman collects your name, email address, age confirmation, address, city, state or province, postal code, country, and phone number. It also stores your prayer progress, bookmarks, favorites, and last prayer position so those features work across your signed-in sessions."],
  ["How information is used", "Your information is used to create and secure your account, display your personal prayer experience, save your selected activity, provide support, and improve the reliability of the app. WatchMan does not sell your personal information."],
  ["Prayer information", "Prayer topics, saved points, and progress are personal devotional information. They are kept private to your signed-in account and are not shown to other users."],
  ["Security and retention", "Passwords are stored only as one-way server-side hashes. WatchMan uses access controls and encrypted transport where available, but no online service can promise absolute security. Account information is retained while your account is active or as needed for legitimate service, security, and legal purposes."],
  ["Your choices", "You may request access to, correction of, or deletion of your account information by contacting WatchMan through the app’s support channel when it is available. Email verification and password recovery are currently deferred until an email delivery service is connected."],
];

const termsSections = [
  ["Who may use WatchMan", "You must be at least 18 years old and provide accurate registration information. Keep your password private and notify WatchMan if you believe your account has been used without permission."],
  ["Purpose of the service", "WatchMan provides Christian devotional and prayer resources. It is not medical, mental-health, legal, financial, emergency, or crisis care. If you may be in immediate danger, contact local emergency services or an appropriate qualified professional."],
  ["Your account and content", "Use WatchMan for personal, lawful devotional purposes. Do not attempt to access another person’s account, interfere with the service, or use the app to harm, harass, or mislead anyone."],
  ["Content and availability", "Prayer and Scripture-related content is provided for devotional use. Availability, features, and content may change as the service develops. WatchMan may suspend access to protect users, the service, or applicable law."],
  ["Donations", "Optional donations are processed by the payment provider shown during checkout. Donations are voluntary and do not create ownership or special access rights unless explicitly stated at checkout."],
];

export default function Legal({ kind }: { kind: LegalKind }) {
  const isPrivacy = kind === "privacy";
  const sections = isPrivacy ? privacySections : termsSections;
  const title = isPrivacy ? "Privacy Policy" : "Terms of Service";
  const intro = isPrivacy
    ? "How WatchMan handles the account and prayer information you choose to provide."
    : "The basic rules for using WatchMan as a private devotional prayer companion.";

  return (
    <main className="legal-shell">
      <article className="legal-card">
        <Link href="/" className="legal-back"><ArrowLeft size={17} /> Back to account access</Link>
        <div className="legal-brand"><img className="brand-seal" src="/icons/watchman-512.png" alt="" /><span>The watchman</span></div>
        <p className="overline">Effective September 30, 2026</p>
        <h1>{title}</h1>
        <p className="legal-intro">{intro}</p>
        {sections.map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
        <p className="legal-contact">Questions about this {isPrivacy ? "policy" : "agreement"} can be sent through WatchMan support when the support contact is published.</p>
      </article>
    </main>
  );
}
