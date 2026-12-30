export const DEFAULT_PRIVACY_DOC = {
  docType: 'PRIVACY_POLICY',
  version: '1.0.0',
  effectiveDate: '2026-01-01',
  lastUpdatedDate: '2026-12-23',
  companyName: 'Ajalkar Infotech India Pvt. Ltd.',
  productName: 'AAJAIKA',
  supportEmail: 'support@ajalkarpos.com',
  privacyEmail: 'privacy@ajalkarpos.com',
  jurisdiction: 'Pune, Maharashtra, India',
  title: 'Privacy Policy — AAJAIKA',
  sections: [
    {
      heading: '1. Information We Collect',
      body: `Ajalkar Infotech India Pvt. Ltd. ("Company", "we", "our", or "us") operates AAJAIKA, a cloud-connected hospitality and restaurant management platform. We collect and process only the personal, business, and operational data necessary to deliver our software services safely and in compliance with the Digital Personal Data Protection Act, 2023 (DPDPA) and applicable Indian laws.
### Categories of Data Collected
• Account & Identity Data: Full name, username, email address, mobile number, assigned role, and encrypted authentication credentials.
• Business & Branch Data: Hotel/restaurant name, branch locations, GSTIN, FSSAI license number, tax configuration, and hardware/printer preferences.
• Operational & POS Data: Dine-in and takeaway orders, table layouts, QR menu orders, Kitchen Order Tickets (KOT), menu items, inventory/stock adjustments, supplier/purchase invoices, and GST billing records.
• Staff & Attendance Records: Employee rosters, role permissions, attendance logs, and salary/payout entries recorded by authorized hotel administrators.
• Subscription & Payment Data: Selected subscription plan, billing cycle, GST invoice history, Razorpay order/payment IDs, and Super Admin approval status.
• Technical & Security Telemetry: IP address, device/browser user-agent, session timestamps, and audit logs for security and troubleshooting.`,
    },
    {
      heading: '2. Account & User Information',
      body: `When you register a new hospitality business or are provisioned as a branch user or staff member, we collect information required to establish and secure your identity on the platform.
### Registration & Profile Details
• Full name, business email address, 10-digit mobile number, city/state, and login username.
• Role classification (Single User, Multi-Branch Owner, Branch Admin, or Staff) used to enforce strict role-based access control (RBAC).
### Authentication & Session Security
• Passwords are never stored in plain text; they are hashed using BCrypt before persistence.
• Authenticated sessions use signed JSON Web Tokens (JWT) with token-versioning so password changes, logouts, or account deletions immediately invalidate older sessions.
• Optional Time-based One-Time Password (TOTP) Multi-Factor Authentication (MFA) secrets, when enabled by a user, are stored securely to protect account access.`,
    },
    {
      heading: '3. Hotel & Business Information',
      body: `To configure your workspace, branches, and tax-compliant invoices, AAJAIKA stores business-level configuration submitted by the Business Owner or Branch Admin.
### Business & Tax Configuration
• Legal/brand name, business logo (when uploaded by the owner), branch codes, physical addresses, and contact numbers.
• Statutory identifiers including Goods and Services Tax Identification Number (GSTIN), FSSAI license number, currency settings (INR), and CGST/SGST/IGST tax slab configurations.
### POS & Operational Setup
• Menu categories, item pricing, HSN/SAC codes, table capacities, QR ordering configurations, and thermal printer profiles (58mm, 80mm, or A4 formats).`,
    },
    {
      heading: '4. Customer, Employee & Billing Information',
      body: `AAJAIKA processes guest, order, and workforce data entered by hotel staff strictly on behalf of the subscribing Hotel Business Owner (who acts as the Data Fiduciary/Controller for their guests and employees).
### Guest, Order & Billing Records
• Guest names and phone numbers (when entered for dine-in, takeaway, or GST invoicing), table assignments, KOT preparation notes, itemized bills, discounts, and payment modes (Cash, UPI, Card, or Others).
### Inventory, Purchase & Staff Records
• Supplier names, GST purchase bills, input tax credit (ITC) figures, stock levels, and expense entries.
• Employee names, roles, branch assignments, attendance status, and payroll records managed by the Business Owner or Branch Admin.
• We do not use guest or employee operational records for third-party advertising or profiling.`,
    },
    {
      heading: '5. Device, Technical & Location Information',
      body: `We collect limited technical metadata required to keep the web application, Android/iOS mobile app, and backend APIs secure, responsive, and compatible with your hardware.
### Technical & Security Metadata
• IP address, HTTP user-agent, device/OS type, and request timestamps logged for rate limiting, fraud prevention, and consent/deletion audit trails.
• Local storage / AsyncStorage keys used strictly for session tokens, selected branch/language/theme preferences, and offline-resilient UI state.
### Hardware & Location Disclosures
• Bluetooth, Wi-Fi/LAN, or USB permissions are requested only when you connect a thermal receipt printer or scan local network servers.
• AAJAIKA does NOT collect continuous or background GPS location data, and does NOT capture biometric data or attendance selfie photographs.`,
    },
    {
      heading: '6. How We Use Information',
      body: `All collected data is processed strictly for legitimate business and operational purposes directly connected to providing AAJAIKA services.
### Core Operational Purposes
• Authenticating users, isolating multi-branch tenant data, and enforcing role-based permissions.
• Generating KOTs, dine-in/takeaway bills, GST tax invoices, purchase summaries, and real-time analytics dashboards.
• Processing subscription plan orders, verifying Razorpay payments, coordinating Super Admin payment approvals, and issuing SaaS tax invoices.
• Sending operational and account alerts (such as subscription status, support ticket updates, and security notifications) and maintaining audit logs.`,
    },
    {
      heading: '7. Data Sharing & Third-Party Services',
      body: `We do not sell, rent, or trade your personal information, hotel business data, or guest/employee records to third parties or data brokers.
### Authorized Service Providers
• Payment Gateway (Razorpay): Online subscription and hardware add-on payments are processed via Razorpay. When you pay, transaction identifiers and billing contact details are transmitted securely to Razorpay. We never store your card CVV, UPI PIN, or net-banking passwords.
• Infrastructure & Printing: Application data is hosted on secured backend/database infrastructure, and receipt printing uses native OS print/Bluetooth services (such as expo-print on mobile or browser print).
### Legal Disclosures
• Information may be disclosed only when required by applicable Indian law, court order, tax authority audit, or valid governmental request.`,
    },
    {
      heading: '8. Data Storage, Security & Protection',
      body: `We implement technical and organizational safeguards designed to protect data against unauthorized access, alteration, or accidental loss.
### Technical Safeguards in Place
• Encryption in transit over HTTPS/TLS for production API communication.
• BCrypt password hashing, signed JWT authentication with token-version revocation, optional TOTP MFA, and AES-GCM field-level encryption for sensitive configuration values.
• API rate-limiting, security headers, strict multi-tenant business/branch isolation (business_id / branch_id), and server-side role checks to prevent unauthorized cross-tenant access (IDOR).
### Incident Handling
• Security alerts and audit logs are monitored, and in the event of a confirmed personal data breach affecting your account, we will notify affected Business Owners and authorities as required under applicable Indian law.`,
    },
    {
      heading: '9. Data Retention, User Rights & Account Deletion',
      body: `We retain personal and business data only for as long as necessary to provide AAJAIKA services or satisfy mandatory statutory obligations.
### Retention Practices
• Active account profiles, branch configurations, and operational menus are retained while your business account remains active.
• Statutory GST invoices, tax reports, and subscription payment ledgers are retained for up to 8 years in accordance with Indian GST and Income Tax record-keeping requirements.
### Your Rights & Account Deletion
• Under the DPDPA 2023, Google Play Data Safety, and Apple App Privacy standards, you have the right to access, correct, withdraw consent for, or request deletion of your personal data.
• You can initiate account deletion in-app via Settings -> Delete Account, externally at /delete-account, or by emailing privacy@ajalkarpos.com. Employees can delete their personal profile without affecting the hotel business; Business Owners receive full disclosure of branch/staff impact before confirmation.`,
    },
    {
      heading: "10. Children's Privacy, Cookies, Updates & Contact",
      body: `### Children's Privacy
• AAJAIKA is a B2B hospitality management platform intended solely for business owners, administrators, and authorized adult staff (18 years and older). We do not knowingly collect personal data from children under 18.
### Cookies & Local Storage
• We use essential browser local storage / mobile AsyncStorage strictly for authentication tokens, active branch selection, language, and theme preferences — not for third-party behavioral advertising.
### Policy Updates & Grievance Contact
• Material changes to this Privacy Policy will be published with an updated effective date and version number, and where required, we will prompt for fresh consent.
• Data Fiduciary / Company: Ajalkar Infotech India Pvt. Ltd., Pune, Maharashtra, India | Privacy & Grievance Email: privacy@ajalkarpos.com | Support Email: support@ajalkarpos.com.`,
    },
  ],
};

