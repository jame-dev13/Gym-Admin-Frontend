import type { LegalDocument, LegalDocumentId } from "@/features/legal/types";

export const LEGAL_LAST_UPDATED = "December 3, 2026";
export const LEGAL_VERSION = "1.0";
// Replace this address with the gym's real legal contact before publishing.
export const LEGAL_CONTACT_EMAIL = "legal@gymadmin.app";

export const LEGAL_PROVIDER_LINKS = {
  stripe: {
    privacy: {
      label: "Stripe Privacy Policy",
      href: "https://stripe.com/en-mx/privacy",
    },
    privacyCenter: {
      label: "Stripe Privacy Center",
      href: "https://stripe.com/es/legal/privacy-center",
    },
    dpa: {
      label: "Stripe Data Processing Agreement (DPA)",
      href: "https://stripe.com/legal/",
    },
  },
  google: {
    privacy: {
      label: "Google Privacy Policy",
      href: "https://policies.google.com/privacy",
    },
    identity: {
      label: "Google Identity documentation",
      href: "https://developers.google.com/identity",
    },
  },
  meta: {
    privacy: {
      label: "Meta (Facebook) Privacy Policy",
      href: "https://www.facebook.com/privacy/policy/",
    },
    login: {
      label: "Facebook Login documentation",
      href: "https://developers.facebook.com/docs/facebook-login/",
    },
  },
  openai: {
    privacy: {
      label: "OpenAI Privacy Policy",
      href: "https://openai.com/es-419/policies/privacy-policy/",
    },
    data: {
      label: "OpenAI API data usage",
      href: "https://developers.openai.com/api/docs/guides/your-data",
    },
    agreement: {
      label: "OpenAI Services Agreement",
      href: "https://openai.com/policies/services-agreement/?utm_source=chatgpt.com",
    },
  },
} as const;

const STRIPE_LINKS = [
  LEGAL_PROVIDER_LINKS.stripe.privacy,
  LEGAL_PROVIDER_LINKS.stripe.privacyCenter,
  LEGAL_PROVIDER_LINKS.stripe.dpa,
] as const;

const GOOGLE_LINKS = [
  LEGAL_PROVIDER_LINKS.google.privacy,
  LEGAL_PROVIDER_LINKS.google.identity,
] as const;

const META_LINKS = [
  LEGAL_PROVIDER_LINKS.meta.privacy,
  LEGAL_PROVIDER_LINKS.meta.login,
] as const;

const OPENAI_LINKS = [
  LEGAL_PROVIDER_LINKS.openai.privacy,
  LEGAL_PROVIDER_LINKS.openai.data,
  LEGAL_PROVIDER_LINKS.openai.agreement,
] as const;

const ALL_PROVIDER_LINKS = [
  ...STRIPE_LINKS,
  ...GOOGLE_LINKS,
  ...META_LINKS,
  ...OPENAI_LINKS,
] as const;

const PROVIDER_ROWS = [
  ["Stripe", "Payment processing", "Transactions and billing data."],
  [
    "Google",
    "Authentication provider",
    "Email and profile information (name, email, and picture).",
  ],
  [
    "Meta (Facebook)",
    "Authentication provider",
    "Email and public profile information (name, email, and picture).",
  ],
  ["OpenAI", "Language filtering", "Comment text."],
] as const;

export const LEGAL_PATHS = {
  index: "/legal",
  terms: "/legal/terms",
  privacy: "/legal/privacy",
  cookies: "/legal/cookies",
} as const;

const TERMS: LegalDocument = {
  id: "terms",
  path: LEGAL_PATHS.terms,
  title: "Terms and Conditions",
  shortTitle: "Terms",
  eyebrow: "Terms of service",
  description:
    "The rules for using Gym Admin, managing your membership, and paying for gym services.",
  updatedAt: LEGAL_LAST_UPDATED,
  version: LEGAL_VERSION,
  readingMinutes: 14,
  keyPoints: [
    "Account eligibility, registration, and security",
    "Memberships, subscriptions, and Stripe payments",
    "Stripe, Google, Facebook, and OpenAI integrations",
    "Member conduct, liability, and termination",
  ],
  sections: [
    {
      id: "acceptance",
      title: "Acceptance of these Terms",
      blocks: [
        {
          kind: "paragraph",
          text: "These Terms and Conditions govern access to and use of Gym Admin (the Platform), including the public website, the member area, the administration tools, and any related services. By creating an account, signing in, or using the Platform, you agree to these Terms, our Privacy Policy, and our Cookie Notice.",
        },
        {
          kind: "paragraph",
          text: "If you use the Platform on behalf of a gym, company, or other legal entity, you represent that you have the authority to bind that entity. In that case, 'you' includes the entity you represent.",
        },
        {
          kind: "callout",
          tone: "warning",
          title: "If you do not agree",
          text: "Do not create an account and do not use the Platform. If you already have an account, you may stop using the service and request deletion through the support channel.",
        },
      ],
    },
    {
      id: "about",
      title: "About Gym Admin",
      blocks: [
        {
          kind: "paragraph",
          text: "Gym Admin is a membership management platform for gyms. It helps staff and members manage accounts, customer profiles, memberships, subscriptions, payments, comments, notifications, and an audit trail of administrative actions.",
        },
        {
          kind: "list",
          items: [
            "Member self-service: register, verify your email, sign in, recover access, review your subscription and payment history, update your profile, comment, and configure notifications.",
            "Staff administration: manage users, customers, subscriptions, payments, comments, backups, and audit logs according to the roles assigned to each account.",
            "Payments: online checkout is processed by Stripe. In-person payments may be recorded by staff and reconciled with the member's subscription.",
          ],
        },
        {
          kind: "callout",
          tone: "info",
          title: "Not a medical or training service",
          text: "The Platform is a management tool. It does not provide medical, nutritional, or fitness advice. Always consult a qualified professional before starting or changing a training program.",
        },
      ],
    },
    {
      id: "providers",
      title: "Third-party providers and technologies",
      blocks: [
        {
          kind: "paragraph",
          text: "Gym Admin relies on a small set of specialized providers instead of building every function in-house. Each provider processes only the information needed for the function it performs, under its own terms and privacy policy. Gym Admin does not use these providers for advertising or to sell your data.",
        },
        {
          kind: "table",
          caption: "Third-party providers used by Gym Admin",
          headers: ["Provider", "Purpose", "Processed information"],
          rows: PROVIDER_ROWS,
        },
        {
          kind: "paragraph",
          text: "Stripe handles online payments, Google and Meta (Facebook) handle social sign-in when you choose it, and OpenAI is used to filter the language of comments. The sections below explain how each provider fits into the service.",
        },
        {
          kind: "links",
          title: "Provider policies and documentation",
          items: ALL_PROVIDER_LINKS,
        },
      ],
    },
    {
      id: "eligibility",
      title: "Eligibility and account registration",
      blocks: [
        {
          kind: "paragraph",
          text: "You must be at least 18 years old and legally able to enter into a contract. If you are a minor, you may use the Platform only with the consent and supervision of a parent or legal guardian who accepts these Terms on your behalf.",
        },
        {
          kind: "paragraph",
          text: "To register, you must provide accurate, current, and complete information, including your name, email address, and a password. You agree to keep this information up to date, especially your contact details and the email address used to sign in.",
        },
        {
          kind: "list",
          items: [
            "You may not create an account using false information, impersonate another person, or register on behalf of someone else without authorization.",
            "Unless staff authorizes otherwise, you may maintain one account per person.",
            "Accounts are personal. You may not share, sell, or transfer your account or your access credentials.",
            "If you register a customer profile on behalf of a member, you confirm that you have that member's permission to provide their data.",
          ],
        },
      ],
    },
    {
      id: "security",
      title: "Account security and authentication",
      blocks: [
        {
          kind: "paragraph",
          text: "You are responsible for keeping your password confidential and for all activity that occurs under your account. Use a strong, unique password and do not reuse it on other services.",
        },
        {
          kind: "paragraph",
          text: "The Platform may support local sign-in with email and password, as well as social sign-in with Google or Facebook. When you use social sign-in, the provider authenticates you and shares basic profile information such as your name and email address with us.",
        },
        {
          kind: "list",
          items: [
            "Notify us immediately if you suspect unauthorized access to your account.",
            "We may suspend access, require a password reset, or invalidate active sessions to protect your account or the Platform.",
            "Authentication cookies are managed by the server. The frontend does not read or expose their contents to page scripts.",
            "We will never ask you for your password by email, phone, or chat.",
          ],
        },
        {
          kind: "links",
          title: "Social sign-in documentation",
          items: [
            LEGAL_PROVIDER_LINKS.google.identity,
            LEGAL_PROVIDER_LINKS.meta.login,
          ],
        },
      ],
    },
    {
      id: "memberships",
      title: "Memberships, subscriptions, and billing",
      blocks: [
        {
          kind: "paragraph",
          text: "Memberships are offered in the plans displayed on the Platform, such as biweekly, monthly, quarterly, and annual plans. Prices, billing periods, and included benefits are shown before you confirm a subscription. Prices are in Mexican pesos unless stated otherwise.",
        },
        {
          kind: "list",
          items: [
            "A subscription begins when it is created and, for online purchases, when payment is confirmed by the payment processor.",
            "Subscription statuses may include not paid, paid, on renewal, renewed, dropped, and finalized. Staff may update a subscription to reflect payments, renewals, cancellations, or corrections.",
            "You may request a plan change or cancellation through the gym's front desk or the support channel. Changes apply to the next billing period unless the gym agrees otherwise.",
            "Refunds, credits, and prorated amounts are governed by the gym's published policy and applicable consumer-protection law. Nothing in these Terms limits rights you have under mandatory law.",
          ],
        },
        {
          kind: "callout",
          tone: "warning",
          title: "Unpaid subscriptions",
          text: "Failure to pay may result in suspension of access to the gym or the member area. The Platform may show a subscription as not paid until the payment is confirmed.",
        },
      ],
    },
    {
      id: "payments",
      title: "Payments and third-party processing",
      blocks: [
        {
          kind: "paragraph",
          text: "Online payments are processed by Stripe. When you choose online checkout, you are redirected to a Stripe-hosted payment page. Your card number, expiration date, security code, and related payment credentials are entered on Stripe's page and are processed by Stripe, not by Gym Admin.",
        },
        {
          kind: "paragraph",
          text: "Gym Admin does not store credit or debit card numbers, CVV codes, or full payment credentials. Our records may include non-sensitive payment metadata such as the amount, status, payment method category, and date of the transaction, together with the related subscription.",
        },
        {
          kind: "list",
          items: [
            "Stripe's own terms and privacy policy apply to the payment information you provide to Stripe.",
            "In-person payments may be recorded by staff. Staff should record only the information necessary to identify the payment and reconcile it with the subscription.",
            "You are responsible for providing a valid payment method and for any fees charged by your bank or card issuer.",
            "Payment records may be retained for accounting, tax, and dispute-resolution purposes even after a membership ends.",
          ],
        },
        {
          kind: "callout",
          tone: "info",
          title: "Questions about a charge",
          text: "Contact the gym first. You can also contact Stripe or your card issuer using the information on your receipt.",
        },
        {
          kind: "links",
          title: "Stripe resources",
          items: STRIPE_LINKS,
        },
      ],
    },
    {
      id: "conduct",
      title: "Gym access and member conduct",
      blocks: [
        {
          kind: "paragraph",
          text: "Your membership may grant access to gym facilities, equipment, classes, and events according to your plan and the gym's schedule. Access may be limited during maintenance, holidays, emergencies, or private events.",
        },
        {
          kind: "list",
          items: [
            "Follow the gym's safety rules, staff instructions, and equipment guidelines. Use equipment only for its intended purpose and ask for help when needed.",
            "Respect other members, staff, and facilities. Harassment, discrimination, violence, and abusive behavior are not permitted.",
            "Do not bring prohibited items, record other members without consent, or use the gym for unauthorized commercial activity.",
            "You are responsible for your personal belongings. The gym is not responsible for lost or stolen items except where the law requires otherwise.",
          ],
        },
        {
          kind: "callout",
          tone: "warning",
          title: "Exercise involves risk",
          text: "You confirm that you are physically able to participate and that you will stop and seek medical attention if you experience pain, dizziness, or other symptoms.",
        },
      ],
    },
    {
      id: "acceptable-use",
      title: "Acceptable use of the Platform",
      blocks: [
        {
          kind: "paragraph",
          text: "You may use the Platform only for lawful purposes and in accordance with these Terms. You may not:",
        },
        {
          kind: "list",
          items: [
            "access or attempt to access accounts, data, or systems you are not authorized to use;",
            "probe, scan, or test the vulnerability of the Platform, or bypass authentication or rate limits;",
            "introduce malware, automate abusive requests, scrape data, or interfere with the Platform's operation;",
            "use the Platform to send spam, phishing messages, or unlawful content;",
            "copy, modify, distribute, or reverse engineer the Platform except as permitted by law;",
            "use another person's data without a lawful basis or authorization.",
          ],
        },
        {
          kind: "paragraph",
          text: "We may investigate suspected violations and cooperate with authorities where required by law. We may suspend or terminate access to protect the Platform, its users, or the gym.",
        },
      ],
    },
    {
      id: "comments",
      title: "Comments, ratings, and community content",
      blocks: [
        {
          kind: "paragraph",
          text: "The Platform may allow members to post comments, suggestions, criticisms, ratings, and replies. You retain ownership of the content you create, but you grant Gym Admin a non-exclusive, worldwide, royalty-free license to host, display, reproduce, and moderate that content for the purpose of operating the Platform.",
        },
        {
          kind: "list",
          items: [
            "Content must be accurate, respectful, and relevant. Do not post personal data about others, confidential information, or content you do not have the right to share.",
            "Comments may be visible to other members and to staff. Do not post anything you would not want others to see.",
            "We may remove, edit, or hide content that violates these Terms or applicable law, and we may suspend accounts that repeatedly violate them.",
            "Ratings and comments are opinions, not statements of fact by Gym Admin.",
          ],
        },
        {
          kind: "paragraph",
          text: "Comment text may be processed by OpenAI to filter language and detect abusive, offensive, or otherwise inappropriate content. This processing is limited to the comment text and does not include your password, payment data, or other account credentials.",
        },
        {
          kind: "links",
          title: "OpenAI resources",
          items: OPENAI_LINKS,
        },
      ],
    },
    {
      id: "intellectual-property",
      title: "Intellectual property",
      blocks: [
        {
          kind: "paragraph",
          text: "The Platform, including its software, design, text, graphics, logos, and database structure, is owned by Gym Admin or its licensors and is protected by intellectual-property laws. These Terms do not transfer ownership to you.",
        },
        {
          kind: "paragraph",
          text: "You receive a limited, revocable, non-exclusive, non-transferable license to use the Platform for its intended purpose while you comply with these Terms. You may not use Gym Admin's name, logo, or branding without prior written permission.",
        },
      ],
    },
    {
      id: "availability",
      title: "Service availability and changes",
      blocks: [
        {
          kind: "paragraph",
          text: "We work to keep the Platform available, but we do not guarantee uninterrupted or error-free operation. Access may be unavailable due to maintenance, updates, network issues, security incidents, or events outside our control.",
        },
        {
          kind: "list",
          items: [
            "We may add, change, or remove features.",
            "We may update prices or plans with notice where required.",
            "We may perform maintenance that temporarily limits access.",
            "We are not liable for delays or failures caused by third-party services, including payment processors, identity providers, comment-moderation providers, or hosting providers.",
          ],
        },
      ],
    },
    {
      id: "termination",
      title: "Suspension and termination",
      blocks: [
        {
          kind: "paragraph",
          text: "You may stop using the Platform at any time and may request deletion of your account through the support channel. Some records may be retained as described in the Privacy Policy, including audit logs and payment records required for legal, security, or accounting purposes.",
        },
        {
          kind: "paragraph",
          text: "We may suspend or terminate your access if you violate these Terms, fail to pay, create risk for other users, or if required by law. Where reasonable, we will give notice and an opportunity to resolve the issue.",
        },
        {
          kind: "list",
          items: [
            "Staff accounts may be deactivated when a person leaves the gym or changes roles.",
            "Deleted records may be moved to a recycle bin and later restored or permanently removed by authorized administrators.",
            "Sections that by their nature should survive termination, including intellectual property, disclaimers, and liability limits, will continue to apply.",
          ],
        },
      ],
    },
    {
      id: "liability",
      title: "Disclaimers and limitation of liability",
      blocks: [
        {
          kind: "paragraph",
          text: "The Platform is provided 'as is' and 'as available' to the maximum extent permitted by law. We disclaim implied warranties of merchantability, fitness for a particular purpose, and non-infringement, except where such disclaimers are prohibited.",
        },
        {
          kind: "paragraph",
          text: "To the maximum extent permitted by law, Gym Admin is not liable for indirect, incidental, special, consequential, or punitive damages, or for lost profits, data, or goodwill, arising from your use of the Platform. Our total liability for direct damages will not exceed the amount you paid to the gym for the service giving rise to the claim during the twelve months before the claim.",
        },
        {
          kind: "paragraph",
          text: "Nothing in these Terms excludes liability that cannot be excluded by law, including liability for fraud, willful misconduct, or death or personal injury caused by negligence.",
        },
        {
          kind: "callout",
          tone: "warning",
          title: "Local consumer rights",
          text: "Some jurisdictions do not allow certain limitations. In those jurisdictions, the limitations apply only to the extent permitted by law.",
        },
      ],
    },
    {
      id: "law",
      title: "Governing law and disputes",
      blocks: [
        {
          kind: "paragraph",
          text: "These Terms are governed by the laws of the United Mexican States and the applicable laws of the place where the gym operates, without regard to conflict-of-law rules. Before starting a formal dispute, you agree to contact us and attempt to resolve the issue in good faith for at least 30 days.",
        },
        {
          kind: "paragraph",
          text: "Subject to mandatory consumer-protection rules, disputes will be resolved by the competent courts of the place where the gym operates. Nothing in this section prevents you from filing a complaint with a consumer-protection authority, including the Procuraduría Federal del Consumidor (PROFECO) or the equivalent authority in your jurisdiction.",
        },
      ],
    },
    {
      id: "changes",
      title: "Changes to these Terms",
      blocks: [
        {
          kind: "paragraph",
          text: "We may update these Terms to reflect changes in the Platform, legal requirements, or business practices. When we make material changes, we will post the updated Terms on this page, update the 'Last updated' date, and provide notice through the Platform or by email where appropriate.",
        },
        {
          kind: "paragraph",
          text: "Changes apply from the date they are posted. If you continue to use the Platform after a change, you accept the updated Terms. If you do not agree, you should stop using the Platform and request deletion of your account.",
        },
      ],
    },
    {
      id: "contact",
      title: "Contact",
      blocks: [
        {
          kind: "paragraph",
          text: `Questions about these Terms, memberships, or payments can be sent to ${LEGAL_CONTACT_EMAIL} or through the support channel available in your account. We aim to respond within a reasonable time, usually within 10 business days.`,
        },
        {
          kind: "paragraph",
          text: "For privacy requests, use the contact details in the Privacy Policy. For payment disputes, include the date, amount, and subscription associated with the charge.",
        },
      ],
    },
  ],
};