export const DEFAULT_TERMS_DOC = {
  docType: 'TERMS_AND_CONDITIONS',
  version: '1.0.0',
  effectiveDate: '2026-01-01',
  lastUpdatedDate: '2026-12-23',
  companyName: 'Ajalkar Infotech India Pvt. Ltd.',
  productName: 'AAJAIKA',
  supportEmail: 'support@ajalkarpos.com',
  privacyEmail: 'privacy@ajalkarpos.com',
  jurisdiction: 'Pune, Maharashtra, India',
  title: 'Terms & Conditions (Terms of Use) — AAJAIKA',
  sections: [
    {
      heading: '1. Acceptance of Terms & Description of Services',
      body: `These Terms & Conditions ("Terms") govern your access to and use of the AAJAIKA platform (web application, Android/iOS mobile application, and backend services), operated by Ajalkar Infotech India Pvt. Ltd. ("Company", "we", "us").
### Acceptance
• By creating an account, clicking "I agree", or using any AAJAIKA module, you confirm that you are at least 18 years old, authorized to bind your hospitality business, and agree to these Terms and our Privacy Policy.
### Platform Services
• AAJAIKA provides cloud-enabled POS billing, Kitchen Order Ticket (KOT) workflows, dine-in table & QR ordering, menu & inventory/stock management, purchase & supplier tracking, staff roster/attendance management, multi-branch owner analytics, and GST tax reporting.`,
    },
    {
      heading: '2. Account Registration, Eligibility & User Roles',
      body: `### Registration & Accuracy
• You must provide accurate business name, owner name, email, mobile number, and location details during registration and keep them updated.
### User Roles & Responsibilities
• Business Owner / Single User: Holds administrative authority over business settings, subscription plans, GST/tax setup, branch creation, and staff provisioning.
• Branch Admin & Staff: Access is restricted to permissions and branches assigned by the Business Owner. Owners and Branch Admins are solely responsible for safeguarding credentials, revoking access for departing employees, and verifying operational entries.`,
    },
    {
      heading: '3. Subscription Plans, Pricing, GST & Payment Terms',
      body: `### Available Plans & Hardware
• AAJAIKA offers a 7-Day Free Trial (for eligible new registrations) and paid subscription plans (including Single Hotel, Branch Plan, and Unlimited Branch Plan) on Monthly or Yearly billing cycles, as well as optional one-time hardware purchases such as POS Thermal Printers.
### Taxes & Payment Processing
• All subscription fees and hardware purchases are billed in Indian Rupees (INR) and are subject to applicable Indian Goods and Services Tax (18% GST unless otherwise specified by law).
• Online payments are processed via Razorpay. For subscription upgrades and paid registrations, payment verification is followed by Super Admin approval before the paid subscription plan becomes active.`,
    },
    {
      heading: '4. Renewal, Expiration, Suspension & Refund Policy',
      body: `### Trial Expiry, Renewal & Suspension
• Upon expiry of a 7-Day Free Trial or paid subscription period, dashboard operations are locked until a valid plan is purchased/renewed and approved. Accounts may also be suspended for non-payment, chargebacks, or material breach of these Terms.
### Cancellation & Refund Policy
• You may choose not to renew your subscription before the next billing cycle. Once a subscription period is activated or a hardware order is dispatched, fees are generally non-refundable, except in cases of verified duplicate charges, failed activation where payment was captured, or where refunds are mandated by applicable Indian consumer law.`,
    },
    {
      heading: '5. Business Data Responsibilities & Acceptable Use',
      body: `### Hotel Business & Customer Data Responsibilities
• The Business Owner is responsible for the accuracy of menu prices, GST tax slabs, FSSAI/GSTIN details, customer billing entries, and lawful collection/handling of guest and employee personal data under the DPDPA 2023.
### Acceptable Use & Prohibited Activities
• You agree not to: (a) reverse engineer, decompile, or copy AAJAIKA source code; (b) bypass subscription locks, authentication, or multi-tenant isolation; (c) upload malicious code or overload APIs; or (d) use AAJAIKA for unlawful or fraudulent billing.`,
    },
    {
      heading: '6. Availability, Maintenance, Support, Backups & IP',
      body: `### Software Availability, Maintenance & Support
• We aim for reliable uptime across web and mobile clients; however, temporary interruptions may occur during scheduled maintenance, server upgrades, or network/internet outages outside our control. Technical support is available through in-app Support tickets and support@ajalkarpos.com.
### Data Backup & Intellectual Property
• We perform periodic database backups for disaster recovery, while Business Owners are advised to export periodic GST/sales reports for their own statutory archives.
• All software code, UI designs, logos, trademarks, and documentation of AAJAIKA remain the exclusive intellectual property of Ajalkar Infotech India Pvt. Ltd.`,
    },
    {
      heading: '7. Third-Party Services, Liability, Termination & Data Ownership',
      body: `### Third-Party Integrations
• Third-party services such as Razorpay payment processing and OS/hardware printer drivers are governed by their respective providers' terms and availability.
### Data Ownership & Account Termination
• You retain ownership of your hotel's business and billing data. Upon termination or verified account deletion, personal credentials are anonymized/deleted while statutory GST and payment records are retained as required by Indian law.
### Limitation of Liability
• To the maximum extent permitted under Indian law, Ajalkar Infotech India Pvt. Ltd. shall not be liable for indirect, incidental, or consequential damages (including loss of profits or hardware failure). Total aggregate liability for any claim shall not exceed the subscription fees paid by you in the preceding 3 months.`,
    },
    {
      heading: '8. Changes to Terms, Governing Law & Grievance Contact',
      body: `### Updates to Terms
• We may update these Terms & Conditions to reflect product improvements, pricing/tax updates, or legal changes. Material updates will be communicated in-app with a revised version and effective date.
### Governing Law & Jurisdiction
• These Terms are governed by and construed in accordance with the laws of India, and any disputes shall be subject to the exclusive jurisdiction of the competent courts in Pune, Maharashtra, India.
### Contact & Grievance Redressal
• Company: Ajalkar Infotech India Pvt. Ltd., Pune, Maharashtra, India | Support: support@ajalkarpos.com | Privacy & Grievance: privacy@ajalkarpos.com.`,
    },
  ],
};