const PRIVACY: LegalDocument = {
  id: "privacy",
  path: LEGAL_PATHS.privacy,
  title: "Privacy Policy",
  shortTitle: "Privacy",
  eyebrow: "Privacy and data protection",
  description:
    "What data we collect, why we need it, how long we keep it, and the rights you have over it.",
  updatedAt: LEGAL_LAST_UPDATED,
  version: LEGAL_VERSION,
  readingMinutes: 16,
  keyPoints: [
    "The exact data used to run your membership",
    "Stripe payments, social sign-in, and OpenAI comment filtering",
    "Your access, correction, and deletion rights",
  ],
  sections: [
    {
      id: "scope",
      title: "Scope and controller",
      blocks: [
        {
          kind: "paragraph",
          text: "This Privacy Policy explains how Gym Admin collects, uses, stores, and protects personal data when you use the Platform, visit the public website, create an account, manage a membership, or interact with gym staff. It serves as the privacy notice (aviso de privacidad) for the Platform.",
        },
        {
          kind: "paragraph",
          text: "The gym that operates the Platform is the data controller for the personal data described here. Gym Admin provides the software used to manage that data. If you are a member, the gym where you registered is responsible for the membership relationship and the instructions given to staff.",
        },
        {
          kind: "callout",
          tone: "info",
          title: "Third-party services are separate",
          text: "This policy covers the Gym Admin application. It does not cover third-party websites or services, such as Stripe's payment page, Google and Facebook sign-in, or OpenAI's comment language filtering, which have their own privacy policies.",
        },
      ],
    },
    {
      id: "summary",
      title: "Summary",
      blocks: [
        {
          kind: "paragraph",
          text: "We collect only the data needed to operate gym memberships: account details, contact information, subscription and payment metadata, comments, notification preferences, and security logs. We do not sell your data, do not use advertising or analytics cookies, and do not share your gym data with third parties for their own marketing.",
        },
        {
          kind: "list",
          items: [
            "We store your name, email, phone, and address to identify you and manage your membership.",
            "We do not store card numbers or CVV codes. Online payments are processed by Stripe.",
            "Google and Meta (Facebook) provide social sign-in when you choose it, and OpenAI filters comment language.",
            "We keep an audit trail of actions performed in the Platform for security and accountability.",
            "The frontend uses a small amount of local storage for your theme and a countdown. Authentication cookies are managed by the server.",
          ],
        },
      ],
    },
    {
      id: "data",
      title: "Data we collect",
      blocks: [
        {
          kind: "paragraph",
          text: "The categories below describe the data the Platform may process. The exact data depends on your role (member, staff, or administrator), the features you use, and the information the gym chooses to record.",
        },
        {
          kind: "table",
          caption: "Categories of personal data processed by Gym Admin",
          headers: ["Category", "Examples", "Source"],
          rows: [
            [
              "Account and identity",
              "Name, email address, username or email used for sign-in, password handled by the backend, authentication provider (local, Google, or Facebook), and roles.",
              "You, when you register or sign in; your identity provider if you choose social sign-in.",
            ],
            [
              "Contact details",
              "Phone number and address information such as street, home number, colony, locality, city, and postal code.",
              "You or gym staff when your profile is created or updated.",
            ],
            [
              "Membership and subscription",
              "Plan (biweekly, monthly, quarterly, or annual), price, billing periods, status, renewal, and cancellation information.",
              "You, when you choose a plan; gym staff; the payment processor.",
            ],
            [
              "Payment metadata",
              "Amount, status, payment method category, transaction date, and the related subscription. We do not store card numbers, CVV codes, or full payment credentials.",
              "You, when you pay; Stripe; gym staff for in-person payments.",
            ],
            [
              "Comments and ratings",
              "Comment text, type (opinion, suggestion, or criticism), rating, replies, timestamps, whether the comment was edited, and language-filtering results.",
              "You, when you post content; OpenAI, for language filtering.",
            ],
            [
              "Notifications",
              "Whether notifications are enabled, the configured range in days, and the next notification date.",
              "You, when you configure notifications.",
            ],
            [
              "Audit and security logs",
              "Action performed, affected entity, actor user ID and username, before and after values for changes, success flag, timestamp, IP address, and user agent.",
              "The Platform automatically, when actions are performed.",
            ],
            [
              "Technical data",
              "Browser type, device information, and error information necessary to keep the service secure and operational. We do not use this data for advertising.",
              "Your browser and our servers.",
            ],
          ],
        },
        {
          kind: "callout",
          tone: "warning",
          title: "Please avoid sensitive data in free-text fields",
          text: "Do not send medical records, government identification numbers, or card numbers through comments or support messages. If gym staff need a document, use the secure channel indicated by the gym.",
        },
      ],
    },
    {
      id: "purposes",
      title: "How we use your data",
      blocks: [
        {
          kind: "paragraph",
          text: "We use personal data to provide and operate the Platform, manage memberships, process payments, communicate with you, keep the service secure, and comply with legal obligations.",
        },
        {
          kind: "table",
          caption: "Purposes and legal bases for processing",
          headers: ["Purpose", "Data used", "Legal basis"],
          rows: [
            [
              "Create and authenticate your account",
              "Name, email, password, authentication provider, roles",
              "Performance of a contract; legitimate interest in account security",
            ],
            [
              "Manage your customer profile and membership",
              "Contact details, address, subscription, and plan data",
              "Performance of a contract",
            ],
            [
              "Process payments and reconcile subscriptions",
              "Payment metadata, amount, status, date, subscription",
              "Performance of a contract; legal obligations",
            ],
            [
              "Send service messages and notifications",
              "Email and notification preferences",
              "Performance of a contract; consent where required",
            ],
            [
              "Operate comments and community features",
              "Comment text, rating, replies, timestamps",
              "Consent or legitimate interest, depending on the feature",
            ],
            [
              "Filter comment language and detect abusive content",
              "Comment text",
              "Legitimate interest in keeping the community safe",
            ],
            [
              "Maintain audit logs and prevent fraud or abuse",
              "Action, actor, entity, before and after values, IP address, user agent, success flag",
              "Legitimate interest in security and accountability; legal obligations",
            ],
            [
              "Respond to requests and resolve disputes",
              "Account, contact, subscription, and payment data",
              "Legitimate interest; legal obligations",
            ],
            [
              "Improve the Platform",
              "Aggregated or de-identified technical data",
              "Legitimate interest, using data that does not identify you where possible",
            ],
          ],
        },
        {
          kind: "paragraph",
          text: "We do not use your data for automated decision-making that produces legal or similarly significant effects. We do not sell your personal data. We do not use your data for third-party advertising.",
        },
      ],
    },
    {
      id: "cookies",
      title: "Cookies and local storage",
      blocks: [
        {
          kind: "paragraph",
          text: "The Platform uses a minimal set of cookies and browser storage. Authentication cookies are set and read by the server to keep you signed in. The frontend does not read cookie contents and does not use cookies for advertising, analytics, or cross-site tracking.",
        },
        {
          kind: "paragraph",
          text: "We also use local storage for your theme preference and a countdown value. These values stay in your browser and are not sent to the server as tracking data. For details, see the Cookie Notice.",
        },
        {
          kind: "list",
          items: [
            "Strictly necessary authentication cookies: required for sign-in and session refresh.",
            "Local storage: gym-admin-theme (dark or light) and countdown (remaining time for a timed UI element).",
            "No advertising cookies, no third-party analytics, no tracking pixels, and no sale of cookie data.",
          ],
        },
        {
          kind: "callout",
          tone: "info",
          title: "Clearing browser data",
          text: "You can clear cookies and local storage in your browser at any time. Clearing authentication cookies will sign you out.",
        },
      ],
    },
    {
      id: "payments",
      title: "Payments and Stripe",
      blocks: [
        {
          kind: "paragraph",
          text: "Online payments are processed by Stripe. When you choose online checkout, you are redirected to a Stripe-hosted page. The card number, expiration date, security code, and other payment credentials you enter there are processed by Stripe and are not received or stored by Gym Admin.",
        },
        {
          kind: "paragraph",
          text: "We receive payment metadata from Stripe, such as the amount, status, payment method category, and transaction date, so we can confirm your subscription and keep your payment history accurate. We do not receive your full card number or CVV.",
        },
        {
          kind: "list",
          items: [
            "Stripe acts as an independent payment processor and handles payment data under its own privacy policy and security standards.",
            "In-person payments may be recorded by gym staff using the Platform. Staff should record only the information needed to identify and reconcile the payment.",
            "We retain payment metadata for accounting, tax, and dispute-resolution purposes.",
          ],
        },
        {
          kind: "callout",
          tone: "success",
          title: "No card data stored",
          text: "Gym Admin does not store credit or debit card numbers, CVV codes, or full payment credentials.",
        },
      ],
    },
    {
      id: "audit",
      title: "Audit trail and security logs",
      blocks: [
        {
          kind: "paragraph",
          text: "The Platform records an audit trail of actions performed by users. Each entry may include the action, the affected entity, the actor's user ID and username, before and after values for changes, a success flag, a timestamp, the IP address, and the user agent.",
        },
        {
          kind: "paragraph",
          text: "We use this information to detect unauthorized activity, investigate incidents, support customer requests, and maintain accountability for administrative actions. Audit logs are accessible only to authorized roles and may be retained after an account is closed for security and compliance reasons.",
        },
        {
          kind: "list",
          items: [
            "Audit entries may contain personal data that was changed, such as a previous phone number or address. Access is restricted and logged.",
            "IP addresses and user agents are used for security investigations and are not used for advertising.",
            "We do not use audit data to make automated decisions about you.",
          ],
        },
      ],
    },
    {
      id: "sharing",
      title: "Sharing and third parties",
      blocks: [
        {
          kind: "paragraph",
          text: "We do not sell, rent, or trade your personal data. We do not share your gym data with third parties for their own marketing. We share data only in the limited circumstances described below.",
        },
        {
          kind: "list",
          items: [
            "Payment processing: Stripe receives the payment information you enter on its hosted checkout page.",
            "Social sign-in: if you choose Google or Facebook, the provider authenticates you and shares basic profile data such as your name and email address. We do not share your gym activity with those providers beyond what is necessary for authentication.",
            "Comment language filtering: comment text may be sent to OpenAI to filter language and detect abusive or inappropriate content. OpenAI processes only the comment text needed for this function.",
            "Service providers: hosting, database, security, and communication providers may process data on our behalf under confidentiality and data-protection obligations. They are not authorized to use your data for their own purposes.",
            "Legal requirements: we may disclose data if required by law, court order, or a competent authority, or if necessary to protect the rights, safety, or security of the Platform, our users, or the public.",
            "Business changes: if the gym or the Platform is involved in a merger, acquisition, or transfer of assets, data may be transferred as part of that transaction, subject to this Policy and applicable law.",
          ],
        },
        {
          kind: "callout",
          tone: "info",
          title: "No advertising or data brokers",
          text: "We do not share your data with advertising networks, data brokers, or analytics providers.",
        },
      ],
    },
    {
      id: "providers",
      title: "Third-party providers and technologies",
      blocks: [
        {
          kind: "paragraph",
          text: "Gym Admin uses a small set of providers to deliver specific functions. The table below summarizes who they are, why they are used, and what information they process. Each provider acts under its own terms and privacy policy, and we limit the information shared to what is necessary for the function.",
        },
        {
          kind: "table",
          caption: "Third-party providers, purposes, and processed information",
          headers: ["Provider", "Purpose", "Processed information"],
          rows: PROVIDER_ROWS,
        },
        {
          kind: "paragraph",
          text: "Stripe processes online payments and billing data. Google and Meta (Facebook) act as authentication providers when you choose social sign-in, sharing your email and profile information such as name and picture. OpenAI performs language filtering on comment text. None of these providers receives your password or full card details from Gym Admin.",
        },
        {
          kind: "links",
          title: "Stripe",
          items: STRIPE_LINKS,
        },
        {
          kind: "links",
          title: "Google",
          items: GOOGLE_LINKS,
        },
        {
          kind: "links",
          title: "Meta (Facebook)",
          items: META_LINKS,
        },
        {
          kind: "links",
          title: "OpenAI",
          items: OPENAI_LINKS,
        },
      ],
    },
    {
      id: "retention",
      title: "Data retention",
      blocks: [
        {
          kind: "paragraph",
          text: "We keep personal data only as long as necessary for the purposes described in this Policy, unless a longer period is required or permitted by law.",
        },
        {
          kind: "table",
          caption: "Typical retention periods",
          headers: ["Data", "Typical retention"],
          rows: [
            [
              "Account and profile data",
              "While your account is active, and for a reasonable period after closure to handle requests, disputes, and legal obligations.",
            ],
            [
              "Subscription and payment metadata",
              "For the period required by accounting, tax, and consumer-protection rules.",
            ],
            [
              "Comments and ratings",
              "While the content remains published, or until it is removed or your account is deleted, subject to moderation and legal requirements.",
            ],
            [
              "Notification preferences",
              "While your account is active, or until you change or delete them.",
            ],
            [
              "Audit logs",
              "For a security and compliance period determined by the gym, which may extend beyond account closure.",
            ],
            [
              "Backups and exports",
              "For the retention period of the backup or export, after which they are deleted or overwritten according to the gym's backup cycle.",
            ],
          ],
        },
        {
          kind: "paragraph",
          text: "When data is no longer needed, we delete it, anonymize it, or aggregate it. Some records may remain in backups for a limited time before they are overwritten.",
        },
      ],
    },
    {
      id: "security",
      title: "Security",
      blocks: [
        {
          kind: "paragraph",
          text: "We use technical and organizational measures to protect personal data, including role-based access, authentication controls, server-managed session cookies, audit logging, and restricted access to administrative tools.",
        },
        {
          kind: "list",
          items: [
            "Passwords are handled by the backend and are never stored in the browser. The frontend does not have access to your plain-text password.",
            "Access to customer, payment, backup, and audit data is limited to authorized roles.",
            "Administrative actions are recorded in the audit trail to support accountability.",
            "No method of transmission or storage is completely secure. If you suspect a security issue, contact us immediately.",
          ],
        },
        {
          kind: "callout",
          tone: "warning",
          title: "Protect your account",
          text: "Keep your password confidential and sign out on shared devices. We will never ask you for your password by email or phone.",
        },
      ],
    },
    {
      id: "rights",
      title: "Your privacy rights",
      blocks: [
        {
          kind: "paragraph",
          text: "Depending on where you live, you may have the right to access, correct, delete, or restrict the processing of your personal data, to object to certain processing, to withdraw consent, and to request a portable copy of your data. In Mexico, these are commonly known as ARCO rights: access, rectification, cancellation, and opposition. They are protected by the Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP).",
        },
        {
          kind: "definitions",
          items: [
            {
              term: "Access",
              description:
                "Request a copy of the personal data we hold about you and information about how it is used.",
            },
            {
              term: "Rectification",
              description:
                "Correct inaccurate or incomplete data. You can update some fields directly from your account settings.",
            },
            {
              term: "Cancellation",
              description:
                "Request deletion of your data, subject to legal retention obligations such as payment and audit records.",
            },
            {
              term: "Opposition",
              description:
                "Object to processing based on legitimate interests, subject to our compelling reasons or legal obligations.",
            },
            {
              term: "Withdrawal of consent",
              description:
                "Withdraw consent at any time where processing is based on consent, without affecting prior processing.",
            },
            {
              term: "Portability",
              description:
                "Request a structured, commonly used copy of the data you provided, where applicable.",
            },
          ],
        },
        {
          kind: "paragraph",
          text: `To exercise your rights, contact us at ${LEGAL_CONTACT_EMAIL}. We may need to verify your identity before responding. We will respond within the period required by applicable law. If you are not satisfied, you may contact the competent data-protection authority. In Mexico, this is the Instituto Nacional de Transparencia, Acceso a la Información y Protección de Datos Personales (INAI).`,
        },
        {
          kind: "callout",
          tone: "info",
          title: "Updating your details",
          text: "You can update your name, email, phone, and address from your account settings. Some changes may require staff verification.",
        },
      ],
    },
    {
      id: "portability",
      title: "Data portability and backups",
      blocks: [
        {
          kind: "paragraph",
          text: "Authorized administrators can generate data exports and backups from the Platform. These tools are restricted by role and are intended for operational continuity, legal compliance, and responding to data requests.",
        },
        {
          kind: "list",
          items: [
            "Backups may contain account, customer, subscription, payment, comment, and audit data.",
            "Access to backups and exports is limited to authorized staff and is recorded in the audit trail.",
            "If you request a copy of your data, we will provide it in a commonly used, machine-readable format where technically feasible.",
            "Do not share backup files or exports outside the authorized channels defined by the gym.",
          ],
        },
      ],
    },
    {
      id: "children",
      title: "Children's privacy",
      blocks: [
        {
          kind: "paragraph",
          text: "The Platform is not directed to children under 18. We do not knowingly collect personal data from children without the consent of a parent or legal guardian. If you believe a child has provided data without consent, contact us and we will take appropriate steps to delete it.",
        },
        {
          kind: "paragraph",
          text: "If the gym allows minors to register with guardian consent, the guardian is responsible for supervising the minor's use of the Platform and for the accuracy of the data provided.",
        },
      ],
    },
    {
      id: "transfers",
      title: "International transfers",
      blocks: [
        {
          kind: "paragraph",
          text: "The Platform may be hosted and operated in countries other than your own. If your data is transferred internationally, we take steps to ensure it receives an appropriate level of protection, including contractual safeguards and limiting transfers to what is necessary for the service.",
        },
        {
          kind: "paragraph",
          text: "Payment data entered on Stripe's checkout page is processed by Stripe in accordance with its own international transfer mechanisms. Social sign-in is handled by Google or Facebook under their respective policies, and comment language filtering by OpenAI follows OpenAI's data-processing terms.",
        },
      ],
    },
    {
      id: "changes",
      title: "Changes to this Policy",
      blocks: [
        {
          kind: "paragraph",
          text: "We may update this Privacy Policy to reflect changes in the Platform, legal requirements, or data practices. When we make material changes, we will post the updated Policy on this page, update the 'Last updated' date, and provide notice through the Platform or by email where appropriate.",
        },
        {
          kind: "paragraph",
          text: "If we make a change that requires your consent, we will ask for it before applying the change. You can always find the current version at /legal/privacy.",
        },
      ],
    },
    {
      id: "contact",
      title: "Contact",
      blocks: [
        {
          kind: "paragraph",
          text: `For privacy questions, requests, or complaints, contact ${LEGAL_CONTACT_EMAIL}. Include enough information for us to identify your account and understand your request. Do not include your password or full card details in any message.`,
        },
        {
          kind: "paragraph",
          text: "If you are a member and your request concerns your membership, you can also contact the gym's front desk. The gym may need to coordinate with the Platform administrator to complete your request.",
        },
      ],
    },
  ],
};