export const DEFAULT_LICENSE_DELETION_DOC = {
  docType: 'DATA_DELETION_POLICY',
  version: '1.0.0',
  effectiveDate: '2026-01-01',
  lastUpdatedDate: '2026-12-23',
  companyName: 'Ajalkar Infotech India Pvt. Ltd.',
  productName: 'AAJAIKA',
  supportEmail: 'support@ajalkarpos.com',
  privacyEmail: 'privacy@ajalkarpos.com',
  jurisdiction: 'Pune, Maharashtra, India',
  title: 'Software License & Account Data Deletion Policy — AAJAIKA',
  sections: [
    {
      heading: '1. Software Licensing & Deployment Scope',
      body: 'AAJAIKA is licensed on a subscription basis (7-Day Free Trial, Single Hotel, Branch Plan up to 5 branches, and Unlimited Branch Plan) for Windows 10/11 Desktop and Modern Web Browsers.',
    },
    {
      heading: '2. How to Request Account Deletion',
      body: 'Authenticated users can submit a deletion request directly inside AAJAIKA via Settings -> Delete Account, externally at /delete-account, or by emailing privacy@ajalkarpos.com from their registered email address.',
    },
    {
      heading: '3. Identity Verification & Processing',
      body: 'In-app deletion requires password verification and explicit impact acknowledgement. External web/email requests undergo registered email verification before execution.',
    },
    {
      heading: '4. Employee vs. Business Owner Account Deletion',
      body: 'Deleting an employee/branch staff account removes only that employee’s personal login and PII and never deletes the hotel business or other staff records. Business Owner deletion explains the impact on associated branches and staff accounts.',
    },
    {
      heading: '5. What Is Deleted vs. Statutorily Retained',
      body: 'Personal login credentials, full name, phone number, and active sessions are deleted or anonymized. GST tax invoices, payment ledgers, and statutory accounting records are retained for up to 8 years under Indian GST and Income Tax laws.',
    },
    {
      heading: '6. Retention Periods & Support Contact',
      body: 'Scheduled requests include a 7-day grace period during which cancellation is permitted, or users may choose immediate deletion where eligible. Contact: privacy@ajalkarpos.com | support@ajalkarpos.com.',
    },
  ],
};