const COOKIES: LegalDocument = {
  id: "cookies",
  path: LEGAL_PATHS.cookies,
  title: "Cookie Notice",
  shortTitle: "Cookies",
  eyebrow: "Cookies and browser storage",
  description:
    "The authentication cookies and browser storage the app uses, and how you can control them.",
  updatedAt: LEGAL_LAST_UPDATED,
  version: LEGAL_VERSION,
  readingMinutes: 8,
  keyPoints: [
    "Only strictly necessary authentication cookies",
    "Theme and countdown values in local storage",
    "No advertising, analytics, or cross-site tracking",
    "Provider cookies only from Stripe, Google, or Meta",
  ],
  sections: [
    {
      id: "what",
      title: "What are cookies and similar technologies",
      blocks: [
        {
          kind: "paragraph",
          text: "Cookies are small text files that a website can store in your browser. Similar technologies include local storage and session storage, which store data in the browser without sending it with every request. They can be used for essential functions, preferences, analytics, or advertising.",
        },
        {
          kind: "paragraph",
          text: "This notice explains which cookies and storage technologies Gym Admin uses, why, and how you can control them.",
        },
      ],
    },
    {
      id: "approach",
      title: "Our approach",
      blocks: [
        {
          kind: "paragraph",
          text: "Gym Admin uses the smallest set of cookies and browser storage needed to operate the Platform. We do not use advertising cookies, third-party analytics, tracking pixels, or cross-site profiling. We do not sell cookie data.",
        },
        {
          kind: "list",
          items: [
            "No advertising or marketing cookies.",
            "No third-party analytics or tracking scripts.",
            "No cross-site tracking or fingerprinting.",
            "No cookie-based personalization beyond your theme preference.",
            "The frontend does not read document.cookie or expose cookie contents to page scripts.",
          ],
        },
        {
          kind: "callout",
          tone: "success",
          title: "Short version",
          text: "On our own domain we use authentication cookies to keep you signed in and local storage for your theme and a countdown. Stripe, Google, and Meta may set their own cookies only when you choose to use their payment or sign-in services.",
        },
      ],
    },
    {
      id: "authentication",
      title: "Strictly necessary authentication cookies",
      blocks: [
        {
          kind: "paragraph",
          text: "When you sign in, the server sets authentication cookies that allow the Platform to recognize your session and refresh it securely. These cookies are strictly necessary for the member area and administration tools to work.",
        },
        {
          kind: "table",
          caption: "Authentication cookies used by the Platform",
          headers: ["Cookie", "Purpose", "Type", "Duration"],
          rows: [
            [
              "Authentication session cookies",
              "Keep you signed in and allow the server to validate your session.",
              "Strictly necessary; set and read by the server.",
              "Session or until the configured expiry; removed on logout.",
            ],
            [
              "Refresh cookie",
              "Allows the server to refresh your session without asking you to sign in again.",
              "Strictly necessary; set and read by the server.",
              "Configured expiry; removed on logout.",
            ],
          ],
        },
        {
          kind: "paragraph",
          text: "Authentication cookies are managed by the backend and are intended to be HttpOnly and Secure. The frontend does not read their contents. Because these cookies are necessary, you cannot disable them while using the signed-in areas of the Platform. You can still browse the public pages without signing in.",
        },
        {
          kind: "callout",
          tone: "warning",
          title: "Clearing authentication cookies",
          text: "Clearing authentication cookies signs you out. You will need to sign in again to access your account.",
        },
      ],
    },
    {
      id: "local-storage",
      title: "Local storage used by the Platform",
      blocks: [
        {
          kind: "paragraph",
          text: "The frontend stores a few values in your browser's local storage. These values stay on your device and are not used for tracking. They are not sent to the server as analytics data.",
        },
        {
          kind: "table",
          caption: "Local storage keys used by the Platform",
          headers: ["Key", "Purpose", "Type", "Duration"],
          rows: [
            [
              "gym-admin-theme",
              "Remembers whether you selected the dark or light theme.",
              "Preference; local storage.",
              "Until you clear it or change the theme.",
            ],
            [
              "countdown",
              "Remembers the remaining time for a timed UI element so it can resume after a remount.",
              "Functional; local storage.",
              "Until the countdown ends or you clear it.",
            ],
          ],
        },
        {
          kind: "paragraph",
          text: "We do not store passwords, card numbers, or sensitive personal data in local storage. If you use a shared device, clear your browser storage after using the Platform.",
        },
      ],
    },
    {
      id: "session-storage",
      title: "Session storage",
      blocks: [
        {
          kind: "paragraph",
          text: "The Platform may use session storage for short-lived state during a visit. Session storage is cleared when you close the browser tab or when you sign out. It is not used for advertising or cross-site tracking.",
        },
        {
          kind: "list",
          items: [
            "Signing out clears both local storage and session storage used by the Platform.",
            "We do not use session storage to store your password or payment credentials.",
            "If you block storage, some convenience features such as theme persistence may not work, but essential pages should remain available.",
          ],
        },
      ],
    },
    {
      id: "third-party",
      title: "Third-party cookies",
      blocks: [
        {
          kind: "paragraph",
          text: "Gym Admin does not embed third-party advertising or analytics cookies. However, some third-party services you choose to use may set their own cookies when you interact with them.",
        },
        {
          kind: "list",
          items: [
            "Stripe: when you are redirected to Stripe's hosted checkout, Stripe may set cookies on its own domain to process the payment and prevent fraud. Those cookies are controlled by Stripe and are not accessible to Gym Admin.",
            "Google or Facebook: if you choose social sign-in, the provider may use cookies on its own domain as part of the authentication flow. Those cookies are controlled by the provider.",
            "Your bank or card issuer: if you complete a payment or verification step with your bank, your bank may use its own cookies on its domain.",
          ],
        },
        {
          kind: "paragraph",
          text: "OpenAI is used on our servers to filter comment language. It does not set cookies in your browser for this function, but its privacy and API data terms are included below for transparency.",
        },
        {
          kind: "paragraph",
          text: "We do not control third-party cookies. Review the privacy and cookie policies of those providers for more information.",
        },
        {
          kind: "links",
          title: "Provider cookie and privacy policies",
          items: [
            LEGAL_PROVIDER_LINKS.stripe.privacy,
            LEGAL_PROVIDER_LINKS.stripe.privacyCenter,
            LEGAL_PROVIDER_LINKS.google.privacy,
            LEGAL_PROVIDER_LINKS.meta.privacy,
          ],
        },
        {
          kind: "links",
          title: "OpenAI (server-side language filtering)",
          items: OPENAI_LINKS,
        },
      ],
    },
    {
      id: "managing",
      title: "Managing cookies and storage",
      blocks: [
        {
          kind: "paragraph",
          text: "You can control cookies and browser storage through your browser settings. Most browsers let you view, delete, and block cookies and site data. You can also use private browsing or clear site data after each visit.",
        },
        {
          kind: "list",
          items: [
            "Blocking authentication cookies will prevent you from signing in to the member area and administration tools.",
            "Clearing local storage resets your theme preference and any stored countdown.",
            "Clearing session storage ends short-lived state for the current tab.",
            "Deleting cookies does not delete your account or your data on the server.",
          ],
        },
        {
          kind: "paragraph",
          text: "The Platform does not currently respond to Do Not Track signals because it does not use cross-site tracking. If this changes, we will update this notice.",
        },
      ],
    },
    {
      id: "changes",
      title: "Changes to this notice",
      blocks: [
        {
          kind: "paragraph",
          text: "We may update this Cookie Notice if we change the cookies or storage technologies we use. When we make material changes, we will post the updated notice on this page, update the 'Last updated' date, and provide notice where appropriate.",
        },
        {
          kind: "paragraph",
          text: "The current version is always available at /legal/cookies.",
        },
      ],
    },
    {
      id: "contact",
      title: "Contact",
      blocks: [
        {
          kind: "paragraph",
          text: `If you have questions about this Cookie Notice or want to exercise your privacy rights, contact ${LEGAL_CONTACT_EMAIL}. For payment-related cookies, contact Stripe using the information on your receipt. For social sign-in cookies, contact Google or Facebook.`,
        },
      ],
    },
  ],
};

export const LEGAL_DOCUMENTS: readonly LegalDocument[] = [
  TERMS,
  PRIVACY,
  COOKIES,
];

export const getLegalDocument = (id: LegalDocumentId): LegalDocument => {
  const document = LEGAL_DOCUMENTS.find((item) => item.id === id);

  if (!document) {
    throw new Error(`Unknown legal document: ${id}`);
  }

  return document;
};
