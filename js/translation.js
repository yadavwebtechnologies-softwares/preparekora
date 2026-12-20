"use strict";
(function () {
  const STRINGS = {
    en: {
      navAbout: "About", navFindUs: "Find Us",
      mockTestsHeading: "Mock Tests", mockTestsSub: "Explore mock tests and prepare for your next exam.",
      today: "Today", yesterday: "Yesterday", earlier: "Earlier", noMockTests: "No mock tests available.",
      searchPlaceholder: "Search tests or teachers...", searchHint: "Search for a mock test or teacher.", noMatches: "No matching mock tests found.",
      start: "Start", questionsUnit: "Questions", minutesUnit: "Minutes", byLine: "By {name}", loading: "Loading…", loadFailed: "Could not load. Please refresh.",
      mockTestEyebrow: "Mock Test", questions: "Questions", minutes: "Minutes", marks: "Marks",
      rule1: "Each question carries 1 mark.", rule2: "There is no negative marking.", rule3: "The test is submitted automatically when the timer ends.", startTest: "Start Test",
      almostThere: "Almost there", enterDetails: "Enter your details", testLabel: "Test", yourName: "Your name", yourWhatsApp: "WhatsApp number (optional)",
      whatsAppHint: "Only used by the publisher if needed.", requiredField: "This field is required.", nameTooShort: "Name must be at least 2 characters.", nameTooLong: "Name is too long.", invalidWhatsApp: "Enter a valid WhatsApp number.",
      beginTest: "Begin test", back: "Back", questionOf: "Question {n} of {total}", markForReview: "Mark for review", unmarkReview: "Unmark review", clearResponse: "Clear response", previous: "Previous", next: "Next",
      submitTest: "Submit test", paletteBtn: "Questions", paletteTitle: "Questions", legendAnswered: "Answered", legendNotAnswered: "Not answered", legendMarked: "Marked", legendCurrent: "Current",
      statusAnswered: "Answered", statusNotAnswered: "Not answered", statusMarked: "Marked for review", statusNotVisited: "Not visited", confirmTitle: "Submit test?", confirmAnswered: "Answered", confirmUnanswered: "Unanswered", confirmMarked: "Marked",
      cancel: "Cancel", confirmYes: "Submit", timeUp: "Time is up. Your test has been submitted.", oneMinuteLeft: "One minute remaining.", resultEyebrow: "Result", correct: "Correct", wrong: "Wrong", unattempted: "Unattempted", timeTaken: "Time taken",
      download: "Download result", retake: "Retake", home: "Home", optionsLegend: "Answer options", scoreOf: "{a} of {b} correct", testNotFound: "Test not found", testNotFoundSub: "The test you are looking for does not exist or was removed.", backToHome: "Back to home", closeSearch: "Close search",
      resultPngTitle: "MOCK TEST RESULT", resultPngDate: "Date", resultPngName: "Name", adminLogin: "Admin login", adminLoginSub: "Sign in to manage your tests.", username: "Username", password: "Password", signIn: "Sign in", signOut: "Sign out", invalidLogin: "Invalid username or password.",
      dashboard: "Dashboard", myTests: "My tests", newTest: "New test", settings: "Settings", displayName: "Display name", save: "Save", saved: "Saved", delete: "Delete", edit: "Edit", copyUrl: "Copy URL", urlCopied: "Link copied",
      publish: "Publish", unpublish: "Unpublish", draft: "Draft", published: "Published", noTests: "No tests yet. Create your first test.", confirmDelete: "Delete this test permanently?", confirmPublish: "Publish this test? Students will see it on the homepage.", confirmUnpublish: "Unpublish this test? It will be hidden from the homepage.",
      testTitle: "Test title", durationMinutes: "Duration (minutes)", addQuestion: "Add question", removeQuestion: "Remove", questionText: "Question", optionText: "Option", correctAnswer: "Correct answer", saveDraft: "Save draft", publishNow: "Publish now", backToDashboard: "Back to dashboard", backToTests: "Back to tests", deleteQuestion: "Delete question",
      testCreated: "Test created", testUpdated: "Test updated", testDeleted: "Test deleted", testPublished: "Test published", testUnpublished: "Test unpublished", fillAllFields: "Please fill all required fields.", atLeastOneQuestion: "Add at least one question.", needAnswer: "Mark the correct answer for every question.", nameUpdated: "Display name updated", saving: "Saving…", required: "Required",
      interruptTitle: "Test Interrupted", interruptBody: "You left the test screen. Please stay on the test page.", resumeTest: "Resume test", terminatedTitle: "Test Terminated", terminatedBody: "You have exceeded the allowed limit for leaving the test screen. You cannot restart this test in this session.", interruptWarn: "Warning {n} of {total}",
      adminInterruption: "Interruption warnings", adminInterruptionEnable: "Enable interruption warnings", adminInterruptionEnableHint: "When enabled, switching tabs during a test counts as a violation.", adminInterruptionDuration: "Termination cooldown (minutes)", adminInterruptionDurationHint: "After 5 violations, the student is blocked from retaking for this many minutes.",
      termsTitle: "Terms & Privacy", termsSubtitle: "Please read these terms carefully before using PrepareKora.in.", termsEffectiveLabel: "Effective date:", termsUpdatedLabel: "Last updated:", termsWebsiteLabel: "Website:", termsContactLabel: "Contact:",
      termsSection1Title: "1. Terms of Service", terms11Title: "1.1 Acceptance", terms11Body: 'By accessing or using PrepareKora.in ("the Website", "we", "us"), you agree to be bound by these Terms of Service. If you do not agree, please do not use the Website.',
      terms12Title: "1.2 Nature of the Service", terms12Body: 'PrepareKora.in provides free, non-commercial mock tests for exam preparation. All tests are created and published by independent teachers ("Publishers"). The Website acts as a platform for hosting these tests.',
      terms13Title: "1.3 Eligibility", terms13Body: "The Website is intended for students of all ages preparing for competitive exams. If you are under the age of 18, please use the Website only with the consent of a parent or guardian.",
      terms14Title: "1.4 User Responsibilities", terms14Body: '<ul><li>You must provide a valid name before starting any test.</li><li>The name you provide will appear on your result.</li><li>You must not share your test link with others during an active attempt.</li><li>You must not attempt to cheat, manipulate, or interfere with the test system, including switching tabs or leaving the test screen (see 1.5).</li><li>You must not use the Website for any unlawful purpose.</li></ul>',
      terms15Title: "1.5 Test Interruption Policy", terms15Body: "To maintain fairness, the Website monitors whether you leave the test screen (by switching tabs, minimizing the browser, or leaving the app). Each violation is recorded. After a configured number of violations (default: 5), your test will be terminated and you will be blocked from retaking it for a short period (default: 5 minutes). This behaviour is intentional and forms part of your agreement to use the Website.",
      terms16Title: "1.6 Publishers", terms16Body: "Publishers are independent teachers who create test content. The Website does not verify the accuracy of any test, question, or answer. We are not responsible for errors in content created by Publishers.",
      terms17Title: "1.7 Intellectual Property", terms17Body: "Test content is owned by the respective Publishers. The Website design, code, and branding are the property of PrepareKora.in and Yadav Web Technologies. You may not copy, redistribute, or republish any content without written permission.",
      terms18Title: "1.8 No Warranty", terms18Body: 'The Website is provided "as is" and "as available", without any warranty of any kind, express or implied. We do not guarantee that the Website will be error-free, uninterrupted, or secure.',
      terms19Title: "1.9 Limitation of Liability", terms19Body: "To the maximum extent permitted by law, PrepareKora.in, its founders, admins, and Publishers shall not be liable for any indirect, incidental, or consequential damages arising from your use of the Website, including but not limited to loss of data, exam outcomes, or academic results.",
      terms110Title: "1.10 Termination of Access", terms110Body: "We reserve the right to suspend or terminate your access to the Website at any time, without notice, for violation of these terms or for any other reason.", terms111Title: "1.11 Changes to Terms", terms111Body: "We may update these terms from time to time. Continued use of the Website after changes constitutes acceptance of the updated terms.", terms112Title: "1.12 Governing Law", terms112Body: "These terms are governed by the laws of India. Any disputes shall be subject to the jurisdiction of courts in Assam, India.",
      termsSection2Title: "2. Privacy Policy", terms21Title: "2.1 Information We Collect", terms21Body: '<p>When you take a mock test, we collect:</p><ul><li><strong>Your name</strong> — required, used to identify you on your result card.</li><li><strong>Your WhatsApp number</strong> — optional, used only if the Publisher needs to contact you.</li><li><strong>Test answers and score</strong> — used to calculate and display your result.</li><li><strong>Time taken</strong> and timestamp of submission.</li><li><strong>Test title</strong> you attempted.</li></ul><p>We do <strong>not</strong> collect your email, address, payment information, or any other personal data beyond what is listed above.</p>',
      terms22Title: "2.2 Why We Collect It", terms22Body: "<ul><li>To calculate and display your test result.</li><li>To generate your result card (which includes your name).</li><li>To allow the Publisher of that test to view student performance.</li><li>To help Publishers improve their tests based on aggregate data.</li></ul>",
      terms23Title: "2.3 Who Can See Your Data", terms23Body: '<ul><li><strong>You</strong> — via the result screen immediately after submission.</li><li><strong>The Publisher of that test</strong> — via an admin dashboard, they can see your name, WhatsApp (if provided), score, and submission time.</li><li><strong>PrepareKora.in administrators</strong> — for operational support.</li></ul><p>Your data is <strong>not</strong> visible to other students, not publicly searchable, and not shared with any third party.</p>',
      terms24Title: "2.4 How Data Is Stored", terms24Body: "Data is stored in Firebase Realtime Database (Google Cloud). All data is transmitted over encrypted HTTPS connections. Only authenticated administrators can access the raw data.", terms25Title: "2.5 Data Retention", terms25Body: "Submissions are retained as long as the corresponding test exists. Each test stores up to the most recent 500 submissions; older submissions are automatically deleted.", terms26Title: "2.6 No Selling or Sharing", terms26Body: "We <strong>never</strong> sell, rent, trade, or share your personal data with third parties for marketing, advertising, or any commercial purpose.", terms27Title: "2.7 Cookies and Local Storage", terms27Body: "We use browser localStorage to remember your language preference and to cache test questions. We do <strong>not</strong> use tracking cookies, ad networks, or third-party analytics.",
      terms28Title: "2.8 Your Rights", terms28Body: '<p>You have the right to:</p><ul><li>Request a copy of your stored data.</li><li>Request deletion of your submissions.</li><li>Withdraw consent at any time.</li></ul><p>To exercise any of these rights, contact us at <a href="mailto:contact@preparekora.in">contact@preparekora.in</a> with your name and the test you attempted. We will respond within 7 working days.</p>', terms29Title: "2.9 Children's Privacy", terms29Body: "Students under 18 should use the Website with parental or guardian consent. If a parent believes their child has submitted personal data without consent, they may contact us for deletion.", terms210Title: "2.10 Data Security", terms210Body: "We take reasonable measures to protect your data, including server-side authentication, encrypted storage, and restricted access. However, no system is 100% secure, and we cannot guarantee absolute security.", terms211Title: "2.11 Changes to Privacy Policy", terms211Body: 'We may update this policy. Significant changes will be indicated by updating the "Last updated" date at the top of this page.', terms212Title: "2.12 Contact for Complaints", terms212Body: '<p>For any privacy-related complaint or data deletion request:</p><p><strong>Email:</strong> <a href="mailto:contact@preparekora.in">contact@preparekora.in</a><br><strong>Prepared by:</strong> PrepareKora.in · Yadav Web Technologies</p>', termsFooterConfirm: "By using PrepareKora.in, you confirm that you have read and understood these Terms of Service and Privacy Policy.",
      importJson: "Import JSON", importTitle: "Import questions from JSON", importHelp: "Paste a question array or a full test object. Every entry is validated before import.", importFormatToggle: "JSON format", importPasteLabel: "JSON", importConfirmBtn: "Import", importEmpty: "Paste JSON first.", importInvalid: "Invalid JSON — check the syntax and try again.", importInvalidShape: "Provide a question array or a test object with a questions array.", importNoQuestions: "No questions found in the JSON.", importSuccess: "Imported {n} question(s).", importRuleQ: "q — required, English text", importRuleOptions: "options — exactly 4 strings", importRuleAnswer: "answer — 0 to 3 (A=0, B=1, C=2, D=3)", importRuleType: 'type — optional: "math" or "reasoning"', importRuleLatex: "latex — optional, math only", importRuleImage: "imageBase64 — optional, data:image/... (max ~500KB)",
      reviewAnswers: "Review Answers", reviewHide: "Hide Review", reviewCorrectAnswer: "Correct answer", reviewYourAnswer: "Your answer", reviewExplanation: "Explanation", reviewExplanationLoading: "Generating explanation…", reviewExplanationFailed: "Explanation unavailable.", prevPage: "Previous", nextPage: "Next", pageOf: "Page {a} of {b}", showHint: "Show Hint", hintLoading: "Getting hint…", submittedEyebrow: "Submitted", submittedTitle: "Exam submitted", submittedBody: "Your exam paper has been submitted. Kindly wait for your result in the concerned WhatsApp group.",
      navDashboard: "Dashboard", navPremium: "Premium", loginWelcomeBack: "Welcome back", loginWelcomeSub: "Sign in to take tests and track your progress.", continueWithGoogle: "Continue with Google", orDivider: "or", tabSignIn: "Sign in", tabSignUp: "Create account", createAccountTitle: "Create your account", createAccountSub: "Free forever. No credit card required.", fullNameLabel: "Full name", emailLabel: "Email", passwordLabel: "Password", forgotPassword: "Forgot password?", signupTermsAgree: "By creating an account you agree to our", termsWord: "Terms", privacyWord: "Privacy", whatsappRequiredHint: "Required — we only contact you about test issues", whatsappInvalid: "Enter a valid WhatsApp number", passwordShort: "Password must be at least 6 characters", nameRequired: "Please enter your name", signInRequired: "Sign in required", signInToTake: "Sign in to attempt this test", freeTests: "Free Tests", freeTest: "Free", completeProfileTitle: "Complete your profile", completeProfileSub: "Just WhatsApp is required to continue.", profileSaved: "Profile saved", signOutConfirmTitle: "Sign out?", signOutConfirmSub: "Are you sure you want to sign out?", signOutConfirmBtn: "Sign out", premiumHeading: "Premium", premiumSub: "Unlock every mock test with one affordable plan.", premiumActive: "Premium Active", premiumInactive: "No active plan", premiumChoosePlan: "Choose a Plan", premiumPayCta: "Pay on WhatsApp", premiumMyRequests: "My Requests", premiumRequiredTitle: "You have used your free trial", premiumRequiredBody: "Upgrade to Premium to access this and all other mock tests — unlimited.", premiumGoToPanel: "Go to Premium", ebooksHeading: "Ebooks & Guidebooks", ebooksSub: "Curated guides to boost your exam preparation.", ebookBuy: "Buy on WhatsApp", ebookView: "View", premQuotaHeading: "Daily Test Quota", premQuotaUnlimited: "You have unlimited access to all tests.", premQuotaUsedOf: "{used} of {quota} free tests used today", premQuotaRemaining: "{n} test(s) remaining — resets at midnight IST.", premQuotaExhausted: "Quota exhausted. Upgrade to Premium for unlimited access.", premExpiringSoon: "Heads up", premRenew: "Renew",
      // ABOUT PAGE — ENGLISH
      aboutPageTitle: "About — PrepareKora.in",
      aboutPageHeading: "About PrepareKora.in",
      aboutPageSubtitle: "An independent exam-preparation platform built to make practice more accessible for students.",
      aboutWhatWeDo: "What We Do",
      aboutAccessibleHeading: "Accessible exam practice",
      aboutAccessibleBody: "PrepareKora provides online mock tests and practice resources for students preparing for competitive examinations, with a focus on Assam-based exams and other recruitment tests.",
      aboutFreeTestsBody: "Students can explore available free mock tests and practise at their own pace. Paid Premium access and eBooks may also be offered with their applicable plan details and conditions.",
      aboutHowItWorks: "How It Works",
      aboutMockResultsHeading: "Mock tests and results",
      aboutMockPublisherBody: "Tests and questions are prepared, selected and managed by the authorised platform administrator. After submitting a test, students can view their result and use available review features.",
      aboutStudentTestBody: "Students can use the available test features to practise, review answers and understand their performance. Access may depend on the test settings, account status and any applicable quota or Premium validity.",
      aboutAssameseFirst: "Assamese and English",
      aboutBilingualHeading: "Bilingual learning experience",
      aboutBilingualBody: "PrepareKora supports English and Assamese interfaces. Page content is prepared in both languages so users can switch languages without relying on automatic, on-demand translation for the main interface text.",
      aboutUnderTheHood: "Behind the Platform",
      aboutMobileFirstHeading: "Designed for everyday devices",
      aboutMobileFirstBody: "The platform is designed to work on desktop and mobile browsers, with an interface intended to make test access and preparation straightforward.",
      aboutLimitations: "Important Limitations",
      aboutPracticeNotPredictionHeading: "Practice, not a prediction",
      aboutPracticeNotPredictionBody: "Mock tests and their scores are learning tools. They are not official examination results and do not guarantee selection, qualification, employment or any particular examination outcome. Always verify official examination information with the relevant authority.",
      aboutOperator: "About the Operator",
      aboutIndependentHeading: "Independently operated project",
      aboutIndependentBody: "PrepareKora is an independently operated online project maintained by Yadav Subba.",
      aboutYwtStatusBody: "Yadav Web Technologies is an unregistered business/project name used by the operator. It is not a separate incorporated company or legal entity.",
      aboutGetInTouch: "Get in Touch",
      aboutContactHeading: "Contact and support",
      aboutContactBody: "For questions, support requests, content reports, privacy requests or grievances, use the Contact page or the email address below.",
      aboutOperatorLabel: "Operator:", aboutEmailLabel: "Email:", aboutWhatsAppLabel: "WhatsApp:", aboutEmailUsBtn: "Email us",
      aboutNavPrivacy: "Privacy", aboutNavTerms: "Terms", aboutNavDisclaimer: "Disclaimer", aboutNavPremium: "Premium Plans", aboutNavRefund: "Refund Policy", aboutNavAdmin: "Administrator",
      aboutDesktopNavAria: "Desktop navigation", aboutMobileNavAria: "Mobile navigation", aboutFooterNavAria: "Footer navigation", aboutLanguageAria: "Language", aboutBrandHomeAria: "PrepareKora home", aboutSearchAria: "Search mock tests", aboutMenuToggleAria: "Open navigation menu",

      // PRIVACY POLICY — ENGLISH
      privacyPageTitle: "Privacy Policy — PrepareKora",
      privacyHeading: "Privacy Policy",
      privacyIntro: "This Privacy Notice explains what personal data PrepareKora processes, why it is used, how it is handled, and how you can exercise your privacy rights.",
      privacyRelatedPages: 'Related pages: <a href="disclaimer.html">Disclaimer</a> · <a href="terms.html">Terms of Service</a>',
      privacyEffectiveLabel: "Effective date:", privacyEffectiveDate: "30 November 2026", privacyUpdatedLabel: "Last updated:", privacyUpdatedDate: "30 November 2026",
      privacyS1Heading: "1. Personal data we collect",
      privacyS1Intro: "The personal data processed depends on whether you use PrepareKora as a guest or create a registered account.",
      privacyGuestData: "<strong>Guest test details</strong> — a name is required before a guest user starts an available free test. An optional WhatsApp/mobile number may also be provided. We do not independently verify the name or telephone number. Guest users are not required to provide an email address or date of birth through the current guest test flow.",
      privacyRegisteredData: "<strong>Registered account details</strong> — registration may involve your name, email address, optional WhatsApp/mobile number, authentication details and information associated with your Firebase or Google sign-in account. Firebase Authentication handles password authentication. Your password is not stored in our Firebase Realtime Database.",
      privacyDOB: "<strong>Date of birth and adult declaration</strong> — during account registration, you enter your date of birth so that the system can calculate and check whether you meet the 18+ account eligibility requirement. The current registration process sends the date of birth to our backend for this check but does not save it in the new student profile or age-declaration record. We retain the resulting adult self-declaration, its version and acceptance time, rather than the date of birth itself. The declaration is not independent identity verification.",
      privacyConsentRecords: "<strong>Privacy and Terms acceptance records</strong> — for registered accounts, we record whether you accepted the Privacy Notice and Terms, the applicable notice and Terms versions, the language selected and the acceptance time.",
      privacyTestInfo: "<strong>Test information</strong> — this may include the test identifier and title, selected answers, score, time taken, submission date and time, and test-session or integrity information needed to operate the test, display results, maintain available test history and apply test restrictions.",
      privacyPremiumRequests: "<strong>Premium and eBook requests</strong> — when you make a request, we may process the selected plan or eBook, request details, account information, contact details, request status, approval or rejection information and access-validity information. Payment verification is handled manually through WhatsApp and the relevant UPI/payment service. The Website does not currently provide an integrated payment gateway.",
      privacySupportInfo: "<strong>Communications and support information</strong> — information you voluntarily provide when contacting us about a test issue, feedback, account problem, privacy request, Premium request or other support matter.",
      privacyTechnicalInfo: "<strong>Technical information</strong> — hosting, authentication, database and infrastructure providers may process technical information such as IP address, browser or device information, request information and security-related metadata when you access their services. The information collected depends on the provider and its applicable policies.",
      privacyPaymentWarning: "If you send payment screenshots, transaction references or other payment information through WhatsApp, that information is also processed by WhatsApp and the relevant payment service under their own terms and privacy policies. Do not send passwords, UPI PINs, card PINs, OTPs or banking security credentials to us.",
      privacyS2Heading: "2. How and where data is stored",
      privacyS2P1: "PrepareKora uses Firebase Authentication to manage account authentication and Firebase Realtime Database for relevant account, consent, test, submission and request records. Cloudflare Workers support backend API requests, server-side processing and access-control operations. The static Website is hosted through GitHub Pages. These services may process technical or personal information as needed to operate the Website and its features.",
      privacyS2P2: "Personal data is transmitted over HTTPS when communicating with the relevant services through their secure endpoints. Protected backend operations use authentication and server-side authorisation controls, including an administrator allowlist for restricted administrative operations. Administrative access is intended to be limited to authorised administrator accounts.",
      privacyS2P3: "Firebase/Google, Cloudflare, GitHub and other configured providers may process or store information in India or in other countries depending on their infrastructure, service configuration and applicable terms. We do not represent that all personal data is stored exclusively in India. Any transfer of personal data outside India is subject to applicable Indian law and government restrictions.",
      privacyS2P4: "Each external provider may have its own privacy policy, security practices and retention arrangements. WhatsApp and payment services are separate services that you may choose to use when communicating with us or making a manual payment.",
      privacyS3Heading: "3. Why we process personal data",
      privacyS3Intro: "We process personal data for the following specific purposes, depending on the feature you choose to use:",
      privacyAccountPurpose: "<strong>Account creation and authentication:</strong> your name, email, authentication information and optional contact number are used to create, authenticate and manage your account, maintain your profile and provide account-related services.",
      privacyAdultPurpose: "<strong>Adult eligibility:</strong> the date of birth you enter during registration is processed to calculate and check whether you meet the 18+ account eligibility requirement. The resulting adult declaration is recorded for the purpose of documenting that check.",
      privacyTestPurpose: "<strong>Mock test delivery and results:</strong> test identifiers, answers, scores, names, timestamps and related attempt information are used to deliver tests, record submissions, calculate results, display results and generate downloadable result images.",
      privacyHistoryPurpose: "<strong>Test history, integrity and access control:</strong> relevant account, submission and session information is used to provide available test history, maintain test records, detect or respond to test-session violations, and apply configured test-access or daily-quota restrictions.",
      privacyPremiumPurpose: "<strong>Premium and eBook administration:</strong> relevant account and request information is used to receive and review requests, verify manual payments when applicable, record approval or rejection, manage subscription or access validity and provide the requested service.",
      privacySupportPurpose: "<strong>Support and communication:</strong> contact details and information you provide are used to respond to questions, resolve test or account issues, handle requests and communicate about a service you have requested.",
      privacyAIpurpose: "<strong>Translation, explanations and hints:</strong> text submitted for translation, and relevant test-question and answer context needed to generate explanations or hints, may be processed by the translation or AI service configured through our backend.",
      privacySecurityPurpose: "<strong>Security and legal obligations:</strong> relevant information may be processed to protect the Website and its users, investigate suspected misuse or security incidents, enforce applicable terms, respond to lawful requests and comply with legal obligations.",
      privacyNoMarketing: "We do not use account names, email addresses or WhatsApp numbers for advertising or promotional marketing. Optional WhatsApp details are used for service-related communication, such as test issues, feedback or a request you initiated.",
      privacyLawfulBasis: "Personal data is processed where you provide consent for the specified purpose or where another ground permitted by applicable law allows the processing. We do not intend to collect personal data that is unnecessary for the relevant feature.",
      privacyS4Heading: "4. Who may receive or access your data",
      privacyAccessYou: "<strong>You:</strong> after submitting a test, you can view the result screen. The downloadable result image displays the name and score supplied for that attempt. Registered users may access account and test-history information through the features available in their account.",
      privacyAccessAdmin: "<strong>Authorised PrepareKora administrator:</strong> the current operator and administrator is Yadav Subba. Administrator access is used for test operations, account support, submission review and Premium/eBook administration. There are currently no independent teacher-publisher accounts with separate access to student personal data.",
      privacyAccessFirebase: "<strong>Firebase/Google:</strong> processes authentication information and relevant database records needed to provide Firebase Authentication and Realtime Database services.",
      privacyAccessCloudflare: "<strong>Cloudflare:</strong> processes requests and information needed to provide backend API and infrastructure services.",
      privacyAccessGitHub: "<strong>GitHub:</strong> provides static Website hosting through GitHub Pages and may process technical request information associated with hosting and delivery.",
      privacyAccessAI: "<strong>Configured AI and translation providers:</strong> may receive relevant question text, answer context or text submitted for translation when you use the corresponding explanation, hint or translation feature. Account identity and contact details are not intended to be included in these content-processing requests.",
      privacyAccessWhatsApp: "<strong>WhatsApp and payment providers:</strong> receive information that you choose to send directly through those services, such as messages, payment screenshots or transaction references. Their processing is governed by their own terms and privacy policies.",
      privacyResultSharing: "We do not make test submissions publicly searchable or intentionally expose them to other students through the Website. If you download or share a result image, the name and score displayed in that image may be seen by anyone with whom you share it.",
      privacyLegalDisclosure: "We may disclose personal data to a competent authority, court, regulator or other person when disclosure is required or authorised by applicable law, or when necessary to establish, exercise or defend a legal claim.",
      privacyS5Heading: "5. Data retention and deletion",
      privacyRetentionP1: "We retain personal data for as long as it is reasonably required for the specific purpose for which it was collected, to provide the requested service, to resolve a request or dispute, or to comply with an applicable legal obligation. Information should not be retained longer than necessary for the relevant purpose unless a longer period is required or permitted by law.",
      privacyRetentionP2: "There is currently no single automatic time-based deletion schedule covering every category of PrepareKora record. Test submissions may remain associated with the relevant test until the test and its associated records are deleted or a valid deletion request is processed. When an administrator deletes a test, the associated test data and submissions are deleted from the Firebase Database.",
      privacyRetentionP3: "Registered account information is retained while the account remains active or until a deletion request is completed, subject to information that must be retained for a lawful purpose. A registered user can delete an account through Student Dashboard → Settings → Danger Zone → Delete Account by entering the current password and confirming the action.",
      privacyRetentionP4: "When an account is deleted, the Firebase Authentication account and account-private information associated with it are deleted through the account-deletion process. Certain platform-wide test submission records may be retained in de-identified form after the account link is removed, where necessary to preserve test records or for another lawful purpose. We do not treat information as anonymous merely because an account has been deleted if the remaining information can still identify you.",
      privacyRetentionP5: "Records independently held by WhatsApp, banks, UPI/payment providers, hosting providers or other service providers are subject to their respective retention policies and legal obligations. Deleting your PrepareKora account does not automatically delete messages, payment records or copies that you or another person has already downloaded or shared outside PrepareKora.",
      privacyRetentionP6: "Where an applicable law requires a record to be retained, we may retain that information for the required period and restrict its use to the relevant lawful purpose.",
      privacyS6Heading: "6. Sharing, sale and disclosure",
      privacySharingP1: "We do not sell, rent or trade personal data. We do not share names, email addresses or WhatsApp numbers with unrelated parties for their advertising or marketing.",
      privacySharingP2: "Information may be made available to the service providers identified in Section 4 to the extent needed to host the Website, authenticate users, store records, operate backend services, provide requested translations or generate explanations and hints. Some providers may process information under their own service terms and privacy policies.",
      privacySharingP3: "We may also disclose information where required or authorised by law, in response to a lawful request, or where necessary to protect users, investigate suspected misuse, enforce applicable terms or establish, exercise or defend legal claims.",
      privacyS7Heading: "7. Browser storage and website technologies",
      privacyBrowserP1: "PrepareKora uses browser storage to support website functions. Depending on the features you use, this may include your language preference, cached translated content, limited cached account or profile information, authentication or session tokens, and test-session or interruption state.",
      privacyBrowserP2: "Browser storage is kept on the device and browser profile you use. A person who can access your unlocked browser profile may also be able to access information stored there. Sign out when using a shared device and avoid sharing your browser profile. Clearing browser storage may sign you out, remove cached information or reset your language preference.",
      privacyBrowserP3: "The earlier page-visit counter and analytics feature has been removed from the current Website and is not used as a current PrepareKora feature. We do not use Google Analytics, Google Tag Manager or advertising networks for website analytics or targeted advertising.",
      privacyS8Heading: "8. AI-generated explanations, hints and translation",
      privacyAIP1: "Some post-result explanations and in-test hints are generated through an AI service configured through our backend. To produce the requested response, the relevant question text, answer options and answer context, such as the correct answer and selected answer, may be sent to the configured AI provider.",
      privacyAIP2: "Your name, email address, WhatsApp number and date of birth are not intended to be included in these question-and-answer prompts. The current PrepareKora backend does not intentionally save the AI prompts or generated explanation responses in the Firebase Realtime Database. The external AI provider may process information under its own terms, retention practices and privacy policy, which PrepareKora does not independently control.",
      privacyAIP3: "When you request a translation, the text to be translated may be sent through our backend to the translation service configured for that feature. We use the text needed to provide the requested translation. The processing and retention practices of that external service are governed by its applicable terms and policies.",
      privacyS9Heading: "9. Your privacy rights and how to exercise them",
      privacyRightsIntro: "Subject to applicable law and its requirements, you may make a request concerning your personal data, including the following:",
      privacyRightAccess: "<strong>Access:</strong> request a summary of the personal data being processed about you and information about the processing activities.",
      privacyRightSharing: "<strong>Information about sharing:</strong> request the identities of other Data Fiduciaries and Data Processors with whom your personal data has been shared, together with a description of the data shared, subject to applicable legal exceptions.",
      privacyRightCorrection: "<strong>Correction and completion:</strong> request correction of inaccurate or misleading personal data and completion of incomplete information.",
      privacyRightUpdating: "<strong>Updating:</strong> request that outdated personal data be updated.",
      privacyRightErasure: "<strong>Erasure:</strong> request deletion of personal data where the purpose has been served or where erasure is otherwise available under applicable law. Information may be retained where necessary for a lawful purpose or legal obligation.",
      privacyRightWithdrawal: "<strong>Consent withdrawal:</strong> withdraw consent where processing is based on consent. Withdrawal does not make earlier lawful processing invalid, but we must stop the relevant consent-based processing within a reasonable time unless another lawful basis permits it. Some account or website features may no longer be available after withdrawal.",
      privacyRightGrievance: "<strong>Grievance redressal:</strong> raise a privacy-related complaint or grievance with us through the contact details in Section 13.",
      privacyRightNomination: "<strong>Nomination:</strong> nominate another individual to exercise your rights in the event of your death or incapacity, in the manner permitted by applicable law and rules.",
      privacyRequestHow: 'To make a request, email <a href="mailto:yadavwebdeveloper@gmail.com">yadavwebdeveloper@gmail.com</a> from the email address associated with your account, where possible. Use the subject line "Privacy Request" and explain the request. Include your registered email address, account identifier or other details needed to identify the relevant account or test submission. Guest users should provide their test name, test identifier or other available submission details. We may request reasonable information to verify your identity before acting on a request. Do not include your password, OTP, UPI PIN or other security credentials.',
      privacyProfileUpdates: "You can currently update your name and mobile/WhatsApp number through Student Dashboard → Settings. Email-address changes are not currently supported through the Dashboard. The date of birth used for the registration age check is not retained in the current profile and is not an editable profile field.",
      privacyConsentWithdrawal: 'To request withdrawal of consent, email us from your registered email address with the subject "Privacy Consent Withdrawal". Identify the consent you want to withdraw. We will review the request and take the steps required by applicable law. The current withdrawal request route is email; an in-account withdrawal control is not currently available.',
      privacyGrievancePeriod: "We will acknowledge and address privacy grievances within a reasonable period. The Digital Personal Data Protection Rules, 2025 prescribe a grievance-response period that must not exceed ninety days. We will follow the applicable statutory period when that requirement applies.",
      privacyBoardAppeal: 'If you are not satisfied after raising your grievance with us, you may approach the Data Protection Board of India through the process made available under applicable law. Information about the Board is available at <a href="https://dpbi.gov.in/" target="_blank" rel="noopener">dpbi.gov.in</a>. The general DPDP Act complaint and inquiry provisions are scheduled to commence on 13 May 2027; check the Board\'s official website for the process in force at the time of your complaint.',
      privacyS10Heading: "10. Children's privacy and age eligibility",
      privacyChildrenP1: "Registered account creation through the current process is restricted to individuals who declare that they are at least 18 years old. During registration, the date of birth entered by the user is checked by the backend to determine whether the user meets this requirement. The current process records an adult self-declaration and its version and acceptance time; it does not independently verify identity using government-issued identification or another independent age-verification source.",
      privacyChildrenP2: "The guest free-test flow currently asks for a name and may ask for an optional WhatsApp/mobile number, but it does not ask for a date of birth or independently verify age. Therefore, the Website cannot confirm the age of a guest user through that flow. The service is intended for adult users, and individuals under 18 should not create an account or submit personal data through the Website.",
      privacyChildrenP3: "The current guest flow does not provide a verifiable parent or guardian consent process for children. If we become aware that personal data relating to a child has been submitted, we will review the circumstances and take appropriate steps to stop or restrict processing and erase the information where required by applicable law, unless retention is legally required.",
      privacyChildrenP4: "A parent or lawful guardian who believes that a child has submitted personal data through PrepareKora may contact us using the email address in Section 13.",
      privacyS11Heading: "11. Data security and personal data breaches",
      privacySecurityP1: "We take steps intended to protect personal data against unauthorised access, disclosure, alteration, loss or misuse. The measures used in the current service include Firebase Authentication for account authentication, server-side authentication and authorisation controls for protected backend operations, an administrator allowlist for restricted administrative operations, and HTTPS for transmission between the Website and supported services.",
      privacySecurityP2: "We continue to review our technical and organisational safeguards, including access restrictions, database permissions, service-provider arrangements, security monitoring, backups and data-retention practices. We do not claim that every type of record is protected by every possible security measure, and no website, network or storage system can be guaranteed to be completely secure.",
      privacySecurityP3: "If we become aware of a personal data breach, we will take appropriate steps to investigate, contain and mitigate the incident, and provide notifications to affected individuals and relevant authorities in the form and within the time required by applicable law and rules.",
      privacySecurityP4: "You should keep your account password confidential, sign out when using a shared device, avoid sharing authentication codes and contact us if you suspect unauthorised access to your account.",
      privacyS12Heading: "12. Changes to this Privacy Policy",
      privacyChangesP1: "We may update this Privacy Policy when the Website, its features, data-processing activities, service providers or applicable legal requirements change. The latest effective date and last-updated date will be displayed near the beginning of this page. Where a change requires renewed notice or consent under applicable law, we will take the required steps before continuing the affected processing.",
      privacyChangesP2: "You should review this page periodically to understand how PrepareKora handles personal data.",
      privacyS13Heading: "13. Contact and grievance redressal",
      privacyContactIntro: "For privacy questions, access or correction requests, consent withdrawal, deletion requests, or privacy-related complaints, contact:",
      privacyContactEmail: '<strong>Email:</strong> <a href="mailto:yadavwebdeveloper@gmail.com">yadavwebdeveloper@gmail.com</a>',
      privacyContactGrievance: "<strong>Privacy and Grievance Contact:</strong> Yadav Subba",
      privacyContactOperator: "<strong>Operator:</strong> Yadav Web Technologies, an unregistered business/project name operated by Yadav Subba.",
      privacyContactInstructions: "When contacting us, use the email address associated with your account where possible and provide enough information to identify the relevant account, test or request. Do not send passwords, OTPs, UPI PINs or other security credentials.",
      privacyContactResponse: "We will review privacy-related communications and respond within the period required by applicable law. Where the DPDP grievance-response requirement applies, the response period will not exceed ninety days.",

      // TERMS OF SERVICE — ENGLISH
      tosPageTitle: "Terms of Service — PrepareKora", tosHeading: "Terms of Service", tosIntro: "Please read these Terms carefully before using PrepareKora.",
      tosRelatedPages: 'Related pages: <a href="disclaimer.html">Disclaimer</a> · <a href="privacy.html">Privacy Policy</a>', tosEffectiveLabel: "Effective date:", tosEffectiveDate: "30 November 2026", tosUpdatedLabel: "Last updated:", tosUpdatedDate: "30 November 2026",
      tosS1Heading: "1. Acceptance",
      tosS1P1: 'These Terms of Service govern your access to and use of PrepareKora ("the Website", "we", "us", or "our"). By using the Website, you agree to follow these Terms. If you do not agree, you must stop using the Website. During registered account creation, you must separately confirm your acceptance of the Terms when the acceptance option is presented. Acceptance of these Terms is separate from consent to the processing of personal data described in our <a href="privacy.html">Privacy Policy</a>. These Terms do not replace, restrict or waive any right or protection available to you under applicable law.',
      tosS2Heading: "2. Nature of the service",
      tosS2P1: "PrepareKora provides online mock tests and exam-preparation materials, together with optional services such as Premium access and eBooks. The availability and access conditions of individual tests are controlled by the platform administrators.",
      tosS2P2: "Published tests designated as free may be attempted without creating an account, subject to their availability and the applicable test settings. When test access restrictions are enabled, only tests designated as free can be attempted by guest users. Registered users may also attempt available free tests without using their daily quota. Non-Premium registered users may attempt restricted or non-free tests subject to the daily quota configured by the administrators. The quota resets at midnight Indian Standard Time (IST). Premium users may access eligible restricted tests without the applicable daily quota during their approved subscription validity.",
      tosS2P3: "The availability of tests, free-test designations, daily quotas, Premium plans, plan names, prices, benefits and validity periods may change. The applicable access conditions and plan details will be displayed through the Website or communicated before a request is made. Access to a test or Premium feature is subject to the settings and validity applicable at the time of use.",
      tosS2P4: "Premium and eBook requests are currently handled manually through WhatsApp and the relevant UPI/payment service. Generating a pre-filled WhatsApp message does not itself send a request, make a payment or activate a service. You must send the message yourself and follow the payment instructions provided. Access is granted only after the administrator verifies the payment and approves the relevant request. Activation may take time and is not guaranteed to be instantaneous.",
      tosS2P5: "Any displayed eBook sample or preview is provided for reference where available. Payment and access instructions for an eBook will be communicated through the applicable request process. Payments are generally non-refundable once made, except where a refund or other remedy is required by applicable law or expressly approved by us.",
      tosS2P6: "PrepareKora does not currently operate an integrated online payment gateway. Payment verification is performed manually using the information provided through the stated communication and payment methods.",
      tosS3Heading: "3. Eligibility",
      tosS3P1: "PrepareKora is intended for adults aged 18 years or older. You must be at least 18 years old to create an account or use the guest test service. You must not use the Website if you are under 18.",
      tosS3P2: "During registered account creation, you are required to enter your date of birth and separately declare that you are 18 years or older. The system checks the date of birth you enter and blocks account creation if the calculated age is below 18, even when the declaration checkbox is selected. The date of birth is used for this eligibility check and, under the current registration process, is not saved in the new PrepareKora student profile or adult-declaration record. The system records the resulting adult self-declaration and its version and acceptance time. This is a self-declaration process and is not independent identity verification.",
      tosS3P3: "Guest users are also required to be at least 18 years old. However, the current guest test flow does not collect a date of birth or independently verify the user's age. By using the guest test service, you represent that you meet the 18+ eligibility requirement.",
      tosS3P4: "You must provide accurate and truthful information when creating an account or submitting details. Registered users may currently update their name and mobile/WhatsApp number through Student Dashboard → Settings. Email-address changes and date-of-birth editing are not currently supported through the Dashboard.",
      tosS4Heading: "4. User responsibilities",
      tosS4Item1: "Guest users must provide a name before starting an available test. The name is supplied by the user and is not independently verified. The result is displayed using the name entered. Providing a WhatsApp/mobile number is optional where the field is presented.",
      tosS4Item2: "Where account sign-in is required, you must use your own registered account. You must keep your password and authentication credentials confidential and must not share your account with another person.",
      tosS4Item3: "You must provide accurate information and must not impersonate another person or use another person's personal information or account without authority.",
      tosS4Item4: "You must not cheat, manipulate test results, interfere with test submissions, bypass daily quotas, or attempt to defeat access restrictions or security controls.",
      tosS4Item5: "You must not disrupt, damage, overload or attempt unauthorised access to the Website, its APIs, databases, accounts or administrative systems.",
      tosS4Item6: "You must not use the Website for an unlawful purpose or in a manner that infringes the rights of another person.",
      tosS4Item7: "You must not upload, send or transmit malicious code, harmful files or content intended to disrupt the Website or its users.",
      tosS5Heading: "5. Test interruption and integrity policy",
      tosS5P1: "To help maintain the integrity of mock tests, PrepareKora may apply test-session controls when a participant switches browser tabs, minimises the browser or leaves the test screen. Depending on the configured test settings, such interruptions may be recorded and may result in warnings, termination of an attempt or a temporary restriction on retaking a test.",
      tosS5P2: "The number of permitted interruptions and any applicable waiting period may be configured by the administrators and may change. The applicable warning or restriction will be applied by the test system. You must not attempt to bypass or interfere with these controls.",
      tosS5P3: "These controls are intended to support fair test participation. They do not guarantee that cheating or all forms of misconduct will be detected.",
      tosS6Heading: "6. Test content and administration",
      tosS6P1: "Mock tests, questions, answer options and related test materials available on PrepareKora are created, selected, uploaded and managed by the platform's authorised administrators. PrepareKora currently does not operate an independent teacher-publisher system with separate publisher access to student data.",
      tosS6P2: "Test materials are provided for practice and educational preparation. Although we aim to provide useful and accurate content, questions, answer keys, explanations and other materials may contain errors, ambiguity or outdated information. You should verify important information using reliable sources, particularly before relying on it for a competitive examination or other important decision.",
      tosS6P3: "A mock-test score is an indication of performance in that particular test. It does not guarantee success, selection, qualification, employment or any particular result in an actual examination.",
      tosS6P4: "Administrators may publish, update, unpublish or delete tests. Availability of a particular test or its content is not guaranteed permanently.",
      tosS7Heading: "7. Intellectual property",
      tosS7P1: "The Website's design, software, code, layout, graphics and branding are developed or used by PrepareKora and Yadav Web Technologies, subject to the rights of their respective owners and any applicable licences. Test questions and related materials are managed by the authorised platform administrators, subject to any third-party rights or licences that may apply.",
      tosS7P2: "You may use the Website and its test materials for your own lawful, personal and educational preparation. You must not copy, modify, extract, redistribute, commercially exploit, publicly republish or create unauthorised derivative works from protected Website or test content without permission from the relevant rights holder, except where permitted by applicable law.",
      tosS7P3: "Nothing in this section transfers ownership of your personal data or removes any right you may have under applicable law.",
      tosS8Heading: "8. AI-generated features and translation",
      tosS8P1: "Some post-result explanations and in-test hints may be generated using an AI service configured through the Website's backend. The relevant question text, answer options and necessary answer context may be processed by that external service to generate a response. Text submitted for translation may also be sent to the translation service configured through the backend.",
      tosS8P2: 'PrepareKora does not intend to include your name, email address, WhatsApp number or date of birth in question-and-answer prompts sent for AI explanations or hints. As currently configured, AI prompts and generated explanation responses are not stored in the PrepareKora Firebase Realtime Database. External AI and translation providers may apply their own processing, retention and privacy practices, which are governed by their respective terms and policies. Further details are provided in the <a href="privacy.html">Privacy Policy</a>.',
      tosS8P3: "AI-generated explanations, hints and translations are provided as learning aids. They may contain mistakes, omissions or misleading information and should not be treated as official examination guidance, professional advice or a guaranteed answer key. You are responsible for verifying important information before relying on it.",
      tosS9Heading: "9. Availability and no warranty",
      tosS9P1: 'The Website and its features are provided on an "as is" and "as available" basis, subject to applicable law. We aim to maintain reliable access but do not guarantee uninterrupted, error-free or continuous availability. Access may be affected by maintenance, technical problems, network failures, service-provider outages, security incidents or other circumstances beyond our reasonable control.',
      tosS9P2: "We do not guarantee that every test, question, option, answer, score, hint, AI-generated explanation or translation will be accurate, complete, current or suitable for a particular examination or purpose.",
      tosS9P3: "Nothing in these Terms excludes any statutory guarantee, consumer right, remedy or legal protection that cannot lawfully be excluded or limited.",
      tosS10Heading: "10. Limitation of liability",
      tosS10P1: "To the maximum extent permitted by applicable law, PrepareKora and its operator will not be liable for indirect, incidental or consequential losses arising from the use of the Website, including losses resulting from reliance on practice-test content, AI-generated hints or explanations, translations, test scores, network interruptions or examination outcomes.",
      tosS10P2: "This limitation does not exclude or restrict liability where such exclusion or restriction is prohibited by law. It does not limit your statutory consumer rights, privacy rights, remedies or any other protection that cannot lawfully be excluded.",
      tosS11Heading: "11. Account security, suspension and termination",
      tosS11P1: "You are responsible for keeping your account credentials confidential and for taking reasonable steps to prevent unauthorised access to your account. Notify us if you suspect that someone has accessed or used your account without your permission.",
      tosS11P2: "We may restrict, suspend or terminate access where we reasonably believe that a user has violated these Terms, attempted unauthorised access, misused the Website, interfered with test integrity or Website security, or where action is required by law. Where reasonably practicable, we may provide information about the restriction or action taken. Any action will remain subject to applicable legal requirements and available remedies.",
      tosS11P3: 'Registered users may voluntarily delete their account through Student Dashboard → Settings → Danger Zone → Delete Account by entering their current password and confirming the action. Account deletion removes the Firebase Authentication account and account-associated personal information through the applicable deletion process. Certain test submission records may be retained in de-identified form or for a lawful retention purpose, as explained in the <a href="privacy.html">Privacy Policy</a>.',
      tosS11P4: "Account deletion does not automatically cancel, reverse or refund a payment already made, remove information independently held by WhatsApp or payment providers, or delete copies that have already been downloaded or shared outside PrepareKora. Any applicable privacy rights and statutory remedies remain unaffected.",
      tosS12Heading: "12. Changes to these Terms",
      tosS12P1: "We may revise these Terms when the Website, its features, services or applicable legal requirements change. The revised version will be published on this page with an updated effective date and last-updated date.",
      tosS12P2: "Where applicable law requires fresh notice or affirmative acceptance of a material change, we will take the required steps before relying on the revised Terms for the affected service. Your statutory rights are not reduced by a change to these Terms.",
      tosS12P3: "You should review this page periodically to stay informed about the conditions governing use of PrepareKora.",
      tosS13Heading: "13. Governing law and jurisdiction",
      tosS13P1: "These Terms are governed by the laws of India. Subject to applicable law, courts having jurisdiction in Assam, India, may hear disputes relating to the Website.",
      tosS13P2: "Nothing in this clause restricts your right to approach a consumer commission, regulatory authority, court or other forum that has jurisdiction under applicable law. It also does not limit any privacy complaint, grievance or remedy available under applicable data-protection law.",
      tosS14Heading: "14. Contact",
      tosS14P1: "For questions about these Terms, Premium or eBook requests, account access or Website-related concerns, contact:",
      tosContactEmail: '<strong>Email:</strong> <a href="mailto:yadavwebdeveloper@gmail.com">yadavwebdeveloper@gmail.com</a>',
      tosContactOperator: "<strong>Operator:</strong> Yadav Subba",
      tosContactProject: "<strong>Project / business name:</strong> PrepareKora · Yadav Web Technologies (currently an unregistered startup/business name).",
      tosS14P2: 'For privacy-related requests, consent withdrawal or complaints, please refer to the <a href="privacy.html">Privacy Policy</a> for the applicable contact procedure.',

      // DISCLAIMER PAGE — ENGLISH
      disclaimerPageTitle: "Disclaimer — PrepareKora", disclaimerHeading: "Disclaimer", disclaimerIntro: "Important information about exam practice, educational content, and use of PrepareKora.",
      disclaimerRelatedPages: 'Related pages: <a href="terms.html">Terms of Service</a> · <a href="privacy.html">Privacy Policy</a>', disclaimerEffectiveLabel: "Effective date:", disclaimerEffectiveDate: "30 November 2026", disclaimerUpdatedLabel: "Last updated:", disclaimerUpdatedDate: "30 November 2026",
      disclaimerS1Heading: "1. Educational purpose only",
      disclaimerS1P1: "PrepareKora provides mock tests, practice questions, study materials, translations and related learning features to support exam preparation. All materials are intended for general educational and practice purposes only. They are not a substitute for official examination notifications, prescribed syllabuses, textbooks, professional instruction, or guidance issued by the relevant recruiting or examination authority. Use of the Website does not create any guarantee of academic, examination or employment success.",
      disclaimerS2Heading: "2. No government affiliation or endorsement",
      disclaimerS2P1: "PrepareKora is an independent exam-preparation platform operated by Yadav Subba under the PrepareKora project name. It is not owned, operated, authorised, sponsored, affiliated with or endorsed by the Government of India, the Government of Assam, or any recruiting board, examination authority, police department, staff selection body, railway authority or other government organisation. Names of examinations, departments and authorities are used only to identify the examinations for which practice materials may be relevant. Any official names, marks, logos or trademarks belong to their respective owners. Their appearance or mention does not imply an official association with PrepareKora.",
      disclaimerS3Heading: "3. Official notifications and examination information",
      disclaimerS3P1: "Examination dates, eligibility conditions, vacancies, application procedures, syllabuses, selection stages, examination patterns and recruitment details may change without notice. We make reasonable efforts to provide useful practice information, but we do not guarantee that all information is complete, current or free from error. Always verify important information directly from the official website, notification or communication issued by the relevant examination or recruiting authority before making an application, payment or other important decision.",
      disclaimerS4Heading: "4. Questions, answers and study materials",
      disclaimerS4P1: "Tests, questions, answer options, answer keys and study materials available on PrepareKora are prepared, selected and managed by the platform's authorised administrators. We make efforts to review and improve the materials, but questions, options, answers, explanations, translations or references may contain mistakes, ambiguity, omissions or outdated information. Content may be corrected, updated, unpublished or removed when necessary.",
      disclaimerS4P2: "A practice question or answer should not be treated as the sole or final source of information for an important examination decision. Users should cross-check important facts and answers with official notifications, prescribed study materials and other reliable sources.",
      disclaimerS5Heading: "5. AI-generated hints, explanations and translations",
      disclaimerS5P1: "Some in-test hints and post-test explanations may be generated with the assistance of an AI service configured through the Website's backend. AI-generated content may be incomplete, misleading, inconsistent or incorrect and may not reflect an official answer key or the position of an examination authority.",
      disclaimerS5P2: "Some text may also be processed through a configured translation service to provide content in another language. Translations may not fully preserve the original meaning, technical terminology or examination-specific context.",
      disclaimerS5P3: "AI-generated explanations, hints and translations are provided only as additional learning aids. They should not be treated as official examination guidance, professional advice or guaranteed correct answers. Independently verify important information before relying on it.",
      disclaimerS5P4: 'Further information about the processing of content by AI and translation services is provided in the <a href="privacy.html">Privacy Policy</a>.',
      disclaimerS6Heading: "6. Mock-test scores and examination outcomes",
      disclaimerS6P1: "A score or result displayed after a mock test reflects your performance in that particular practice attempt under the conditions of that test. It is not an official examination result, verified merit position, prediction of your future score or guarantee of qualification, selection, employment, admission or any other outcome.",
      disclaimerS6P2: "Actual examination outcomes depend on the official examination process, assessment criteria, eligibility requirements, competition, preparation and other factors outside our control. A high or low mock-test score should not be treated as a reliable prediction of your final examination performance.",
      disclaimerS7Heading: "7. Premium access and digital materials",
      disclaimerS7P1: "Premium access, eBooks and other paid digital services are subject to the applicable plan description, price, validity period and access conditions communicated at the time of the request. These details may change for future requests.",
      disclaimerS7P2: "Premium and eBook requests are currently handled through a manual WhatsApp-based process and the relevant payment service. Opening or generating a pre-filled WhatsApp message does not itself send a request, complete a payment or activate access. You must send the message and follow the stated payment instructions.",
      disclaimerS7P3: "Access is granted only after the administrator checks the relevant request and verifies the payment. Manual verification and activation may take time and are not guaranteed to be immediate. Users should review the plan details, validity and payment instructions before making a payment.",
      disclaimerS7P4: "Payments are generally non-refundable once made, except where a refund or other remedy is required by applicable law or expressly approved by us. Nothing in this section removes any statutory consumer right or remedy that may apply.",
      disclaimerS8Heading: "8. External websites and third-party services",
      disclaimerS8P1: "PrepareKora uses or may link to third-party services for Website hosting, authentication, database storage, backend operations, communication, payment verification, AI-assisted features and translation. These may include GitHub, Firebase/Google, Cloudflare, WhatsApp, UPI/payment providers and configured AI or translation providers.",
      disclaimerS8P2: "External websites and services are operated by their respective providers and may have their own terms, privacy policies, availability conditions and data-handling practices. We do not control their independent systems or policies. A link, service integration or reference does not necessarily mean that PrepareKora endorses every product, statement or service offered by that provider.",
      disclaimerS8P3: 'Users should review the relevant provider\'s terms and privacy information before using an external service or submitting information to it. Details about third-party processing of personal data through PrepareKora are explained in the <a href="privacy.html">Privacy Policy</a>.',
      disclaimerS9Heading: "9. Website availability and technical interruptions",
      disclaimerS9P1: "We make reasonable efforts to keep PrepareKora available, but uninterrupted or error-free operation cannot be guaranteed. Access may be affected by maintenance, software updates, network connectivity, device or browser compatibility, hosting or service-provider failures, security incidents or other circumstances beyond our reasonable control.",
      disclaimerS9P2: "Technical interruptions may affect test loading, saving, submission, result generation or other Website features. Users should allow sufficient time to complete a test and should not assume that an interrupted attempt will always be recoverable. If a technical problem affects your account or test, contact us with the relevant details so that we can review the issue.",
      disclaimerS9P3: "Nothing in this section removes any remedy or legal responsibility that applies under applicable law.",
      disclaimerS10Heading: "10. Limitation and applicable rights",
      disclaimerS10P1: "Information and learning materials on PrepareKora are provided for educational and practice purposes. Users are responsible for verifying official examination information and independently assessing whether practice material is suitable for their preparation. To the extent permitted by applicable law, we are not responsible for decisions made solely on the basis of unverified practice content, AI-generated material, translations, mock-test scores or information that should have been checked with an official source.",
      disclaimerS10P2: "Nothing in this Disclaimer or the Website's other terms is intended to exclude or restrict liability, consumer rights, privacy rights, statutory remedies or any other legal protection that cannot lawfully be excluded or restricted. In the event of any conflict with a mandatory legal requirement, the applicable law will prevail.",
      disclaimerS11Heading: "11. Contact", disclaimerS11Intro: "For questions, content concerns or clarification about this Disclaimer:",
      disclaimerContactGrievance: "<strong>Grievance Contact:</strong> Yadav Subba", disclaimerContactRole: "<strong>Role:</strong> Privacy and Website Grievance Contact", disclaimerContactEmail: '<strong>Email:</strong> <a href="mailto:yadavwebdeveloper@gmail.com">yadavwebdeveloper@gmail.com</a>',
      disclaimerContactPlatform: "<strong>Platform:</strong> PrepareKora · Yadav Web Technologies (currently an unregistered business/project name operated by Yadav Subba).",
      disclaimerS11Privacy: 'For requests relating to personal data, consent withdrawal, account deletion or privacy complaints, please also refer to the <a href="privacy.html">Privacy Policy</a>.',

      // REFUND POLICY — ENGLISH
      refundPageTitle: "Refund Policy — PrepareKora", refundHeading: "Refund Policy", refundIntro: "Important information about payments for Premium access and eBooks.",
      refundRelatedPages: 'Related pages: <a href="terms.html">Terms of Service</a> · <a href="privacy.html">Privacy Policy</a> · <a href="disclaimer.html">Disclaimer</a>', refundEffectiveLabel: "Effective date:", refundEffectiveDate: "30 November 2026",
      refundS1Heading: "1. Scope of this policy", refundS1P1: "This Refund Policy applies to paid Premium access plans and eBook purchases offered through PrepareKora. Free mock tests do not require payment and are not covered by this policy. Plan names, prices, benefits, and validity periods may change and will be communicated before a purchase is completed.",
      refundS2Heading: "2. How payments and requests work", refundS2P1: "Premium requests and eBook purchases are handled manually through WhatsApp. PrepareKora does not currently use an integrated online payment gateway for these purchases. When you choose a Premium plan, the Website may prepare a WhatsApp message containing request details such as your name and email. You must send that message yourself and follow the payment instructions communicated by the operator. eBook requests and payment instructions are also handled through WhatsApp.",
      refundS2P2: "A pre-filled message is not sent automatically, does not itself complete a purchase, and is not proof of payment. Before paying, check the plan or eBook, price, benefits, validity, and other purchase details communicated to you. Do not send passwords, OTPs, UPI PINs, or banking security credentials.",
      refundS3Heading: "3. Premium payment verification and activation", refundS3P1: "Premium access is not activated automatically when a WhatsApp message is generated or when you initiate a payment. The operator must manually verify the payment and approve the request. Activation may take time and may not be instant. The applicable Premium benefits and validity are those confirmed for the plan approved. Do not assume that Premium access has started until you receive confirmation and the access is visible in your account.",
      refundS4Heading: "4. Premium payments — refund conditions", refundS4P1: "A Premium payment is not routinely refundable merely because you change your mind, decide not to use the service, use only part of the validity period, do not use the available test access, or change your preparation plans. Please review the plan details, price, benefits, and validity confirmed to you before making payment.",
      refundS4P2: "This policy does not exclude refunds, corrections, reversals, or other remedies required under applicable law. Refund or payment complaints will be reviewed in accordance with applicable consumer-protection requirements.",
      refundS5Heading: "5. eBook purchases — refund conditions", refundS5P1: "An eBook purchase is not routinely refundable merely because you change your mind, no longer want the eBook, or decide not to use it. Check the eBook title, price, description, and any sample made available before completing payment. Any available sample is optional.",
      refundS5P2: "This policy does not restrict remedies required under applicable law, including where a genuine issue concerns non-delivery, material mismatch with the description, defective digital content, or deficiency in the service.",
      refundS6Heading: "6. Incorrect, duplicate, or unverified payments", refundS6P1: "If you believe that you paid the wrong amount, made a duplicate payment, or that a payment has not been correctly identified, contact us by email or WhatsApp. Include the purchase type, the plan or eBook involved, the date and amount of payment, and the available transaction reference or proof. Do not include passwords, OTPs, UPI PINs, or other security credentials.",
      refundS6P2: "We will review the information and check the payment against the available records. Access will be granted only after payment is verified. Any correction, reversal, or refund will be handled where required by applicable law or after the request has been reviewed and accepted.",
      refundS7Heading: "7. Activation, access, or delivery concerns", refundS7P1: "If your payment has been made but Premium access is not activated, or you encounter an issue with an eBook purchase, contact us with your purchase details and payment reference. We will review the request and, where appropriate, take corrective action or provide another remedy in accordance with applicable law. Manual verification can cause a delay, but it does not remove any rights or remedies available to you under applicable law.",
      refundS8Heading: "8. Consumer rights", refundS8P1: "Nothing in this Refund Policy excludes, restricts, or waives any consumer right or remedy that cannot lawfully be excluded, restricted, or waived. Where a refund or other remedy is accepted or required under applicable law, it will be processed within the applicable legal timeframe and through an appropriate method. This policy must be read together with the Terms of Service and applicable laws of India.",
      refundS9Heading: "9. Contact and grievance officer", refundS9Intro: "For payment, Premium activation, eBook, or refund-related concerns, contact the operator:",
      refundContactOperator: "<strong>Operator:</strong> Yadav Subba", refundContactGrievance: "<strong>Privacy and Grievance Contact:</strong> Yadav Subba", refundContactEmail: '<strong>Email:</strong> <a href="mailto:yadavwebdeveloper@gmail.com">yadavwebdeveloper@gmail.com</a>', refundContactWhatsApp: '<strong>WhatsApp / Mobile:</strong> <a href="https://wa.me/917896579939" target="_blank" rel="noopener">+91 7896579939</a>',
      refundS9OperatorNote: "PrepareKora is an independently operated online project maintained by Yadav Subba. Yadav Web Technologies is an unregistered project name used by the operator and is not a separate incorporated company or legal entity.", refundS9ComplaintNote: "Consumer complaints will be acknowledged and addressed within the timelines prescribed by applicable law. Please provide enough information for us to identify the relevant request or payment. Do not send sensitive security credentials.",

      // CONTACT PAGE — ENGLISH
      contactPageTitle: "Contact — PrepareKora", contactHeading: "Contact Us", contactIntro: "Send your question, support request, feedback, privacy request, or complaint.",
      contactFormEyebrow: "Contact form", contactFormTitle: "How can we help?", contactFormIntro: "Choose the relevant category and describe your request. Your email app will open with a prepared message addressed to our contact email. Review the message and press Send to submit it. This form does not send information directly in the background.",
      contactNameLabel: "Your name", contactNamePlaceholder: "Enter your name", contactEmailLabel: "Your email", contactEmailPlaceholder: "Enter your email address", contactTopicLabel: "What is your message about?", contactTopicDefault: "Select a category",
      contactTopicGeneral: "General enquiry", contactTopicTechnical: "Technical support or account access", contactTopicTest: "Test, question, or answer report", contactTopicPremium: "Premium plan or eBook payment/access", contactTopicPrivacy: "Privacy or personal data request", contactTopicGrievance: "Grievance or consumer complaint", contactTopicBusiness: "Business or collaboration", contactTopicHintDefault: "Select the option that best matches your request.",
      contactHintGeneral: "For general questions about PrepareKora.", contactHintTechnical: "Mention the page, device/browser, and what happened. Do not include your password or OTP.", contactHintTest: "Include the test title and question number. Explain what you believe is incorrect.", contactHintPremium: "Include the selected plan or eBook and any payment/request reference. Do not send card or banking passwords.", contactHintPrivacy: "Describe the data or account-related request. Include only details needed to identify your account.", contactHintGrievance: "Clearly describe the issue, relevant date, and any reference number so it can be reviewed.", contactHintBusiness: "Briefly describe your proposal and the best way to reply.",
      contactReferenceLabel: "Test title or reference", contactOptional: "(optional)", contactReferencePlaceholder: "Add a test title, transaction reference, or other relevant detail", contactMessageLabel: "Your message", contactMessagePlaceholder: "Describe your request in detail...", contactContinueButton: "Continue to email", contactFormNote: "This form prepares an email for you to review and send. Do not include passwords, OTPs, UPI PINs, card details, or banking security credentials.",
      contactWhatsAppEyebrow: "WhatsApp", contactWhatsAppTitle: "Quick questions", contactWhatsAppText: "For brief questions about PrepareKora, you can contact the operator through WhatsApp at +91 7896579939. For privacy requests, personal-data matters, detailed reports, or formal grievances, please use the contact form or email. Avoid sending passwords, OTPs, UPI PINs, or banking security credentials.", contactOpenWhatsApp: "Open WhatsApp",
      contactCommunityEyebrow: "Community", contactCommunityTitle: "Join other aspirants", contactCommunityText: "Join the PrepareKora student community for test announcements, discussions, and peer support. Community groups are separate from private support channels. Other group participants may be able to see your WhatsApp profile information and phone number. Do not share personal account details, private documents, payment information, or sensitive data in the group.", contactJoinCommunity: "Join community",
      contactOperatorEyebrow: "Operator and grievance contact", contactOperatorTitle: "PrepareKora", contactOperatorLabel: "Operator:", contactGrievanceLabel: "Privacy and Grievance Contact:", contactContactEmailLabel: "Email:", contactContactWhatsAppLabel: "WhatsApp / Mobile:", contactOperatorNote: "PrepareKora is an independently operated online project maintained by Yadav Subba. Yadav Web Technologies is an unregistered project name used by the operator; it is not a separate incorporated company or legal entity. This is an online project, and no public walk-in office is currently provided.", contactPrivacyRequestsNote: "For privacy requests and grievances, please use the contact form or email. We will review and handle requests within the time limits required by applicable law.",
      contactMailSubjectPrefix: "PrepareKora Contact: ", contactMailGreeting: "Hello,", contactMailNameLabel: "Name:", contactMailReplyLabel: "Reply email:", contactMailCategoryLabel: "Category:", contactMailReferenceLabel: "Reference:", contactMailNotProvided: "Not provided", contactMailMessageLabel: "Message:", contactMailFooter: "Sent using the PrepareKora contact form.",

      // PREMIUM PLANS PAGE — ENGLISH
      premiumPlansPageTitle: "Premium Plans — PrepareKora", premiumPlansHeading: "Premium Plans", premiumPlansIntro: "Choose a plan that fits your preparation schedule. Starter and Standard plans provide two mock tests per day, while the Pro plan unlocks unlimited mock test access for 31 Days.",
      premiumPlansStarterName: "Starter Plan", premiumPlansStarterDuration: "Weekly Access · 7 Days", premiumPlansOneTimePayment: "One-time payment", premiumPlansStarterDescription: "A short-term plan for focused exam preparation. Practise daily with access to two mock tests every day for seven days.",
      premiumPlansStandardName: "Standard Plan", premiumPlansStandardDuration: "Extended Access · 21 Days", premiumPlansStandardDescription: "Get more time to prepare with the same daily mock test allowance. Practise consistently for three weeks.",
      premiumPlansProName: "Pro Plan", premiumPlansProDuration: "Unlimited Access · 31 Days", premiumPlansRecommended: "Recommended", premiumPlansProDescription: "Enjoy 31 Days of unlimited mock test access. Practise as many times as you want without any daily test limit.",
      premiumPlansFeatureHeading: "What's included", premiumPlansFeatureAvailableTests: "Access to available mock tests", premiumPlansFeatureUnlimitedDaily: "Unlimited mock tests every day", premiumPlansFeature7Days: "7 days of access", premiumPlansFeature21Days: "21 days of access", premiumPlansFeatureUnlimitedAttempts: "Unlimited test attempts", premiumPlansValidityLabel: "Plan validity", premiumPlansStarterValidity: "7 Days", premiumPlansStandardValidity: "21 Days", premiumPlansProValidity: "31 Days", premiumPlansClickHere: "Click here",
      premiumPlansBenefitsHeading: "Choose Your Preparation Access", premiumPlansBenefitDailyTitle: "Daily Mock Test Access", premiumPlansBenefitDailyText: "Starter and Standard plans include Unlimited mock tests every day.", premiumPlansBenefitUnlimitedTitle: "Unlimited Access with Pro", premiumPlansBenefitUnlimitedText: "Pro plan provides unlimited mock test access for 31 Days.", premiumPlansBenefitFlexibleTitle: "Flexible Preparation", premiumPlansBenefitFlexibleText: "Choose a plan duration that suits your exam preparation schedule.",
      premiumPlansPaymentHeading: "Simple and transparent pricing:", premiumPlansPaymentChoice: "Choose your preferred plan and make a single payment.", premiumPlansPaymentStarterStandard: "Starter and Standard plans provide Unlimited mock tests every day.", premiumPlansPaymentPro: "The Pro plan provides unlimited mock test access for 31 Days.",
      
      // HOMEPAGE ABOUT SECTION + FOOTER — ENGLISH
      homeAboutLabel: "ABOUT THE PLATFORM",
      homeAboutHeading: "About PrepareKora.in",
      homeAboutLead: "A simple place to practise, learn and prepare with confidence.",
      homeAboutP1: "PrepareKora is an online mock-test platform designed to support students preparing for competitive examinations such as ADRE, Assam Police, SSC and Railway exams. Students can explore available mock tests, practise questions and review their performance after submitting a test.",
      homeAboutP2: "The platform supports Assamese and English, helping students practise in a language they are comfortable with. Our aim is to make exam preparation straightforward and accessible.",
      homeAboutBottomLine: "Focused practice. Clear experience. Better preparation.",
      homeFooterTagline: "A focused space for exam preparation.",
      homeFooterNavAria: "Footer navigation",

      // DASHBOARD — ENGLISH
      dashSignInRequired: "Sign in required",
      dashSignInRequiredSub: "Please sign in to view your dashboard.",
      dashFreeAccount: "Free Account",
      dashNoActivePlan: "No active plan",
      dashUnlockEveryPremium: "Unlock every test series with Premium.",
      dashGetPremium: "Get Premium",
      dashTestsTaken: "Tests Taken",
      dashAverageScore: "Average Score",
      dashBestScore: "Best Score",
      dashTabPerformance: "Performance",
      dashTabPurchases: "Purchases",
      dashScoreTrend: "Score Trend",
      dashStrengthsWeaknesses: "Strengths & Weaknesses",
      dashRecentTests: "Recent Tests",
      dashRecommendedPractice: "Recommended Practice",
      dashPremiumStatus: "Your Premium Status",
      dashChoosePlanSub: "Unlock every mock test. One payment, unlimited attempts during your plan.",
      dashLoadingPlans: "Loading plans…",
      dashConfirmPay: "Confirm & Pay",
      dashWhatsAppLabel: "WhatsApp",
      dashPaymentHint: "Payment is handled via WhatsApp. Send UPI transfer to the number shown in WhatsApp, then share the UTR / screenshot. Admin will verify and activate your plan within a few hours.",
      dashNoPurchases: "No purchases yet — ebooks, courses and payments will show up here.",
      dashEbooksLabel: "Ebooks",
      dashBrowseCatalogHint: "Browse our ebook catalog to add purchases here.",
      dashBrowseEbooks: "Browse Ebooks",
      dashAccountDetails: "Account Details",
      dashWhatsAppOptional: "WhatsApp (optional)",
      dashDob: "Date of Birth",
      dashPinCode: "PIN Code",
      dashSaveChanges: "Save changes",
      dashSecurity: "Security",
      dashChangePassHint: "Changing your password sends a reset link to your email.",
      dashChangePassword: "Change password",
      dashDangerZone: "Danger Zone",
      dashDeleteAccountWarning: "Deleting your account removes your quiz history, performance stats, subscription access and affiliate data. It is scheduled with a 7-day grace period — log back in within 7 days to cancel.",
      dashDeleteMyAccount: "Delete my account",
      dashChangePassTitle: "Change Password",
      dashChangePassSub: "Enter your current password, then choose a new one.",
      dashCurrentPassword: "Current password",
      dashNewPassword: "New password",
      dashConfirmNewPassword: "Confirm new password",
      dashUpdatePassword: "Update password",
      dashDeleteAccountTitle: "Delete account?",
      dashDeleteAccountSub: "This removes your account, profile, quiz history, and login activity. Cannot be undone.",
      dashDeleteAccountHint: "Enter your current password to confirm.",
      dashDeletePermanently: "Delete permanently",
            // DASHBOARD DYNAMIC — ENGLISH
      dashTrendSubLine: "{tests} · {questions}",
      dashTestsUnit: "{n} test(s)",
      dashSubjectCount: "{n} test(s)",
      dashRecentMeta: "{c}/{t} correct",
      dashAllTestsAttempted: "You've attempted all available tests. Great work!",
      dashTakeTestHint: "Take a test to see your strengths and weaknesses here.",
      dashNoTestsYet: "No tests taken yet. Start with a free test on the homepage.",
      dashGooglePasswordBtn: "Signed in with Google",
      dashGooglePasswordTitle: "You sign in with Google — no password to change.",
      dashGoogleDeleteHint: "You'll be asked to re-confirm with Google before deletion.",
      dashDeleteCannotUndo: "This cannot be undone.",
      dashPasswordChanged: "Password changed successfully",
      dashAccountDeleted: "Account deleted. Goodbye.",
      dashPasswordUnavailable: "Password change is unavailable for this account.",
      errCurrentPasswordIncorrect: "Current password is incorrect",
      errWeakPassword: "New password is too weak (min 6 characters)",
      errReauthRequired: "Please sign in again and retry",
      errTooManyRequests: "Too many attempts. Try again later.",
      errAccountNotFound: "Account not found",
      errCancelled: "Cancelled",
      errGeneric: "Something went wrong",
      errEnterCurrentPassword: "Enter your current password",
      errPasswordMinLength: "New password must be at least 6 characters",
      errPasswordsMismatch: "New passwords do not match",
      errNewPasswordSameAsCurrent: "New password must be different from current",
      errNotSignedIn: "Not signed in",
      errFailedToSave: "Failed to save",
      errInvalidWhatsappFull: "Enter a valid WhatsApp number (10-15 digits)",
      premStatusApproved: "Approved",
      premStatusRejected: "Rejected",
      premStatusPending: "Pending",
      premLoadFailed: "Could not load premium data. Refresh and retry.",
      premNoPlans: "No plans available right now.",
      premNoRequests: "No requests yet.",
      premPlanDaysLine: "{days} days · Unlimited mock tests",
      premRequestSubmitted: "Submitted {date}",
      premRejectionReason: "Reason: {reason}",
      premBannerActive: "Premium active",
      premBannerExpired: "Premium expired",
      premBannerNoPlan: "No active plan",
      premDaysLeft: "{n} day(s) left",
      premExpiresOn: "Expires on {date}",
      premLastPlanExpired: "Your last plan expired on {date}.",
      premChoosePlanToRenew: "Choose a plan below to renew.",
      premFreePlanHint: "You are on the free plan. Choose a plan below to unlock every mock test.",
      premBannerEndedOn: "Your plan ended on {date}. Renew to regain access.",
      premChoosePlanFirst: "Choose a plan first.",
      premEnterNameMin: "Enter your name (min 2 chars).",
      premEnterValidWhatsapp: "Enter a valid WhatsApp number (10-15 digits).",
      premPleaseSignIn: "Please sign in again.",
      premSubmitFailed: "Could not submit request.",
      premActiveBadge: "ACTIVE",
      premYouArePremium: "YOU ARE PREMIUM.",
      dashSignInRequired: "Sign in required",
      dashSignInRequiredSub: "Please sign in to view your dashboard.",
      dashSignInBtn: "Sign in",
      dashQuestionPlural: "questions",
      premRequestSuccess: "Request submitted. Complete payment on WhatsApp."
    },

    // ASS Start
    as: {
      navAbout: "আমাৰ বিষয়ে", navFindUs: "আমাক বিচাৰক",
      mockTestsHeading: "মক টেষ্ট", mockTestsSub: "মক টেষ্ট চাওক আৰু পৰীক্ষাৰ বাবে প্ৰস্তুতি চলাওক।",
      today: "আজি", yesterday: "যোৱাকালি", earlier: "পূৰ্বে", noMockTests: "কোনো মক টেষ্ট উপলব্ধ নাই।",
      searchPlaceholder: "পৰীক্ষা বা শিক্ষক বিচাৰক...", searchHint: "মক টেষ্ট বা শিক্ষক বিচাৰক।", noMatches: "কোনো মিল থকা মক টেষ্ট পোৱা নগ'ল।",
      start: "আৰম্ভ", questionsUnit: "প্ৰশ্ন", minutesUnit: "মিনিট", byLine: "{name}ৰ দ্বাৰা", loading: "লোড হৈ আছে…", loadFailed: "লোড কৰিব পৰা নগ'ল। পুনৰ লোড কৰক।",
      mockTestEyebrow: "মক টেষ্ট", questions: "প্ৰশ্ন", minutes: "মিনিট", marks: "নম্বৰ", rule1: "প্ৰতিটো প্ৰশ্নৰ বাবে ১ নম্বৰ।", rule2: "ঋণাত্মক নম্বৰ কটা নহয়।", rule3: "সময় শেষ হ'লে পৰীক্ষা স্বয়ংক্ৰিয়ভাৱে জমা হ'ব।", startTest: "পৰীক্ষা আৰম্ভ কৰক",
      almostThere: "প্ৰায় সম্পূৰ্ণ", enterDetails: "আপোনাৰ তথ্য দিয়ক", testLabel: "পৰীক্ষা", yourName: "আপোনাৰ নাম", yourWhatsApp: "হোৱাটছএপ নম্বৰ (ঐচ্ছিক)", whatsAppHint: "প্ৰয়োজন হ'লে প্ৰকাশকে ব্যৱহাৰ কৰিব পাৰে।", requiredField: "এই ক্ষেত্ৰখন পূৰণ কৰাটো আৱশ্যক।", nameTooShort: "নাম কমেও ২ আখৰৰ হ'ব লাগিব।", nameTooLong: "নাম অতি দীঘল।", invalidWhatsApp: "বৈধ হোৱাটছএপ নম্বৰ দিয়ক।",
      beginTest: "পৰীক্ষা আৰম্ভ কৰক", back: "পিছলৈ", questionOf: "প্ৰশ্ন {n} / {total}", markForReview: "পৰ্যালোচনাৰ বাবে চিহ্নিত কৰক", unmarkReview: "চিহ্ন আঁতৰাওক", clearResponse: "উত্তৰ মচক", previous: "পূৰ্বৱৰ্তী", next: "পৰৱৰ্তী",
      submitTest: "পৰীক্ষা জমা দিয়ক", paletteBtn: "প্ৰশ্ন", paletteTitle: "প্ৰশ্নসমূহ", legendAnswered: "উত্তৰ দিয়া", legendNotAnswered: "উত্তৰ নিদিয়া", legendMarked: "চিহ্নিত", legendCurrent: "বৰ্তমান",
      statusAnswered: "উত্তৰ দিয়া হৈছে", statusNotAnswered: "উত্তৰ দিয়া নাই", statusMarked: "পৰ্যালোচনাৰ বাবে চিহ্নিত", statusNotVisited: "পৰিদৰ্শন কৰা নাই", confirmTitle: "পৰীক্ষা জমা দিবনে?", confirmAnswered: "উত্তৰ দিয়া", confirmUnanswered: "উত্তৰ নিদিয়া", confirmMarked: "চিহ্নিত",
      cancel: "বাতিল", confirmYes: "জমা দিয়ক", timeUp: "সময় শেষ। আপোনাৰ পৰীক্ষা জমা কৰা হৈছে।", oneMinuteLeft: "এক মিনিট বাকী আছে।", resultEyebrow: "ফলাফল", correct: "শুদ্ধ", wrong: "ভুল", unattempted: "উত্তৰ নিদিয়া", timeTaken: "লগা সময়",
      download: "ফলাফল ডাউনলোড কৰক", retake: "পুনৰ চেষ্টা", home: "মুখ্য পৃষ্ঠা", optionsLegend: "উত্তৰৰ বিকল্পসমূহ", scoreOf: "{a} / {b} শুদ্ধ", testNotFound: "পৰীক্ষা পোৱা নগ'ল", testNotFoundSub: "আপুনি বিচৰা পৰীক্ষাটো নাই বা আঁতৰোৱা হৈছে।", backToHome: "মুখ্য পৃষ্ঠালৈ ঘূৰি যাওক", closeSearch: "সন্ধান বন্ধ কৰক",
      resultPngTitle: "মক টেষ্টৰ ফলাফল", resultPngDate: "তাৰিখ", resultPngName: "নাম", adminLogin: "প্ৰশাসক লগইন", adminLoginSub: "আপোনাৰ পৰীক্ষা পৰিচালনা কৰিবলৈ ছাইন ইন কৰক।", username: "ব্যৱহাৰকাৰী নাম", password: "পাছৱৰ্ড", signIn: "ছাইন ইন", signOut: "ছাইন আউট", invalidLogin: "অবৈধ ব্যৱহাৰকাৰী নাম বা পাছৱৰ্ড।",
      dashboard: "ডেশব'ৰ্ড", myTests: "মোৰ পৰীক্ষা", newTest: "নতুন পৰীক্ষা", settings: "ছেটিংছ", displayName: "প্ৰদৰ্শন নাম", save: "চেছ কৰক", saved: "চেছ হ'ল", delete: "মচক", edit: "সম্পাদনা", copyUrl: "URL কপি কৰক", urlCopied: "লিংক কপি হ'ল",
      publish: "প্ৰকাশ", unpublish: "অপ্ৰকাশ", draft: "খচৰা", published: "প্ৰকাশিত", noTests: "এতিয়ালৈকে কোনো পৰীক্ষা নাই। প্ৰথম পৰীক্ষা সৃষ্টি কৰক।", confirmDelete: "এই পৰীক্ষাটো স্থায়ীভাৱে মচিবনে?", confirmPublish: "এই পৰীক্ষাটো প্ৰকাশ কৰিবনে? ছাত্ৰ-ছাত্ৰীয়ে ইয়াক দেখিব।", confirmUnpublish: "এই পৰীক্ষাটো অপ্ৰকাশ কৰিবনে? ই গোপন হ'ব।",
      testTitle: "পৰীক্ষাৰ শিৰোনাম", durationMinutes: "সময় (মিনিট)", addQuestion: "প্ৰশ্ন যোগ কৰক", removeQuestion: "আঁতৰাওক", questionText: "প্ৰশ্ন", optionText: "বিকল্প", correctAnswer: "শুদ্ধ উত্তৰ", saveDraft: "খচৰা চেছ কৰক", publishNow: "এতিয়া প্ৰকাশ কৰক", backToDashboard: "ডেশব'ৰ্ডলৈ ঘূৰি যাওক", backToTests: "পৰীক্ষাসমূহলৈ ঘূৰি যাওক", deleteQuestion: "প্ৰশ্ন মচক",
      testCreated: "পৰীক্ষা সৃষ্টি হ'ল", testUpdated: "পৰীক্ষা আপডেট হ'ল", testDeleted: "পৰীক্ষা মচা হ'ল", testPublished: "পৰীক্ষা প্ৰকাশ হ'ল", testUnpublished: "পৰীক্ষা অপ্ৰকাশ হ'ল", fillAllFields: "সকলো প্ৰয়োজনীয় ক্ষেত্ৰ পূৰণ কৰক।", atLeastOneQuestion: "কমেও এটা প্ৰশ্ন যোগ কৰক।", needAnswer: "প্ৰতিটো প্ৰশ্নৰ বাবে শুদ্ধ উত্তৰ চিহ্নিত কৰক।", nameUpdated: "প্ৰদৰ্শন নাম আপডেট হ'ল", saving: "চেছ হৈ আছে…", required: "আৱশ্যক",
      interruptTitle: "পৰীক্ষা বাধাগ্ৰস্ত", interruptBody: "আপুনি পৰীক্ষাৰ পৃষ্ঠা এৰি গৈছে। অনুগ্ৰহ কৰি পৰীক্ষাৰ পৃষ্ঠাত থাকক।", resumeTest: "পৰীক্ষা পুনৰ আৰম্ভ কৰক", terminatedTitle: "পৰীক্ষা বন্ধ কৰা হ'ল", terminatedBody: "আপুনি পৰীক্ষাৰ পৃষ্ঠা এৰি যোৱাৰ অনুমোদিত সীমা অতিক্ৰম কৰিছে। এই ছেছনত আপুনি এই পৰীক্ষা পুনৰ আৰম্ভ কৰিব নোৱাৰিব।", interruptWarn: "সতৰ্কবাণী {n} / {total}",
      adminInterruption: "পৰীক্ষা বাধাৰ সতৰ্কবাণী", adminInterruptionEnable: "বাধাৰ সতৰ্কবাণী সক্ৰিয় কৰক", adminInterruptionEnableHint: "সক্ৰিয় থাকিলে, পৰীক্ষাৰ সময়ত টেব সলনি কৰিলে বাধা হিচাপে গণনা কৰা হ'ব।", adminInterruptionDuration: "বন্ধৰ সময় (মিনিট)", adminInterruptionDurationHint: "৫ বাৰ বাধাৰ পিছত, ছাত্ৰ-ছাত্ৰীক ইমান মিনিটলৈ পুনৰ পৰীক্ষা দিবলৈ অনুমতি নাথাকিব।",
      termsTitle: "চৰ্তাৱলী আৰু গোপনীয়তা", termsSubtitle: "PrepareKora.in ব্যৱহাৰ কৰাৰ আগতে এই চৰ্তাৱলী সাৱধানে পঢ়ক।", termsEffectiveLabel: "কাৰ্যকৰী তাৰিখ:", termsUpdatedLabel: "শেষ আপডেট:", termsWebsiteLabel: "ৱেবছাইট:", termsContactLabel: "যোগাযোগ:",
      termsSection1Title: "১. সেৱাৰ চৰ্তাৱলী", terms11Title: "১.১ গ্ৰহণ", terms11Body: 'PrepareKora.in ("ৱেবছাইট", "আমি") ব্যৱহাৰ কৰি বা প্ৰৱেশ কৰি, আপুনি এই সেৱাৰ চৰ্তাৱলী মানি ল\'বলৈ সন্মত। যদি আপুনি সন্মত নহয়, অনুগ্ৰহ কৰি ৱেবছাইটটো ব্যৱহাৰ নকৰিব।',
      terms12Title: "১.২ সেৱাৰ প্ৰকৃতি", terms12Body: 'PrepareKora.in-য়ে পৰীক্ষাৰ প্ৰস্তুতিৰ বাবে বিনামূলীয়া, অপেছাদাৰী মক টেষ্ট প্ৰদান কৰে। সকলো পৰীক্ষা স্বতন্ত্ৰ শিক্ষকে ("প্ৰকাশক") সৃষ্টি আৰু প্ৰকাশ কৰে। ৱেবছাইটে এই পৰীক্ষাসমূহ হোষ্ট কৰাৰ বাবে এটা প্লেটফৰ্ম হিচাপে কাম কৰে।',
      terms13Title: "১.৩ যোগ্যতা", terms13Body: "ৱেবছাইটটো প্ৰতিযোগিতামূলক পৰীক্ষাৰ বাবে প্ৰস্তুতি চলোৱা সকলো বয়সৰ ছাত্ৰ-ছাত্ৰীৰ বাবে। যদি আপুনি ১৮ বছৰৰ তলৰ, অনুগ্ৰহ কৰি পিতৃ-মাতৃ বা অভিভাৱকৰ সন্মতিসহ ৱেবছাইটটো ব্যৱহাৰ কৰক।",
      terms14Title: "১.৪ ব্যৱহাৰকাৰীৰ দায়িত্ব", terms14Body: '<ul><li>কোনো পৰীক্ষা আৰম্ভ কৰাৰ আগতে আপুনি এটা বৈধ নাম প্ৰদান কৰিব লাগিব।</li><li>আপুনি প্ৰদান কৰা নামটো আপোনাৰ ফলাফলত দেখুওৱা হ\'ব।</li><li>সক্ৰিয়ভাৱে পৰীক্ষা দিয়াৰ সময়ত আপুনি আনৰ সৈতে আপোনাৰ পৰীক্ষাৰ লিংক শ্বেয়াৰ নকৰিব।</li><li>আপুনি প্ৰতাৰণা, হেৰফেৰ বা পৰীক্ষা পদ্ধতিত হস্তক্ষেপ কৰাৰ চেষ্টা নকৰিব, য\'ত টেব সলনি কৰা বা পৰীক্ষাৰ পৃষ্ঠা এৰি যোৱা অন্তৰ্ভুক্ত (১.৫ চাওক)।</li><li>আপুনি কোনো অবৈধ উদ্দেশ্যৰ বাবে ৱেবছাইটটো ব্যৱহাৰ নকৰিব।</li></ul>',
      terms15Title: "১.৫ পৰীক্ষা বাধাৰ নীতি", terms15Body: "ন্যায্যতা বজাই ৰাখিবলৈ, ৱেবছাইটে আপুনি পৰীক্ষাৰ পৃষ্ঠা এৰি যায়নে নাই পৰ্যবেক্ষণ কৰে (টেব সলনি কৰি, ব্ৰাউজাৰ মিনিমাইজ কৰি বা এপ এৰি গৈ)। প্ৰতিটো উলংঘন ৰেকৰ্ড কৰা হয়। এটা নিৰ্ধাৰিত সংখ্যক উলংঘনৰ পিছত (ডিফল্ট: ৫), আপোনাৰ পৰীক্ষা বন্ধ কৰা হ'ব আৰু এটা চুটি সময়ৰ বাবে (ডিফল্ট: ৫ মিনিট) পুনৰ পৰীক্ষা দিয়াত বাধা দিয়া হ'ব। এই আচৰণ ইচ্ছাকৃত আৰু ৱেবছাইটটো ব্যৱহাৰ কৰাৰ আপোনাৰ চুক্তিৰ এটা অংশ।",
      terms16Title: "১.৬ প্ৰকাশক", terms16Body: "প্ৰকাশকসকল স্বতন্ত্ৰ শিক্ষক যিয়ে পৰীক্ষাৰ সমল সৃষ্টি কৰে। ৱেবছাইটে কোনো পৰীক্ষা, প্ৰশ্ন বা উত্তৰৰ শুদ্ধতা পৰীক্ষা নকৰে। প্ৰকাশকে সৃষ্টি কৰা সমলত থকা ত্ৰুটিৰ বাবে আমি দায়ী নহয়।",
      terms17Title: "১.৭ বৌদ্ধিক সম্পত্তি", terms17Body: "পৰীক্ষাৰ সমলৰ মালিক সংশ্লিষ্ট প্ৰকাশক। ৱেবছাইটৰ ডিজাইন, ক'ড আৰু ব্ৰেণ্ডিং PrepareKora.in আৰু Yadav Web Technologies-ৰ সম্পত্তি। লিখিত অনুমতি নোহোৱাকৈ আপুনি কোনো সমল কপি, পুনৰ বিতৰণ বা পুনৰ প্ৰকাশ কৰিব নোৱাৰে।",
      terms18Title: "১.৮ কোনো ৱাৰেণ্টি নাই", terms18Body: 'ৱেবছাইটটো "যেনেকৈ আছে" আৰু "যেনেকৈ উপলব্ধ" হিচাপে প্ৰদান কৰা হয়, কোনো ধৰণৰ স্পষ্ট বা অন্তৰ্নিহিত ৱাৰেণ্টি নোহোৱাকৈ। আমি নিশ্চয়তা নিদিওঁ যে ৱেবছাইটটো ত্ৰুটিমুক্ত, নিৰবচ্ছিন্ন বা সুৰক্ষিত হ\'ব।',
      terms19Title: "১.৯ দায়বদ্ধতাৰ সীমা", terms19Body: "আইনৰ দ্বাৰা অনুমোদিত সৰ্বাধিক পৰিসৰলৈকে, PrepareKora.in, ইয়াৰ প্ৰতিষ্ঠাপক, প্ৰশাসক আৰু প্ৰকাশকসকল ৱেবছাইটটো আপোনাৰ ব্যৱহাৰৰ পৰা উদ্ভৱ হোৱা কোনো পৰোক্ষ, আকস্মিক বা পৰিণামজনিত ক্ষতিৰ বাবে দায়বদ্ধ নহ'ব; ইয়াৰ ভিতৰত তথ্য হেৰুওৱা, পৰীক্ষাৰ ফলাফল বা শৈক্ষিক ফলাফল অন্তৰ্ভুক্ত, কিন্তু ইয়াৰ মাজতে সীমাবদ্ধ নহয়।",
      terms110Title: "১.১০ প্ৰৱেশ বন্ধ কৰা", terms110Body: "এই চৰ্তাৱলী উলংঘন বা আন কোনো কাৰণৰ বাবে, যিকোনো সময়ত, জাননী নোহোৱাকৈ আপোনাৰ ৱেবছাইটত প্ৰৱেশ স্থগিত বা বন্ধ কৰাৰ অধিকাৰ আমি সংৰক্ষিত কৰোঁ।", terms111Title: "১.১১ চৰ্তাৱলীত পৰিৱৰ্তন", terms111Body: "আমি সময়ে সময়ে এই চৰ্তাৱলী আপডেট কৰিব পাৰোঁ। পৰিৱৰ্তনৰ পিছত ৱেবছাইটৰ অবিৰত ব্যৱহাৰে আপডেট কৰা চৰ্তাৱলী গ্ৰহণ কৰা বুজায়।", terms112Title: "১.১২ প্ৰযোজ্য আইন", terms112Body: "এই চৰ্তাৱলী ভাৰতৰ আইনৰ দ্বাৰা পৰিচালিত। যিকোনো বিবাদ অসম, ভাৰতৰ আদালতৰ এক্তিয়াৰাধীন হ'ব।",
      termsSection2Title: "২. গোপনীয়তা নীতি", terms21Title: "২.১ আমি সংগ্ৰহ কৰা তথ্য", terms21Body: '<p>আপুনি মক টেষ্ট দিয়াৰ সময়ত আমি সংগ্ৰহ কৰোঁ:</p><ul><li><strong>আপোনাৰ নাম</strong> — আৱশ্যক, আপোনাৰ ফলাফল কাৰ্ডত আপোনাক চিনাক্ত কৰিবলৈ ব্যৱহাৰ কৰা হয়।</li><li><strong>আপোনাৰ হোৱাটছএপ নম্বৰ</strong> — ঐচ্ছিক, প্ৰকাশকে আপোনাৰ সৈতে যোগাযোগ কৰাৰ প্ৰয়োজন হ\'লেহে ব্যৱহাৰ কৰা হয়।</li><li><strong>পৰীক্ষাৰ উত্তৰ আৰু স্ক\'ৰ</strong> — আপোনাৰ ফলাফল গণনা আৰু প্ৰদৰ্শন কৰিবলৈ ব্যৱহাৰ কৰা হয়।</li><li><strong>লগা সময়</strong> আৰু জমা দিয়াৰ টাইমষ্টেম্প।</li><li><strong>পৰীক্ষাৰ শিৰোনাম</strong> যিটো আপুনি চেষ্টা কৰিছে।</li></ul><p>আমি আপোনাৰ ইমেইল, ঠিকনা, পেমেণ্টৰ তথ্য বা ওপৰত তালিকাভুক্ত তথ্যৰ বাহিৰে আন কোনো ব্যক্তিগত তথ্য <strong>সংগ্ৰহ নকৰোঁ</strong>।</p>',
      terms22Title: "২.২ কিয় সংগ্ৰহ কৰোঁ", terms22Body: "<ul><li>আপোনাৰ পৰীক্ষাৰ ফলাফল গণনা আৰু প্ৰদৰ্শন কৰিবলৈ।</li><li>আপোনাৰ ফলাফল কাৰ্ড সৃষ্টি কৰিবলৈ (য'ত আপোনাৰ নাম অন্তৰ্ভুক্ত)।</li><li>সেই পৰীক্ষাৰ প্ৰকাশকক ছাত্ৰ-ছাত্ৰীৰ প্ৰদৰ্শন চাবলৈ অনুমতি দিবলৈ।</li><li>সমষ্টিগত তথ্যৰ ভিত্তিত প্ৰকাশকসকলক তেওঁলোকৰ পৰীক্ষা উন্নত কৰাত সহায় কৰিবলৈ।</li></ul>",
      terms23Title: "২.৩ কোনে আপোনাৰ তথ্য দেখিব পাৰে", terms23Body: '<ul><li><strong>আপুনি</strong> — জমা দিয়াৰ লগে লগে ফলাফল স্ক্ৰীণৰ জৰিয়তে।</li><li><strong>সেই পৰীক্ষাৰ প্ৰকাশক</strong> — এটা প্ৰশাসক ডেশ্বব’ৰ্ডৰ জৰিয়তে তেওঁলোকে আপোনাৰ নাম, হোৱাটছএপ (যদি প্ৰদান কৰা হয়), স্ক\'ৰ আৰু জমা দিয়াৰ সময় চাব পাৰে।</li><li><strong>PrepareKora.in-ৰ প্ৰশাসকসকল</strong> — কাৰ্যকৰী সহায়ৰ বাবে।</li></ul><p>আপোনাৰ তথ্য আন ছাত্ৰ-ছাত্ৰীৰ ওচৰত <strong>দৃশ্যমান নহয়</strong>, ৰাজহুৱাভাৱে সন্ধানযোগ্য নহয় আৰু কোনো তৃতীয় পক্ষৰ সৈতে শ্বেয়াৰ কৰা নহয়।</p>',
      terms24Title: "২.৪ তথ্য কেনেকৈ সংৰক্ষিত হয়", terms24Body: "তথ্য Firebase Realtime Database (Google Cloud)-ত সংৰক্ষিত হয়। সকলো তথ্য এনক্ৰিপ্ট কৰা HTTPS সংযোগৰ জৰিয়তে প্ৰেৰণ কৰা হয়। কেৱল প্ৰমাণিত প্ৰশাসকসকলেহে মূল তথ্যত প্ৰৱেশ কৰিব পাৰে।",
      terms25Title: "২.৫ তথ্য ৰখা", terms25Body: "সংশ্লিষ্ট পৰীক্ষাটো যেতিয়ালৈকে থাকে, তেতিয়ালৈকে জমাসমূহ ৰখা হয়। প্ৰতিটো পৰীক্ষাত শেহতীয়া ৫০০টা জমা সংৰক্ষণ কৰা হয়; পুৰণি জমাসমূহ স্বয়ংক্ৰিয়ভাৱে মচি পেলোৱা হয়।",
      terms26Title: "২.৬ বিক্ৰী বা শ্বেয়াৰ কৰা নহয়", terms26Body: "আমি বিপণন, বিজ্ঞাপন বা কোনো বাণিজ্যিক উদ্দেশ্যৰ বাবে তৃতীয় পক্ষৰ সৈতে আপোনাৰ ব্যক্তিগত তথ্য <strong>কেতিয়াও বিক্ৰী, ভাড়া, বিনিময় বা শ্বেয়াৰ নকৰোঁ</strong>।",
      terms27Title: "২.৭ কুকিজ আৰু লোকেল ষ্ট'ৰেজ", terms27Body: "আপোনাৰ ভাষাৰ পছন্দ মনত ৰাখিবলৈ আৰু পৰীক্ষাৰ প্ৰশ্ন কেশ্ব কৰিবলৈ আমি ব্ৰাউজাৰৰ localStorage ব্যৱহাৰ কৰোঁ। আমি ট্ৰেকিং কুকিজ, বিজ্ঞাপন নেটৱৰ্ক বা তৃতীয় পক্ষৰ বিশ্লেষণ <strong>ব্যৱহাৰ নকৰোঁ</strong>।",
      terms28Title: "২.৮ আপোনাৰ অধিকাৰ", terms28Body: '<p>আপোনাৰ অধিকাৰ আছে:</p><ul><li>আপোনাৰ সংৰক্ষিত তথ্যৰ এটা কপি বিচৰাৰ।</li><li>আপোনাৰ জমাসমূহ মচি পেলাবলৈ অনুৰোধ কৰাৰ।</li><li>যিকোনো সময়তে সন্মতি প্ৰত্যাহাৰ কৰাৰ।</li></ul><p>এই অধিকাৰসমূহ প্ৰয়োগ কৰিবলৈ, আপোনাৰ নাম আৰু আপুনি চেষ্টা কৰা পৰীক্ষাৰ বিৱৰণসহ <a href="mailto:contact@preparekora.in">contact@preparekora.in</a>-ত আমাৰ সৈতে যোগাযোগ কৰক। আমি ৭ কৰ্মদিনৰ ভিতৰত উত্তৰ দিম।</p>',
      terms29Title: "২.৯ শিশুৰ গোপনীয়তা", terms29Body: "১৮ বছৰৰ তলৰ ছাত্ৰ-ছাত্ৰীয়ে পিতৃ-মাতৃ বা অভিভাৱকৰ সন্মতিসহ ৱেবছাইটটো ব্যৱহাৰ কৰা উচিত। কোনো পিতৃ-মাতৃয়ে যদি বিশ্বাস কৰে যে তেওঁলোকৰ সন্তানে সন্মতি নোহোৱাকৈ ব্যক্তিগত তথ্য জমা দিছে, তেন্তে তথ্য মচি পেলোৱাৰ বাবে তেওঁলোকে আমাৰ সৈতে যোগাযোগ কৰিব পাৰে।",
      terms210Title: "২.১০ তথ্য সুৰক্ষা", terms210Body: "আমি আপোনাৰ তথ্য সুৰক্ষিত কৰিবলৈ যুক্তিসংগত ব্যৱস্থা গ্ৰহণ কৰোঁ, য'ত চাৰ্ভাৰ-ছাইড প্ৰমাণীকৰণ, এনক্ৰিপ্ট কৰা সংৰক্ষণ আৰু সীমিত প্ৰৱেশাধিকাৰ অন্তৰ্ভুক্ত। অৱশ্যে, কোনো ব্যৱস্থাই ১০০% সুৰক্ষাৰ নিশ্চয়তা দিব নোৱাৰে আৰু আমি সম্পূৰ্ণ সুৰক্ষাৰ নিশ্চয়তা দিব নোৱাৰোঁ।",
      terms211Title: "২.১১ গোপনীয়তা নীতিত পৰিৱৰ্তন", terms211Body: 'আমি এই নীতি আপডেট কৰিব পাৰোঁ। গুৰুত্বপূৰ্ণ পৰিৱৰ্তন এই পৃষ্ঠাৰ ওপৰত থকা "শেষ আপডেট" তাৰিখ সলনি কৰি জনোৱা হ\'ব।',
      terms212Title: "২.১২ অভিযোগৰ বাবে যোগাযোগ", terms212Body: '<p>গোপনীয়তা-সম্পৰ্কীয় অভিযোগ বা তথ্য মচি পেলোৱাৰ অনুৰোধৰ বাবে:</p><p><strong>ইমেইল:</strong> <a href="mailto:contact@preparekora.in">contact@preparekora.in</a><br><strong>প্ৰস্তুতকৰ্তা:</strong> PrepareKora.in · Yadav Web Technologies</p>',
      termsFooterConfirm: "PrepareKora.in ব্যৱহাৰ কৰি, আপুনি নিশ্চিত কৰে যে আপুনি এই সেৱাৰ চৰ্তাৱলী আৰু গোপনীয়তা নীতি পঢ়িছে আৰু বুজিছে।",
      // ABOUT PAGE — ASSAMESE
      aboutPageTitle: "PrepareKora.in-ৰ বিষয়ে — PrepareKora.in",
      aboutPageHeading: "PrepareKora.in-ৰ বিষয়ে",
      aboutPageSubtitle: "ছাত্ৰ-ছাত্ৰীসকলৰ বাবে অনুশীলন অধিক সহজলভ্য কৰিবলৈ নিৰ্মাণ কৰা এটা স্বতন্ত্ৰ পৰীক্ষা-প্ৰস্তুতি মঞ্চ।",
      aboutWhatWeDo: "আমি কি কৰোঁ",
      aboutAccessibleHeading: "সহজলভ্য পৰীক্ষাৰ অনুশীলন",
      aboutAccessibleBody: "PrepareKora-ই প্ৰতিযোগিতামূলক পৰীক্ষাৰ প্ৰস্তুতি চলোৱা ছাত্ৰ-ছাত্ৰীৰ বাবে অনলাইন মক টেষ্ট আৰু অনুশীলনৰ সমল প্ৰদান কৰে। ইয়াত অসমভিত্তিক পৰীক্ষা আৰু অন্যান্য নিযুক্তি পৰীক্ষাৰ ওপৰত বিশেষ গুৰুত্ব দিয়া হয়।",
      aboutFreeTestsBody: "ছাত্ৰ-ছাত্ৰীসকলে উপলব্ধ বিনামূলীয়া মক টেষ্টসমূহ চাব পাৰে আৰু নিজৰ সুবিধামতে অনুশীলন কৰিব পাৰে। প্ৰযোজ্য প্লেনৰ বিৱৰণ আৰু চৰ্ত অনুসৰি পেইড Premium প্ৰৱেশাধিকাৰ আৰু eBook-ও আগবঢ়োৱা হ'ব পাৰে।",
      aboutHowItWorks: "ই কেনেকৈ কাম কৰে",
      aboutMockResultsHeading: "মক টেষ্ট আৰু ফলাফল",
      aboutMockPublisherBody: "টেষ্ট আৰু প্ৰশ্নসমূহ মঞ্চৰ অনুমোদিত প্ৰশাসকে প্ৰস্তুত, নিৰ্বাচন আৰু পৰিচালনা কৰে। টেষ্ট জমা দিয়াৰ পিছত ছাত্ৰ-ছাত্ৰীসকলে নিজৰ ফলাফল চাব পাৰে আৰু উপলব্ধ পৰ্যালোচনাৰ সুবিধা ব্যৱহাৰ কৰিব পাৰে।",
      aboutStudentTestBody: "ছাত্ৰ-ছাত্ৰীসকলে অনুশীলন, উত্তৰ পৰ্যালোচনা আৰু নিজৰ প্ৰদৰ্শন বুজিবলৈ উপলব্ধ টেষ্টৰ সুবিধাসমূহ ব্যৱহাৰ কৰিব পাৰে। প্ৰৱেশাধিকাৰ টেষ্টৰ ছেটিংছ, একাউণ্টৰ অৱস্থা আৰু প্ৰযোজ্য কোটা বা Premium-ৰ বৈধতাৰ ওপৰত নিৰ্ভৰ কৰিব পাৰে।",
      aboutAssameseFirst: "অসমীয়া আৰু ইংৰাজী",
      aboutBilingualHeading: "দ্বিভাষিক শিক্ষণ অভিজ্ঞতা",
      aboutBilingualBody: "PrepareKora-ই ইংৰাজী আৰু অসমীয়া ইণ্টাৰফেচ সমৰ্থন কৰে। মূল ইণ্টাৰফেচৰ লিখনী দুয়োটা ভাষাতে আগতীয়াকৈ প্ৰস্তুত কৰা হয়, যাতে ব্যৱহাৰকাৰীয়ে স্বয়ংক্ৰিয় অন-ডিমাণ্ড অনুবাদৰ ওপৰত নিৰ্ভৰ নকৰাকৈ ভাষা সলনি কৰিব পাৰে।",
      aboutUnderTheHood: "মঞ্চৰ ভিতৰৰ ব্যৱস্থা",
      aboutMobileFirstHeading: "দৈনন্দিন ডিভাইচৰ বাবে নিৰ্মিত",
      aboutMobileFirstBody: "এই মঞ্চটো ডেস্কটপ আৰু মোবাইল ব্ৰাউজাৰত কাম কৰিব পৰাকৈ ডিজাইন কৰা হৈছে, যাতে টেষ্টত প্ৰৱেশ আৰু প্ৰস্তুতি সহজ হয়।",
      aboutLimitations: "গুৰুত্বপূৰ্ণ সীমাবদ্ধতা",
      aboutPracticeNotPredictionHeading: "অনুশীলন, পূৰ্বানুমান নহয়",
      aboutPracticeNotPredictionBody: "মক টেষ্ট আৰু ইয়াৰ নম্বৰ শিক্ষণৰ সহায়ক। এইবোৰ চৰকাৰী পৰীক্ষাৰ ফলাফল নহয় আৰু বাছনি, উত্তীৰ্ণতা, কৰ্মসংস্থাপন বা কোনো নিৰ্দিষ্ট পৰীক্ষাৰ ফলাফলৰ নিশ্চয়তা নিদিয়ে। চৰকাৰী পৰীক্ষাৰ তথ্য সদায় সংশ্লিষ্ট কৰ্তৃপক্ষৰ পৰা পৰীক্ষা কৰিব।",
      aboutOperator: "পৰিচালকৰ বিষয়ে",
      aboutIndependentHeading: "স্বতন্ত্ৰভাৱে পৰিচালিত প্ৰকল্প",
      aboutIndependentBody: "PrepareKora হৈছে Yadav Subba-ই স্বতন্ত্ৰভাৱে পৰিচালনা কৰা এটা অনলাইন প্ৰকল্প।",
      aboutYwtStatusBody: "Yadav Web Technologies হৈছে পৰিচালকে ব্যৱহাৰ কৰা এটা অনিবন্ধিত ব্যৱসায়/প্ৰকল্পৰ নাম। ই পৃথকভাৱে অন্তৰ্ভুক্ত কোনো কোম্পানী বা আইনী সত্তা নহয়।",
      aboutGetInTouch: "যোগাযোগ কৰক",
      aboutContactHeading: "যোগাযোগ আৰু সহায়",
      aboutContactBody: "প্ৰশ্ন, সহায়ৰ অনুৰোধ, বিষয়বস্তু সম্পৰ্কীয় প্ৰতিবেদন, গোপনীয়তা সম্পৰ্কীয় অনুৰোধ বা অভিযোগৰ বাবে Contact পৃষ্ঠা অথবা তলৰ ইমেইল ঠিকনা ব্যৱহাৰ কৰক।",
      aboutOperatorLabel: "পৰিচালক:", aboutEmailLabel: "ইমেইল:", aboutWhatsAppLabel: "WhatsApp:", aboutEmailUsBtn: "আমালৈ ইমেইল কৰক",
      aboutNavPrivacy: "গোপনীয়তা", aboutNavTerms: "চৰ্তাৱলী", aboutNavDisclaimer: "অস্বীকৃতি", aboutNavPremium: "Premium প্লেন", aboutNavRefund: "ধন ঘূৰাই দিয়াৰ নীতি", aboutNavAdmin: "প্ৰশাসক",
      aboutDesktopNavAria: "ডেস্কটপ নেভিগেচন", aboutMobileNavAria: "মোবাইল নেভিগেচন", aboutFooterNavAria: "ফুটাৰ নেভিগেচন", aboutLanguageAria: "ভাষা", aboutBrandHomeAria: "PrepareKora-ৰ মুখ্য পৃষ্ঠা", aboutSearchAria: "মক টেষ্ট বিচাৰক", aboutMenuToggleAria: "নেভিগেচন মেনু খোলক",

      // PRIVACY POLICY — ASSAMESE
      privacyPageTitle: "গোপনীয়তা নীতি — PrepareKora",
      privacyHeading: "গোপনীয়তা নীতি",
      privacyIntro: "এই গোপনীয়তা জাননীখনে PrepareKora-ই কি ব্যক্তিগত তথ্য প্ৰক্ৰিয়াকৰণ কৰে, সেই তথ্য কিয় ব্যৱহাৰ কৰা হয়, কেনেকৈ পৰিচালনা কৰা হয় আৰু আপুনি কেনেকৈ নিজৰ গোপনীয়তাৰ অধিকাৰ প্ৰয়োগ কৰিব পাৰে সেয়া ব্যাখ্যা কৰে।",
      privacyRelatedPages: 'সম্পৰ্কিত পৃষ্ঠা: <a href="disclaimer.html">অস্বীকৃতি</a> · <a href="terms.html">সেৱাৰ চৰ্তাৱলী</a>',
      privacyEffectiveLabel: "কাৰ্যকৰী হোৱাৰ তাৰিখ:", privacyEffectiveDate: "৩০ নৱেম্বৰ ২০২৬", privacyUpdatedLabel: "শেষবাৰৰ বাবে আপডেট কৰা হৈছে:", privacyUpdatedDate: "৩০ নৱেম্বৰ ২০২৬",
      privacyS1Heading: "১. আমি সংগ্ৰহ কৰা ব্যক্তিগত তথ্য",
      privacyS1Intro: "আপুনি PrepareKora অতিথি হিচাপে ব্যৱহাৰ কৰে নে পঞ্জীয়ন কৰা একাউণ্ট সৃষ্টি কৰে, তাৰ ওপৰত প্ৰক্ৰিয়াকৰণ কৰা ব্যক্তিগত তথ্য নিৰ্ভৰ কৰে।",
      privacyGuestData: "<strong>অতিথি টেষ্টৰ বিৱৰণ</strong> — অতিথি ব্যৱহাৰকাৰীয়ে উপলব্ধ বিনামূলীয়া টেষ্ট আৰম্ভ কৰাৰ আগতে এটা নাম দিয়াটো আৱশ্যক। ঐচ্ছিকভাৱে WhatsApp/মোবাইল নম্বৰো দিব পাৰে। আমি নাম বা ফোন নম্বৰ স্বতন্ত্ৰভাৱে পৰীক্ষা নকৰোঁ। বৰ্তমানৰ অতিথি টেষ্ট প্ৰক্ৰিয়াত অতিথি ব্যৱহাৰকাৰীৰ পৰা ইমেইল ঠিকনা বা জন্ম তাৰিখ বিচৰা নহয়।",
      privacyRegisteredData: "<strong>পঞ্জীয়ন কৰা একাউণ্টৰ বিৱৰণ</strong> — পঞ্জীয়নৰ সময়ত আপোনাৰ নাম, ইমেইল ঠিকনা, ঐচ্ছিক WhatsApp/মোবাইল নম্বৰ, প্ৰমাণীকৰণৰ বিৱৰণ আৰু আপোনাৰ Firebase বা Google sign-in একাউণ্টৰ সৈতে জড়িত তথ্য ব্যৱহাৰ হ'ব পাৰে। Firebase Authentication-এ পাছৱৰ্ড প্ৰমাণীকৰণ পৰিচালনা কৰে। আপোনাৰ পাছৱৰ্ড আমাৰ Firebase Realtime Database-ত সংৰক্ষণ কৰা নহয়।",
      privacyDOB: "<strong>জন্ম তাৰিখ আৰু প্ৰাপ্তবয়স্ক হোৱাৰ ঘোষণা</strong> — একাউণ্ট পঞ্জীয়নৰ সময়ত আপুনি জন্ম তাৰিখ দিয়ে, যাতে ব্যৱস্থাই গণনা কৰি পৰীক্ষা কৰিব পাৰে যে আপুনি একাউণ্টৰ বাবে ১৮+ বয়সৰ যোগ্যতা পূৰণ কৰে নে নাই। বৰ্তমানৰ পঞ্জীয়ন প্ৰক্ৰিয়াত জন্ম তাৰিখ এই পৰীক্ষাৰ বাবে আমাৰ বেকএণ্ডলৈ প্ৰেৰণ কৰা হয়, কিন্তু নতুন ছাত্ৰ-প্ৰ'ফাইল বা বয়স-ঘোষণাৰ ৰেকৰ্ডত সংৰক্ষণ কৰা নহয়। জন্ম তাৰিখৰ পৰিৱৰ্তে প্ৰাপ্তবয়স্ক হোৱাৰ স্ব-ঘোষণা, ইয়াৰ সংস্কৰণ আৰু গ্ৰহণৰ সময় সংৰক্ষণ কৰা হয়। এই ঘোষণা স্বতন্ত্ৰ পৰিচয় পৰীক্ষা নহয়।",
      privacyConsentRecords: "<strong>গোপনীয়তা আৰু চৰ্তাৱলী গ্ৰহণৰ ৰেকৰ্ড</strong> — পঞ্জীয়ন কৰা একাউণ্টৰ বাবে, আপুনি গোপনীয়তা জাননী আৰু চৰ্তাৱলী গ্ৰহণ কৰিছে নে নাই, প্ৰযোজ্য জাননী আৰু চৰ্তাৱলীৰ সংস্কৰণ, বাছনি কৰা ভাষা আৰু গ্ৰহণৰ সময় আমি ৰেকৰ্ড কৰোঁ।",
      privacyTestInfo: "<strong>টেষ্টৰ তথ্য</strong> — ইয়াৰ ভিতৰত টেষ্টৰ চিনাক্তকৰণ নম্বৰ আৰু শিৰোনাম, বাছনি কৰা উত্তৰ, নম্বৰ, লগা সময়, জমা দিয়াৰ তাৰিখ আৰু সময়, লগতে টেষ্ট চলোৱা, ফলাফল দেখুওৱা, উপলব্ধ টেষ্টৰ ইতিহাস ৰখা আৰু টেষ্টৰ নিষেধাজ্ঞা প্ৰয়োগ কৰিবলৈ প্ৰয়োজনীয় ছেছন বা সততা-সম্পৰ্কীয় তথ্য থাকিব পাৰে।",
      privacyPremiumRequests: "<strong>Premium আৰু eBook-ৰ অনুৰোধ</strong> — আপুনি অনুৰোধ কৰিলে, বাছনি কৰা প্লেন বা eBook, অনুৰোধৰ বিৱৰণ, একাউণ্টৰ তথ্য, যোগাযোগৰ বিৱৰণ, অনুৰোধৰ অৱস্থা, অনুমোদন বা প্ৰত্যাখ্যানৰ তথ্য আৰু প্ৰৱেশাধিকাৰৰ বৈধতা-সম্পৰ্কীয় তথ্য আমি প্ৰক্ৰিয়াকৰণ কৰিব পাৰোঁ। পেমেণ্ট পৰীক্ষা WhatsApp আৰু সংশ্লিষ্ট UPI/পেমেণ্ট সেৱাৰ জৰিয়তে হাতেকলমে কৰা হয়। ৱেবছাইটত বৰ্তমান সংহত পেমেণ্ট গেটৱে নাই।",
      privacySupportInfo: "<strong>যোগাযোগ আৰু সহায়ৰ তথ্য</strong> — টেষ্টৰ সমস্যা, মতামত, একাউণ্টৰ সমস্যা, গোপনীয়তাৰ অনুৰোধ, Premium-ৰ অনুৰোধ বা আন সহায়ৰ বিষয়ত আমাৰ সৈতে যোগাযোগ কৰাৰ সময়ত আপুনি স্বেচ্ছাই দিয়া তথ্য।",
      privacyTechnicalInfo: "<strong>কাৰিকৰী তথ্য</strong> — হ'ষ্টিং, প্ৰমাণীকৰণ, ডেটাবেছ আৰু আন্তঃগাঁথনি সেৱা প্ৰদানকাৰীয়ে তেওঁলোকৰ সেৱা ব্যৱহাৰ কৰাৰ সময়ত IP ঠিকনা, ব্ৰাউজাৰ বা ডিভাইচৰ তথ্য, অনুৰোধৰ তথ্য আৰু সুৰক্ষা-সম্পৰ্কীয় মেটাডেটাৰ দৰে কাৰিকৰী তথ্য প্ৰক্ৰিয়াকৰণ কৰিব পাৰে। সংগ্ৰহ কৰা তথ্য প্ৰদানকাৰী আৰু তেওঁলোকৰ প্ৰযোজ্য নীতিৰ ওপৰত নিৰ্ভৰ কৰে।",
      privacyPaymentWarning: "আপুনি WhatsApp-ৰ জৰিয়তে পেমেণ্টৰ স্ক্ৰীনশ্বট, লেনদেনৰ ৰেফাৰেন্স বা আন পেমেণ্টৰ তথ্য পঠিয়ালে, সেই তথ্য WhatsApp আৰু সংশ্লিষ্ট পেমেণ্ট সেৱাই নিজৰ চৰ্তাৱলী আৰু গোপনীয়তা নীতি অনুসৰি প্ৰক্ৰিয়াকৰণ কৰে। আমালৈ পাছৱৰ্ড, UPI PIN, কাৰ্ড PIN, OTP বা বেংকিং সুৰক্ষা-সম্পৰ্কীয় তথ্য পঠিয়াব নালাগে।",
      privacyS2Heading: "২. তথ্য কেনেকৈ আৰু ক'ত সংৰক্ষণ কৰা হয়",
      privacyS2P1: "PrepareKora-ই একাউণ্ট প্ৰমাণীকৰণ পৰিচালনা কৰিবলৈ Firebase Authentication আৰু প্ৰাসংগিক একাউণ্ট, সন্মতি, টেষ্ট, জমা আৰু অনুৰোধৰ ৰেকৰ্ডৰ বাবে Firebase Realtime Database ব্যৱহাৰ কৰে। Cloudflare Workers-এ বেকএণ্ড API অনুৰোধ, ছাৰ্ভাৰ-ছাইড প্ৰক্ৰিয়াকৰণ আৰু প্ৰৱেশাধিকাৰ নিয়ন্ত্ৰণৰ কামত সহায় কৰে। স্থিতিশীল ৱেবছাইটটো GitHub Pages-ৰ জৰিয়তে হ'ষ্ট কৰা হয়। ৱেবছাইট আৰু ইয়াৰ সুবিধাসমূহ চলাবলৈ এই সেৱাসমূহে প্ৰয়োজন অনুসৰি কাৰিকৰী বা ব্যক্তিগত তথ্য প্ৰক্ৰিয়াকৰণ কৰিব পাৰে।",
      privacyS2P2: "সংশ্লিষ্ট সেৱাসমূহৰ সৈতে সুৰক্ষিত endpoint-ৰ জৰিয়তে যোগাযোগ কৰাৰ সময়ত ব্যক্তিগত তথ্য HTTPS-ৰ জৰিয়তে প্ৰেৰণ কৰা হয়। সুৰক্ষিত বেকএণ্ড কাৰ্যকলাপত প্ৰমাণীকৰণ আৰু ছাৰ্ভাৰ-ছাইড অনুমোদন নিয়ন্ত্ৰণ ব্যৱহাৰ কৰা হয়, য'ত সীমিত প্ৰশাসনিক কাৰ্যকলাপৰ বাবে প্ৰশাসকৰ allowlist অন্তৰ্ভুক্ত। প্ৰশাসনিক প্ৰৱেশাধিকাৰ কেৱল অনুমোদিত প্ৰশাসক একাউণ্টলৈ সীমিত ৰখাৰ উদ্দেশ্য আছে।",
      privacyS2P3: "Firebase/Google, Cloudflare, GitHub আৰু আন সংযোগ কৰা সেৱা প্ৰদানকাৰীয়ে তেওঁলোকৰ আন্তঃগাঁথনি, সেৱাৰ বিন্যাস আৰু প্ৰযোজ্য চৰ্ত অনুসৰি ভাৰত বা আন দেশত তথ্য প্ৰক্ৰিয়াকৰণ বা সংৰক্ষণ কৰিব পাৰে। সকলো ব্যক্তিগত তথ্য কেৱল ভাৰততে সংৰক্ষিত হয় বুলি আমি দাবী নকৰোঁ। ভাৰতৰ বাহিৰলৈ ব্যক্তিগত তথ্য স্থানান্তৰ প্ৰযোজ্য ভাৰতীয় আইন আৰু চৰকাৰী নিষেধাজ্ঞাৰ অধীনত হ'ব।",
      privacyS2P4: "প্ৰতিটো বাহ্যিক সেৱা প্ৰদানকাৰীৰ নিজা গোপনীয়তা নীতি, সুৰক্ষা পদ্ধতি আৰু তথ্য সংৰক্ষণৰ ব্যৱস্থা থাকিব পাৰে। আমাৰ সৈতে যোগাযোগ বা হাতেকলমে পেমেণ্ট কৰাৰ সময়ত আপুনি WhatsApp আৰু পেমেণ্ট সেৱা পৃথক সেৱা হিচাপে ব্যৱহাৰ কৰিব পাৰে।",
      privacyS3Heading: "৩. আমি কিয় ব্যক্তিগত তথ্য প্ৰক্ৰিয়াকৰণ কৰোঁ",
      privacyS3Intro: "আপুনি ব্যৱহাৰ কৰিবলৈ বাছনি কৰা সুবিধাৰ ওপৰত নিৰ্ভৰ কৰি আমি তলত উল্লেখ কৰা নিৰ্দিষ্ট উদ্দেশ্যসমূহৰ বাবে ব্যক্তিগত তথ্য প্ৰক্ৰিয়াকৰণ কৰোঁ:",
      privacyAccountPurpose: "<strong>একাউণ্ট সৃষ্টি আৰু প্ৰমাণীকৰণ:</strong> আপোনাৰ নাম, ইমেইল, প্ৰমাণীকৰণৰ তথ্য আৰু ঐচ্ছিক যোগাযোগ নম্বৰ একাউণ্ট সৃষ্টি, প্ৰমাণীকৰণ আৰু পৰিচালনা, প্ৰ'ফাইল ৰখা আৰু একাউণ্ট-সম্পৰ্কীয় সেৱা প্ৰদানৰ বাবে ব্যৱহাৰ কৰা হয়।",
      privacyAdultPurpose: "<strong>প্ৰাপ্তবয়স্ক হোৱাৰ যোগ্যতা:</strong> পঞ্জীয়নৰ সময়ত আপুনি দিয়া জন্ম তাৰিখ প্ৰক্ৰিয়াকৰণ কৰি আপুনি একাউণ্টৰ বাবে ১৮+ বয়সৰ যোগ্যতা পূৰণ কৰে নে নাই গণনা আৰু পৰীক্ষা কৰা হয়। সেই পৰীক্ষাৰ ৰেকৰ্ড হিচাপে প্ৰাপ্তবয়স্ক হোৱাৰ ঘোষণা সংৰক্ষণ কৰা হয়।",
      privacyTestPurpose: "<strong>মক টেষ্ট আৰু ফলাফল প্ৰদান:</strong> টেষ্টৰ চিনাক্তকৰণ নম্বৰ, উত্তৰ, নম্বৰ, নাম, সময়ৰ ৰেকৰ্ড আৰু সংশ্লিষ্ট প্ৰচেষ্টাৰ তথ্য টেষ্ট প্ৰদান, জমা ৰেকৰ্ড, ফলাফল গণনা, ফলাফল প্ৰদৰ্শন আৰু ডাউনলোড কৰিব পৰা ফলাফল ছবি সৃষ্টি কৰিবলৈ ব্যৱহাৰ কৰা হয়।",
      privacyHistoryPurpose: "<strong>টেষ্টৰ ইতিহাস, সততা আৰু প্ৰৱেশাধিকাৰ নিয়ন্ত্ৰণ:</strong> উপলব্ধ টেষ্টৰ ইতিহাস প্ৰদান, টেষ্টৰ ৰেকৰ্ড বজাই ৰখা, টেষ্ট-ছেছনৰ উলংঘন চিনাক্ত বা তাৰ প্ৰতিক্ৰিয়া আৰু নিৰ্ধাৰিত টেষ্ট-প্ৰৱেশ বা দৈনিক কোটাৰ সীমা প্ৰয়োগ কৰিবলৈ সংশ্লিষ্ট একাউণ্ট, জমা আৰু ছেছনৰ তথ্য ব্যৱহাৰ কৰা হয়।",
      privacyPremiumPurpose: "<strong>Premium আৰু eBook পৰিচালনা:</strong> অনুৰোধ গ্ৰহণ আৰু পৰ্যালোচনা, প্ৰযোজ্য ক্ষেত্ৰত হাতেকলমে পেমেণ্ট পৰীক্ষা, অনুমোদন বা প্ৰত্যাখ্যান ৰেকৰ্ড, চাবস্ক্ৰিপচন বা প্ৰৱেশাধিকাৰৰ বৈধতা পৰিচালনা আৰু অনুৰোধ কৰা সেৱা প্ৰদান কৰিবলৈ সংশ্লিষ্ট একাউণ্ট আৰু অনুৰোধৰ তথ্য ব্যৱহাৰ কৰা হয়।",
      privacySupportPurpose: "<strong>সহায় আৰু যোগাযোগ:</strong> প্ৰশ্নৰ উত্তৰ, টেষ্ট বা একাউণ্টৰ সমস্যা সমাধান, অনুৰোধ পৰিচালনা আৰু আপুনি বিচৰা সেৱাৰ বিষয়ে যোগাযোগ কৰিবলৈ যোগাযোগৰ বিৱৰণ আৰু আপোনাৰ প্ৰদান কৰা তথ্য ব্যৱহাৰ কৰা হয়।",
      privacyAIpurpose: "<strong>অনুবাদ, ব্যাখ্যা আৰু ইংগিত:</strong> অনুবাদৰ বাবে দিয়া লিখনী আৰু ব্যাখ্যা বা ইংগিত সৃষ্টি কৰিবলৈ প্ৰয়োজনীয় টেষ্টৰ প্ৰশ্ন আৰু উত্তৰৰ প্ৰসংগ আমাৰ বেকএণ্ডৰ জৰিয়তে সংযোগ কৰা AI বা অনুবাদ সেৱাই প্ৰক্ৰিয়াকৰণ কৰিব পাৰে।",
      privacySecurityPurpose: "<strong>সুৰক্ষা আৰু আইনী দায়িত্ব:</strong> ৱেবছাইট আৰু ব্যৱহাৰকাৰীক সুৰক্ষিত কৰা, সন্দেহজনক অপব্যৱহাৰ বা সুৰক্ষা ঘটনা তদন্ত কৰা, প্ৰযোজ্য চৰ্তাৱলী বলৱৎ কৰা, আইনী অনুৰোধৰ উত্তৰ দিয়া আৰু আইনী দায়িত্ব পালন কৰিবলৈ প্ৰাসংগিক তথ্য প্ৰক্ৰিয়াকৰণ কৰিব পাৰি।",
      privacyNoMarketing: "আমি বিজ্ঞাপন বা প্ৰচাৰমূলক বিপণনৰ বাবে একাউণ্টৰ নাম, ইমেইল ঠিকনা বা WhatsApp নম্বৰ ব্যৱহাৰ নকৰোঁ। ঐচ্ছিক WhatsApp তথ্য সেৱা-সম্পৰ্কীয় যোগাযোগৰ বাবে, যেনে টেষ্টৰ সমস্যা, মতামত বা আপুনি আৰম্ভ কৰা অনুৰোধৰ ক্ষেত্ৰতহে ব্যৱহাৰ কৰা হয়।",
      privacyLawfulBasis: "আপুনি নিৰ্দিষ্ট উদ্দেশ্যৰ বাবে সন্মতি দিলে অথবা প্ৰযোজ্য আইনে অনুমতি দিয়া আন কোনো ভিত্তি থাকিলে ব্যক্তিগত তথ্য প্ৰক্ৰিয়াকৰণ কৰা হয়। সংশ্লিষ্ট সুবিধাৰ বাবে অপ্ৰয়োজনীয় ব্যক্তিগত তথ্য সংগ্ৰহ কৰাৰ উদ্দেশ্য আমাৰ নাই।",
      privacyS4Heading: "৪. আপোনাৰ তথ্য কোনে লাভ বা প্ৰৱেশ কৰিব পাৰে",
      privacyAccessYou: "<strong>আপুনি:</strong> টেষ্ট জমা দিয়াৰ পিছত আপুনি ফলাফলৰ স্ক্ৰীন চাব পাৰে। ডাউনলোড কৰিব পৰা ফলাফল ছবিত সেই প্ৰচেষ্টাৰ বাবে দিয়া নাম আৰু নম্বৰ দেখুওৱা হয়। পঞ্জীয়ন কৰা ব্যৱহাৰকাৰীয়ে নিজৰ একাউণ্টত উপলব্ধ সুবিধাৰ জৰিয়তে একাউণ্ট আৰু টেষ্টৰ ইতিহাসৰ তথ্য চাব পাৰে।",
      privacyAccessAdmin: "<strong>অনুমোদিত PrepareKora প্ৰশাসক:</strong> বৰ্তমানৰ পৰিচালক আৰু প্ৰশাসক Yadav Subba। টেষ্ট পৰিচালনা, একাউণ্টৰ সহায়, জমা পৰ্যালোচনা আৰু Premium/eBook পৰিচালনাৰ বাবে প্ৰশাসনিক প্ৰৱেশাধিকাৰ ব্যৱহাৰ কৰা হয়। বৰ্তমান ছাত্ৰ-ছাত্ৰীৰ ব্যক্তিগত তথ্যত পৃথক প্ৰৱেশাধিকাৰ থকা স্বতন্ত্ৰ শিক্ষক-প্ৰকাশকৰ একাউণ্ট নাই।",
      privacyAccessFirebase: "<strong>Firebase/Google:</strong> Firebase Authentication আৰু Realtime Database সেৱা প্ৰদান কৰিবলৈ প্ৰয়োজনীয় প্ৰমাণীকৰণৰ তথ্য আৰু সংশ্লিষ্ট ডেটাবেছ ৰেকৰ্ড প্ৰক্ৰিয়াকৰণ কৰে।",
      privacyAccessCloudflare: "<strong>Cloudflare:</strong> বেকএণ্ড API আৰু আন্তঃগাঁথনি সেৱা প্ৰদান কৰিবলৈ প্ৰয়োজনীয় অনুৰোধ আৰু তথ্য প্ৰক্ৰিয়াকৰণ কৰে।",
      privacyAccessGitHub: "<strong>GitHub:</strong> GitHub Pages-ৰ জৰিয়তে স্থিতিশীল ৱেবছাইট হ'ষ্ট কৰে আৰু হ'ষ্টিং আৰু প্ৰেৰণৰ সৈতে জড়িত কাৰিকৰী অনুৰোধৰ তথ্য প্ৰক্ৰিয়াকৰণ কৰিব পাৰে।",
      privacyAccessAI: "<strong>সংযোগ কৰা AI আৰু অনুবাদ সেৱা প্ৰদানকাৰী:</strong> সংশ্লিষ্ট ব্যাখ্যা, ইংগিত বা অনুবাদৰ সুবিধা ব্যৱহাৰ কৰিলে প্ৰশ্নৰ লিখনী, উত্তৰৰ প্ৰসংগ বা অনুবাদৰ বাবে দিয়া লিখনী লাভ কৰিব পাৰে। এই বিষয়বস্তু প্ৰক্ৰিয়াকৰণৰ অনুৰোধত একাউণ্টৰ পৰিচয় আৰু যোগাযোগৰ তথ্য অন্তৰ্ভুক্ত কৰাৰ উদ্দেশ্য নাই।",
      privacyAccessWhatsApp: "<strong>WhatsApp আৰু পেমেণ্ট সেৱা প্ৰদানকাৰী:</strong> আপুনি সেই সেৱাসমূহৰ জৰিয়তে পোনপটীয়াকৈ পঠিওৱা বাৰ্তা, পেমেণ্টৰ স্ক্ৰীনশ্বট বা লেনদেনৰ ৰেফাৰেন্সৰ দৰে তথ্য লাভ কৰে। তেওঁলোকৰ তথ্য প্ৰক্ৰিয়াকৰণ নিজ নিজ চৰ্তাৱলী আৰু গোপনীয়তা নীতিৰ অধীনত হয়।",
      privacyResultSharing: "আমি টেষ্টৰ জমাসমূহ ৰাজহুৱাভাৱে সন্ধানযোগ্য নকৰোঁ বা ৱেবছাইটৰ জৰিয়তে আন ছাত্ৰ-ছাত্ৰীৰ আগত ইচ্ছাকৃতভাৱে প্ৰকাশ নকৰোঁ। আপুনি ফলাফলৰ ছবি ডাউনলোড বা শ্বেয়াৰ কৰিলে, সেই ছবিত থকা নাম আৰু নম্বৰ আপুনি যাৰ সৈতে শ্বেয়াৰ কৰে তেওঁলোকে চাব পাৰে।",
      privacyLegalDisclosure: "প্ৰযোজ্য আইনে প্ৰকাশ কৰাটো বাধ্যতামূলক বা অনুমোদিত কৰিলে, অথবা আইনী দাবী প্ৰতিষ্ঠা, প্ৰয়োগ বা প্ৰতিৰক্ষা কৰিবলৈ প্ৰয়োজন হ'লে আমি উপযুক্ত কৰ্তৃপক্ষ, আদালত, নিয়ন্ত্ৰক বা আন ব্যক্তিক ব্যক্তিগত তথ্য প্ৰকাশ কৰিব পাৰোঁ।",
      privacyS5Heading: "৫. তথ্য সংৰক্ষণ আৰু মচি পেলোৱা",
      privacyRetentionP1: "সংগ্ৰহ কৰা নিৰ্দিষ্ট উদ্দেশ্য, অনুৰোধ কৰা সেৱা প্ৰদান, অনুৰোধ বা বিবাদ নিষ্পত্তি অথবা প্ৰযোজ্য আইনী দায়িত্ব পালনৰ বাবে যিমান সময় যুক্তিসংগতভাৱে প্ৰয়োজন, সিমান সময়লৈকে আমি ব্যক্তিগত তথ্য সংৰক্ষণ কৰোঁ। আইন অনুসৰি অধিক সময়ৰ প্ৰয়োজন বা অনুমতি নাথাকিলে, সংশ্লিষ্ট উদ্দেশ্যৰ বাবে প্ৰয়োজনীয় সময়তকৈ বেছি সময় তথ্য ৰখা উচিত নহয়।",
      privacyRetentionP2: "PrepareKora-ৰ সকলো ধৰণৰ ৰেকৰ্ডৰ বাবে বৰ্তমান একক স্বয়ংক্ৰিয় সময়-ভিত্তিক মচি পেলোৱাৰ সূচী নাই। টেষ্ট আৰু ইয়াৰ সংশ্লিষ্ট ৰেকৰ্ড মচি পেলোৱা বা বৈধ মচি পেলোৱাৰ অনুৰোধ সম্পূৰ্ণ নোহোৱালৈকে টেষ্টৰ জমাসমূহ সংশ্লিষ্ট টেষ্টৰ সৈতে সংযুক্ত হৈ থাকিব পাৰে। প্ৰশাসকে টেষ্ট মচি পেলালে, সংশ্লিষ্ট টেষ্টৰ তথ্য আৰু জমাসমূহ Firebase Database-ৰ পৰা মচি পেলোৱা হয়।",
      privacyRetentionP3: "পঞ্জীয়ন কৰা একাউণ্টৰ তথ্য একাউণ্ট সক্ৰিয় থকালৈকে অথবা মচি পেলোৱাৰ অনুৰোধ সম্পূৰ্ণ নোহোৱালৈকে সংৰক্ষণ কৰা হয়, যদিহে কোনো তথ্য আইনী উদ্দেশ্যত ৰাখিবলগীয়া নহয়। পঞ্জীয়ন কৰা ব্যৱহাৰকাৰীয়ে Student Dashboard → Settings → Danger Zone → Delete Account-লৈ গৈ বৰ্তমানৰ পাছৱৰ্ড দি আৰু কাৰ্যটো নিশ্চিত কৰি একাউণ্ট মচি পেলাব পাৰে।",
      privacyRetentionP4: "একাউণ্ট মচি পেলালে, একাউণ্ট-মচা প্ৰক্ৰিয়াৰ জৰিয়তে Firebase Authentication একাউণ্ট আৰু তাৰ সৈতে জড়িত ব্যক্তিগত তথ্য মচি পেলোৱা হয়। টেষ্টৰ ৰেকৰ্ড সংৰক্ষণ বা আন আইনী উদ্দেশ্যৰ বাবে প্ৰয়োজন হ'লে, একাউণ্টৰ সংযোগ আঁতৰোৱাৰ পিছতো কিছুমান সমগ্ৰ-মঞ্চৰ টেষ্ট জমা চিনাক্তকৰণমুক্ত ৰূপত ৰখা হ'ব পাৰে। একাউণ্ট মচি পেলোৱাৰ পিছতো বাকী থকা তথ্যৰ জৰিয়তে আপোনাক চিনাক্ত কৰিব পৰা গ'লে, কেৱল একাউণ্ট মচি পেলোৱাৰ কাৰণে সেই তথ্যক বেনামী বুলি গণ্য কৰা নহয়।",
      privacyRetentionP5: "WhatsApp, বেংক, UPI/পেমেণ্ট সেৱা, হ'ষ্টিং সেৱা বা আন সেৱা প্ৰদানকাৰীয়ে স্বতন্ত্ৰভাৱে ৰখা ৰেকৰ্ডসমূহ তেওঁলোকৰ নিজ নিজ সংৰক্ষণ নীতি আৰু আইনী দায়িত্বৰ অধীনত থাকে। আপোনাৰ PrepareKora একাউণ্ট মচি পেলালে PrepareKora-ৰ বাহিৰত আপুনি বা আন কোনো ব্যক্তিয়ে ইতিমধ্যে ডাউনলোড বা শ্বেয়াৰ কৰা বাৰ্তা, পেমেণ্টৰ ৰেকৰ্ড বা কপি স্বয়ংক্ৰিয়ভাৱে মচি নাযায়।",
      privacyRetentionP6: "প্ৰযোজ্য আইনে কোনো ৰেকৰ্ড সংৰক্ষণ কৰাটো বাধ্যতামূলক কৰিলে, আমি প্ৰয়োজনীয় সময়লৈকে সেই তথ্য ৰাখিব পাৰোঁ আৰু ইয়াৰ ব্যৱহাৰ সংশ্লিষ্ট আইনী উদ্দেশ্যত সীমিত ৰাখিম।",
      privacyS6Heading: "৬. তথ্য শ্বেয়াৰ, বিক্ৰী আৰু প্ৰকাশ",
      privacySharingP1: "আমি ব্যক্তিগত তথ্য বিক্ৰী, ভাড়া বা বাণিজ্য নকৰোঁ। বিজ্ঞাপন বা বিপণনৰ বাবে আমি নাম, ইমেইল ঠিকনা বা WhatsApp নম্বৰ অসংশ্লিষ্ট পক্ষৰ সৈতে শ্বেয়াৰ নকৰোঁ।",
      privacySharingP2: "ৱেবছাইট হ'ষ্টিং, ব্যৱহাৰকাৰীৰ প্ৰমাণীকৰণ, ৰেকৰ্ড সংৰক্ষণ, বেকএণ্ড সেৱা চলোৱা, অনুৰোধ কৰা অনুবাদ প্ৰদান বা ব্যাখ্যা আৰু ইংগিত সৃষ্টি কৰিবলৈ প্ৰয়োজনীয় পৰিসৰলৈকে ধাৰা ৪-ত উল্লেখ কৰা সেৱা প্ৰদানকাৰীৰ সৈতে তথ্য উপলব্ধ হ'ব পাৰে। কিছুমান প্ৰদানকাৰীয়ে নিজৰ সেৱাৰ চৰ্তাৱলী আৰু গোপনীয়তা নীতি অনুসৰি তথ্য প্ৰক্ৰিয়াকৰণ কৰিব পাৰে।",
      privacySharingP3: "আইনে বাধ্যতামূলক বা অনুমোদিত কৰিলে, বৈধ অনুৰোধৰ উত্তৰত অথবা ব্যৱহাৰকাৰীক সুৰক্ষিত কৰা, সন্দেহজনক অপব্যৱহাৰ তদন্ত কৰা, প্ৰযোজ্য চৰ্তাৱলী বলৱৎ কৰা বা আইনী দাবী প্ৰতিষ্ঠা, প্ৰয়োগ বা প্ৰতিৰক্ষা কৰিবলৈ প্ৰয়োজন হ'লে আমি তথ্য প্ৰকাশ কৰিব পাৰোঁ।",
      privacyS7Heading: "৭. ব্ৰাউজাৰ সংৰক্ষণ আৰু ৱেবছাইট প্ৰযুক্তি",
      privacyBrowserP1: "ৱেবছাইটৰ সুবিধাসমূহ সমৰ্থন কৰিবলৈ PrepareKora-ই ব্ৰাউজাৰৰ সংৰক্ষণ ব্যৱস্থা ব্যৱহাৰ কৰে। আপুনি ব্যৱহাৰ কৰা সুবিধাৰ ওপৰত নিৰ্ভৰ কৰি ইয়াত আপোনাৰ ভাষাৰ পছন্দ, কেশ্ব কৰা অনূদিত বিষয়বস্তু, সীমিত কেশ্ব কৰা একাউণ্ট বা প্ৰ'ফাইলৰ তথ্য, প্ৰমাণীকৰণ বা ছেছন টোকেন আৰু টেষ্ট-ছেছন বা বাধাৰ অৱস্থা অন্তৰ্ভুক্ত হ'ব পাৰে।",
      privacyBrowserP2: "ব্ৰাউজাৰৰ সংৰক্ষণ আপুনি ব্যৱহাৰ কৰা ডিভাইচ আৰু ব্ৰাউজাৰ প্ৰ'ফাইলত ৰখা হয়। আপোনাৰ আনলক কৰা ব্ৰাউজাৰ প্ৰ'ফাইলত প্ৰৱেশ কৰিব পৰা ব্যক্তিয়ে তাত সংৰক্ষিত তথ্যও চাব পাৰে। শ্বেয়াৰ কৰা ডিভাইচ ব্যৱহাৰ কৰিলে ছাইন আউট কৰক আৰু নিজৰ ব্ৰাউজাৰ প্ৰ'ফাইল আনৰ সৈতে শ্বেয়াৰ নকৰিব। ব্ৰাউজাৰৰ সংৰক্ষণ মচিলে আপুনি ছাইন আউট হ'ব পাৰে, কেশ্ব কৰা তথ্য আঁতৰিব পাৰে বা ভাষাৰ পছন্দ পুনৰ স্থাপন হ'ব পাৰে।",
      privacyBrowserP3: "পূৰ্বৰ পৃষ্ঠা-দৰ্শন গণক আৰু এনালিটিক্স সুবিধা বৰ্তমানৰ ৱেবছাইটৰ পৰা আঁতৰোৱা হৈছে আৰু বৰ্তমান PrepareKora-ৰ সুবিধা হিচাপে ব্যৱহাৰ কৰা নহয়। ৱেবছাইট এনালিটিক্স বা লক্ষ্যভিত্তিক বিজ্ঞাপনৰ বাবে আমি Google Analytics, Google Tag Manager বা বিজ্ঞাপন নেটৱৰ্ক ব্যৱহাৰ নকৰোঁ।",
      privacyS8Heading: "৮. AI-ৰ দ্বাৰা সৃষ্টি কৰা ব্যাখ্যা, ইংগিত আৰু অনুবাদ",
      privacyAIP1: "টেষ্টৰ ফলাফলৰ পিছৰ কিছুমান ব্যাখ্যা আৰু টেষ্টৰ সময়ৰ ইংগিত আমাৰ বেকএণ্ডৰ জৰিয়তে সংযোগ কৰা AI সেৱাৰ সহায়ত সৃষ্টি কৰা হয়। অনুৰোধ কৰা উত্তৰ প্ৰস্তুত কৰিবলৈ সংশ্লিষ্ট প্ৰশ্নৰ লিখনী, উত্তৰৰ বিকল্প আৰু উত্তৰৰ প্ৰসংগ, যেনে শুদ্ধ উত্তৰ আৰু বাছনি কৰা উত্তৰ, সংযোগ কৰা AI সেৱা প্ৰদানকাৰীলৈ পঠিওৱা হ'ব পাৰে।",
      privacyAIP2: "এই প্ৰশ্ন-উত্তৰৰ prompt-সমূহত আপোনাৰ নাম, ইমেইল ঠিকনা, WhatsApp নম্বৰ আৰু জন্ম তাৰিখ অন্তৰ্ভুক্ত কৰাৰ উদ্দেশ্য নাই। বৰ্তমানৰ PrepareKora বেকএণ্ডে AI prompt বা সৃষ্টি কৰা ব্যাখ্যাৰ উত্তৰ Firebase Realtime Database-ত ইচ্ছাকৃতভাৱে সংৰক্ষণ নকৰে। বাহ্যিক AI সেৱা প্ৰদানকাৰীয়ে নিজৰ চৰ্তাৱলী, সংৰক্ষণ পদ্ধতি আৰু গোপনীয়তা নীতি অনুসৰি তথ্য প্ৰক্ৰিয়াকৰণ কৰিব পাৰে, যিবোৰ PrepareKora-ই স্বতন্ত্ৰভাৱে নিয়ন্ত্ৰণ নকৰে।",
      privacyAIP3: "আপুনি অনুবাদ বিচাৰিলে, অনুবাদ কৰিবলগীয়া লিখনী আমাৰ বেকএণ্ডৰ জৰিয়তে সেই সুবিধাৰ বাবে সংযোগ কৰা অনুবাদ সেৱালৈ পঠিওৱা হ'ব পাৰে। অনুৰোধ কৰা অনুবাদ প্ৰদান কৰিবলৈ প্ৰয়োজনীয় লিখনী ব্যৱহাৰ কৰা হয়। বাহ্যিক সেৱাটোৰ প্ৰক্ৰিয়াকৰণ আৰু সংৰক্ষণৰ পদ্ধতি ইয়াৰ প্ৰযোজ্য চৰ্তাৱলী আৰু নীতিৰ অধীনত থাকে।",
      privacyS9Heading: "৯. আপোনাৰ গোপনীয়তাৰ অধিকাৰ আৰু সেইবোৰ প্ৰয়োগ কৰাৰ পদ্ধতি",
      privacyRightsIntro: "প্ৰযোজ্য আইন আৰু ইয়াৰ চৰ্তৰ অধীনত, আপুনি নিজৰ ব্যক্তিগত তথ্যৰ বিষয়ে তলত উল্লেখ কৰা ধৰণৰ অনুৰোধ কৰিব পাৰে:",
      privacyRightAccess: "<strong>প্ৰৱেশাধিকাৰ:</strong> আপোনাৰ বিষয়ে প্ৰক্ৰিয়াকৰণ কৰা ব্যক্তিগত তথ্যৰ সাৰাংশ আৰু প্ৰক্ৰিয়াকৰণৰ কাৰ্যকলাপৰ বিষয়ে তথ্য বিচাৰিব পাৰে।",
      privacyRightSharing: "<strong>তথ্য শ্বেয়াৰ কৰাৰ বিৱৰণ:</strong> প্ৰযোজ্য আইনী ব্যতিক্ৰমৰ অধীনত, আপোনাৰ ব্যক্তিগত তথ্য যিসকল আন Data Fiduciary আৰু Data Processor-ৰ সৈতে শ্বেয়াৰ কৰা হৈছে তেওঁলোকৰ পৰিচয় আৰু শ্বেয়াৰ কৰা তথ্যৰ বিৱৰণ বিচাৰিব পাৰে।",
      privacyRightCorrection: "<strong>সংশোধন আৰু সম্পূৰ্ণকৰণ:</strong> অশুদ্ধ বা বিভ্ৰান্তিকৰ ব্যক্তিগত তথ্য সংশোধন আৰু অসম্পূৰ্ণ তথ্য সম্পূৰ্ণ কৰাৰ অনুৰোধ কৰিব পাৰে।",
      privacyRightUpdating: "<strong>আপডেট:</strong> পুৰণি ব্যক্তিগত তথ্য আপডেট কৰাৰ অনুৰোধ কৰিব পাৰে।",
      privacyRightErasure: "<strong>মচি পেলোৱা:</strong> উদ্দেশ্য পূৰণ হ'লে অথবা প্ৰযোজ্য আইনৰ অধীনত অন্যথা অনুমোদিত হ'লে ব্যক্তিগত তথ্য মচি পেলোৱাৰ অনুৰোধ কৰিব পাৰে। আইনী উদ্দেশ্য বা আইনী দায়িত্বৰ বাবে প্ৰয়োজনীয় তথ্য সংৰক্ষণ কৰা হ'ব পাৰে।",
      privacyRightWithdrawal: "<strong>সন্মতি প্ৰত্যাহাৰ:</strong> সন্মতিৰ ভিত্তিত কৰা প্ৰক্ৰিয়াকৰণৰ বাবে আপুনি সন্মতি প্ৰত্যাহাৰ কৰিব পাৰে। সন্মতি প্ৰত্যাহাৰে আগতে আইনসন্মতভাৱে কৰা প্ৰক্ৰিয়াকৰণ অবৈধ নকৰে, কিন্তু আন কোনো আইনী ভিত্তিয়ে অনুমতি নিদিলে যুক্তিসংগত সময়ৰ ভিতৰত সংশ্লিষ্ট সন্মতিভিত্তিক প্ৰক্ৰিয়াকৰণ বন্ধ কৰিব লাগিব। সন্মতি প্ৰত্যাহাৰৰ পিছত কিছুমান একাউণ্ট বা ৱেবছাইটৰ সুবিধা উপলব্ধ নহ'ব পাৰে।",
      privacyRightGrievance: "<strong>অভিযোগ নিষ্পত্তি:</strong> ধাৰা ১৩-ত দিয়া যোগাযোগৰ বিৱৰণৰ জৰিয়তে আমাৰ ওচৰত গোপনীয়তা-সম্পৰ্কীয় অভিযোগ বা আপত্তি দাখিল কৰিব পাৰে।",
      privacyRightNomination: "<strong>মনোনয়ন:</strong> প্ৰযোজ্য আইন আৰু নিয়মে অনুমতি দিয়া পদ্ধতি অনুসৰি আপোনাৰ মৃত্যু বা অক্ষমতাৰ ক্ষেত্ৰত আপোনাৰ অধিকাৰ প্ৰয়োগ কৰিবলৈ আন এজন ব্যক্তিক মনোনীত কৰিব পাৰে।",
      privacyRequestHow: 'অনুৰোধ কৰিবলৈ সম্ভৱ হ\'লে আপোনাৰ একাউণ্টৰ সৈতে সংযুক্ত ইমেইল ঠিকনাৰ পৰা <a href="mailto:yadavwebdeveloper@gmail.com">yadavwebdeveloper@gmail.com</a>-লৈ ইমেইল কৰক। বিষয়ত "Privacy Request" লিখি অনুৰোধৰ বিৱৰণ দিয়ক। সংশ্লিষ্ট একাউণ্ট বা টেষ্টৰ জমা চিনাক্ত কৰিবলৈ আপোনাৰ পঞ্জীয়ন কৰা ইমেইল, একাউণ্ট চিনাক্তকৰণ বা আন প্ৰয়োজনীয় বিৱৰণ দিয়ক। অতিথি ব্যৱহাৰকাৰীয়ে নিজৰ টেষ্টৰ নাম, টেষ্টৰ চিনাক্তকৰণ নম্বৰ বা উপলব্ধ জমাৰ বিৱৰণ দিব লাগে। অনুৰোধৰ ওপৰত ব্যৱস্থা লোৱাৰ আগতে আপোনাৰ পৰিচয় পৰীক্ষা কৰিবলৈ আমি যুক্তিসংগত তথ্য বিচাৰিব পাৰোঁ। পাছৱৰ্ড, OTP, UPI PIN বা আন সুৰক্ষা-সম্পৰ্কীয় তথ্য অন্তৰ্ভুক্ত নকৰিব।',
      privacyProfileUpdates: "বৰ্তমান আপুনি Student Dashboard → Settings-ৰ জৰিয়তে নিজৰ নাম আৰু মোবাইল/WhatsApp নম্বৰ আপডেট কৰিব পাৰে। Dashboard-ৰ জৰিয়তে ইমেইল ঠিকনা সলনি কৰাৰ সুবিধা বৰ্তমান নাই। পঞ্জীয়নৰ বয়স পৰীক্ষাৰ বাবে ব্যৱহাৰ কৰা জন্ম তাৰিখ বৰ্তমানৰ প্ৰ'ফাইলত সংৰক্ষিত নহয় আৰু সম্পাদনাযোগ্য প্ৰ'ফাইলৰ ক্ষেত্ৰও নহয়।",
      privacyConsentWithdrawal: 'সন্মতি প্ৰত্যাহাৰৰ অনুৰোধ কৰিবলৈ আপোনাৰ পঞ্জীয়ন কৰা ইমেইল ঠিকনাৰ পৰা বিষয়ত "Privacy Consent Withdrawal" লিখি আমালৈ ইমেইল কৰক। কোনটো সন্মতি প্ৰত্যাহাৰ কৰিব বিচাৰে সেয়া উল্লেখ কৰক। আমি অনুৰোধটো পৰ্যালোচনা কৰি প্ৰযোজ্য আইনে প্ৰয়োজন কৰা পদক্ষেপ গ্ৰহণ কৰিম। বৰ্তমান সন্মতি প্ৰত্যাহাৰৰ অনুৰোধ ইমেইলৰ জৰিয়তেহে কৰিব পাৰি; একাউণ্টৰ ভিতৰত ইয়াৰ বাবে কোনো নিয়ন্ত্ৰণ বৰ্তমান উপলব্ধ নহয়।',
      privacyGrievancePeriod: "আমি গোপনীয়তা-সম্পৰ্কীয় অভিযোগ যুক্তিসংগত সময়ৰ ভিতৰত স্বীকাৰ আৰু নিষ্পত্তি কৰিম। Digital Personal Data Protection Rules, 2025-ত অভিযোগৰ উত্তৰৰ সময়সীমা নব্বৈ দিনতকৈ অধিক হ'ব নোৱাৰিব বুলি নিৰ্ধাৰণ কৰা হৈছে। সেই বিধান প্ৰযোজ্য হ'লে আমি প্ৰযোজ্য আইনী সময়সীমা অনুসৰণ কৰিম।",
      privacyBoardAppeal: 'আমাৰ ওচৰত অভিযোগ দাখিল কৰাৰ পিছতো আপুনি সন্তুষ্ট নহ\'লে, প্ৰযোজ্য আইনৰ অধীনত উপলব্ধ প্ৰক্ৰিয়াৰে Data Protection Board of India-ৰ কাষ চাপিব পাৰে। বোৰ্ডৰ বিষয়ে তথ্য <a href="https://dpbi.gov.in/" target="_blank" rel="noopener">dpbi.gov.in</a>-ত উপলব্ধ। DPDP Act-ৰ সাধাৰণ অভিযোগ আৰু অনুসন্ধানৰ বিধানসমূহ ১৩ মে ২০২৭-ৰ পৰা কাৰ্যকৰী হোৱাৰ কথা নিৰ্ধাৰিত আছে; অভিযোগ দাখিল কৰাৰ সময়ত প্ৰযোজ্য প্ৰক্ৰিয়াৰ বাবে বোৰ্ডৰ চৰকাৰী ৱেবছাইট চাওক।',
      privacyS10Heading: "১০. শিশুৰ গোপনীয়তা আৰু বয়সৰ যোগ্যতা",
      privacyChildrenP1: "বৰ্তমানৰ প্ৰক্ৰিয়াৰে পঞ্জীয়ন কৰা একাউণ্ট কেৱল ১৮ বছৰ বা তাতকৈ অধিক বয়সৰ বুলি ঘোষণা কৰা ব্যক্তিৰ বাবে সীমিত। পঞ্জীয়নৰ সময়ত ব্যৱহাৰকাৰীয়ে দিয়া জন্ম তাৰিখ বেকএণ্ডে পৰীক্ষা কৰি ব্যৱহাৰকাৰীয়ে এই চৰ্ত পূৰণ কৰে নে নাই নিৰ্ধাৰণ কৰে। বৰ্তমানৰ প্ৰক্ৰিয়াত প্ৰাপ্তবয়স্ক হোৱাৰ স্ব-ঘোষণা, ইয়াৰ সংস্কৰণ আৰু গ্ৰহণৰ সময় ৰেকৰ্ড কৰা হয়; চৰকাৰী পৰিচয়-পত্ৰ বা আন স্বতন্ত্ৰ বয়স-পৰীক্ষাৰ উৎস ব্যৱহাৰ কৰি পৰিচয় স্বাধীনভাৱে পৰীক্ষা কৰা নহয়।",
      privacyChildrenP2: "বৰ্তমানৰ অতিথি বিনামূলীয়া টেষ্ট প্ৰক্ৰিয়াত নাম বিচৰা হয় আৰু ঐচ্ছিক WhatsApp/মোবাইল নম্বৰো বিচৰা হ'ব পাৰে, কিন্তু জন্ম তাৰিখ বিচৰা নহয় বা বয়স স্বতন্ত্ৰভাৱে পৰীক্ষা কৰা নহয়। সেয়েহে সেই প্ৰক্ৰিয়াৰ জৰিয়তে ৱেবছাইটে অতিথি ব্যৱহাৰকাৰীৰ বয়স নিশ্চিত কৰিব নোৱাৰে। এই সেৱা প্ৰাপ্তবয়স্ক ব্যৱহাৰকাৰীৰ বাবে নিৰ্ধাৰিত আৰু ১৮ বছৰৰ তলৰ ব্যক্তিয়ে ৱেবছাইটত একাউণ্ট সৃষ্টি বা ব্যক্তিগত তথ্য জমা দিয়া উচিত নহয়।",
      privacyChildrenP3: "বৰ্তমানৰ অতিথি প্ৰক্ৰিয়াত শিশুৰ বাবে পৰীক্ষাযোগ্য পিতৃ-মাতৃ বা অভিভাৱকৰ সন্মতিৰ ব্যৱস্থা নাই। শিশুৰ সৈতে জড়িত ব্যক্তিগত তথ্য জমা দিয়া হৈছে বুলি আমি জানিব পাৰিলে, পৰিস্থিতি পৰ্যালোচনা কৰি প্ৰযোজ্য আইনে য'ত প্ৰয়োজন কৰে তাত প্ৰক্ৰিয়াকৰণ বন্ধ বা সীমিত কৰা আৰু তথ্য মচি পেলোৱাৰ উপযুক্ত পদক্ষেপ গ্ৰহণ কৰিম, যদিহে আইনে সংৰক্ষণ বাধ্যতামূলক নকৰে।",
      privacyChildrenP4: "কোনো পিতৃ-মাতৃ বা আইনগত অভিভাৱকে যদি বিশ্বাস কৰে যে শিশুৱে PrepareKora-ৰ জৰিয়তে ব্যক্তিগত তথ্য জমা দিছে, তেন্তে ধাৰা ১৩-ত দিয়া ইমেইল ঠিকনাৰ জৰিয়তে আমাৰ সৈতে যোগাযোগ কৰিব পাৰে।",
      privacyS11Heading: "১১. তথ্যৰ সুৰক্ষা আৰু ব্যক্তিগত তথ্যৰ ভংগ",
      privacySecurityP1: "অনুমোদনহীন প্ৰৱেশ, প্ৰকাশ, পৰিৱৰ্তন, ক্ষতি বা অপব্যৱহাৰৰ পৰা ব্যক্তিগত তথ্য সুৰক্ষিত কৰিবলৈ আমি পদক্ষেপ গ্ৰহণ কৰোঁ। বৰ্তমানৰ সেৱাত ব্যৱহৃত ব্যৱস্থাসমূহৰ ভিতৰত একাউণ্ট প্ৰমাণীকৰণৰ বাবে Firebase Authentication, সুৰক্ষিত বেকএণ্ড কাৰ্যকলাপৰ বাবে ছাৰ্ভাৰ-ছাইড প্ৰমাণীকৰণ আৰু অনুমোদন নিয়ন্ত্ৰণ, সীমিত প্ৰশাসনিক কাৰ্যকলাপৰ বাবে প্ৰশাসকৰ allowlist আৰু ৱেবছাইট তথা সমৰ্থিত সেৱাৰ মাজত তথ্য প্ৰেৰণৰ বাবে HTTPS অন্তৰ্ভুক্ত।",
      privacySecurityP2: "প্ৰৱেশাধিকাৰৰ সীমা, ডেটাবেছৰ অনুমতি, সেৱা প্ৰদানকাৰীৰ ব্যৱস্থা, সুৰক্ষা নিৰীক্ষণ, বেকআপ আৰু তথ্য সংৰক্ষণৰ পদ্ধতিকে ধৰি আমাৰ কাৰিকৰী আৰু সাংগঠনিক সুৰক্ষা ব্যৱস্থা আমি নিয়মিত পৰ্যালোচনা কৰোঁ। প্ৰতিটো ধৰণৰ ৰেকৰ্ড সকলো সম্ভৱ সুৰক্ষা ব্যৱস্থাৰে সুৰক্ষিত বুলি আমি দাবী নকৰোঁ আৰু কোনো ৱেবছাইট, নেটৱৰ্ক বা সংৰক্ষণ ব্যৱস্থা সম্পূৰ্ণ সুৰক্ষিত হ'ব বুলি নিশ্চয়তা দিব নোৱাৰি।",
      privacySecurityP3: "ব্যক্তিগত তথ্যৰ ভংগৰ বিষয়ে আমি জানিব পাৰিলে, ঘটনাটো তদন্ত, নিয়ন্ত্ৰণ আৰু প্ৰভাৱ হ্ৰাস কৰিবলৈ উপযুক্ত পদক্ষেপ গ্ৰহণ কৰিম আৰু প্ৰযোজ্য আইন আৰু নিয়মে নিৰ্ধাৰণ কৰা ৰূপ আৰু সময়সীমাৰ ভিতৰত প্ৰভাৱিত ব্যক্তি আৰু সংশ্লিষ্ট কৰ্তৃপক্ষক জাননী প্ৰদান কৰিম।",
      privacySecurityP4: "আপোনাৰ একাউণ্টৰ পাছৱৰ্ড গোপন ৰাখক, শ্বেয়াৰ কৰা ডিভাইচ ব্যৱহাৰ কৰাৰ সময়ত ছাইন আউট কৰক, প্ৰমাণীকৰণ কোড আনৰ সৈতে শ্বেয়াৰ নকৰিব আৰু আপোনাৰ একাউণ্টত অনুমোদনহীন প্ৰৱেশৰ সন্দেহ হ'লে আমাৰ সৈতে যোগাযোগ কৰক।",
      privacyS12Heading: "১২. এই গোপনীয়তা নীতিত পৰিৱৰ্তন",
      privacyChangesP1: "ৱেবছাইট, ইয়াৰ সুবিধা, তথ্য-প্ৰক্ৰিয়াকৰণৰ কাৰ্যকলাপ, সেৱা প্ৰদানকাৰী বা প্ৰযোজ্য আইনী চৰ্ত সলনি হ'লে আমি এই গোপনীয়তা নীতি আপডেট কৰিব পাৰোঁ। শেহতীয়া কাৰ্যকৰী তাৰিখ আৰু আপডেটৰ তাৰিখ এই পৃষ্ঠাৰ আৰম্ভণিতে দেখুওৱা হ'ব। কোনো পৰিৱৰ্তনৰ বাবে প্ৰযোজ্য আইনৰ অধীনত নতুন জাননী বা সন্মতিৰ প্ৰয়োজন হ'লে, প্ৰভাৱিত প্ৰক্ৰিয়াকৰণ অব্যাহত ৰখাৰ আগতে আমি প্ৰয়োজনীয় পদক্ষেপ গ্ৰহণ কৰিম।",
      privacyChangesP2: "PrepareKora-ই ব্যক্তিগত তথ্য কেনেকৈ পৰিচালনা কৰে সেয়া বুজিবলৈ আপুনি এই পৃষ্ঠা সময়ে সময়ে পৰ্যালোচনা কৰা উচিত।",
      privacyS13Heading: "১৩. যোগাযোগ আৰু অভিযোগ নিষ্পত্তি",
      privacyContactIntro: "গোপনীয়তা সম্পৰ্কীয় প্ৰশ্ন, প্ৰৱেশাধিকাৰ বা সংশোধনৰ অনুৰোধ, সন্মতি প্ৰত্যাহাৰ, তথ্য মচি পেলোৱাৰ অনুৰোধ অথবা গোপনীয়তা-সম্পৰ্কীয় অভিযোগৰ বাবে যোগাযোগ কৰক:",
      privacyContactEmail: '<strong>ইমেইল:</strong> <a href="mailto:yadavwebdeveloper@gmail.com">yadavwebdeveloper@gmail.com</a>',
      privacyContactGrievance: "<strong>গোপনীয়তা আৰু অভিযোগৰ যোগাযোগ ব্যক্তি:</strong> Yadav Subba",
      privacyContactOperator: "<strong>পৰিচালক:</strong> Yadav Web Technologies, Yadav Subba-ই পৰিচালনা কৰা এটা অনিবন্ধিত ব্যৱসায়/প্ৰকল্পৰ নাম।",
      privacyContactInstructions: "আমাৰ সৈতে যোগাযোগ কৰাৰ সময়ত সম্ভৱ হ'লে আপোনাৰ একাউণ্টৰ সৈতে সংযুক্ত ইমেইল ঠিকনা ব্যৱহাৰ কৰক আৰু সংশ্লিষ্ট একাউণ্ট, টেষ্ট বা অনুৰোধ চিনাক্ত কৰিবলৈ পৰ্যাপ্ত তথ্য দিয়ক। পাছৱৰ্ড, OTP, UPI PIN বা আন সুৰক্ষা-সম্পৰ্কীয় তথ্য পঠিয়াব নালাগে।",
      privacyContactResponse: "আমি গোপনীয়তা-সম্পৰ্কীয় যোগাযোগসমূহ পৰ্যালোচনা কৰিম আৰু প্ৰযোজ্য আইনে নিৰ্ধাৰণ কৰা সময়সীমাৰ ভিতৰত উত্তৰ দিম। DPDP-ৰ অভিযোগৰ উত্তৰ-সম্পৰ্কীয় বিধান প্ৰযোজ্য হ'লে, উত্তৰৰ সময়সীমা নব্বৈ দিনতকৈ অধিক নহ'ব।",
      // TERMS OF SERVICE — ASSAMESE
      tosPageTitle: "সেৱাৰ চৰ্তাৱলী — PrepareKora",
      tosHeading: "সেৱাৰ চৰ্তাৱলী",
      tosIntro: "PrepareKora ব্যৱহাৰ কৰাৰ আগতে এই চৰ্তাৱলীসমূহ সাৱধানে পঢ়ক।",
      tosRelatedPages: 'সম্পৰ্কিত পৃষ্ঠা: <a href="disclaimer.html">অস্বীকৃতি</a> · <a href="privacy.html">গোপনীয়তা নীতি</a>',
      tosEffectiveLabel: "কাৰ্যকৰী হোৱাৰ তাৰিখ:", tosEffectiveDate: "৩০ নৱেম্বৰ ২০২৬", tosUpdatedLabel: "শেষবাৰৰ বাবে আপডেট কৰা হৈছে:", tosUpdatedDate: "৩০ নৱেম্বৰ ২০২৬",
      tosS1Heading: "১. গ্ৰহণযোগ্যতা",
      tosS1P1: 'এই সেৱাৰ চৰ্তাৱলীসমূহে PrepareKora ("ৱেবছাইট", "আমি", "আমাক" বা "আমাৰ")-ত আপোনাৰ প্ৰৱেশ আৰু ব্যৱহাৰ নিয়ন্ত্ৰণ কৰে। ৱেবছাইট ব্যৱহাৰ কৰি আপুনি এই চৰ্তাৱলী মানি চলিবলৈ সন্মত হয়। যদি আপুনি সন্মত নহয়, তেন্তে ৱেবছাইট ব্যৱহাৰ বন্ধ কৰিব লাগিব। পঞ্জীয়ন কৰা একাউণ্ট সৃষ্টি কৰাৰ সময়ত গ্ৰহণৰ বিকল্প দেখুওৱা হ\'লে আপুনি পৃথকভাৱে চৰ্তাৱলী গ্ৰহণ কৰাটো নিশ্চিত কৰিব লাগিব। এই চৰ্তাৱলী গ্ৰহণ কৰাটো আমাৰ <a href="privacy.html">গোপনীয়তা নীতি</a>-ত বৰ্ণনা কৰা ব্যক্তিগত তথ্য প্ৰক্ৰিয়াকৰণৰ সন্মতিৰ পৰা পৃথক। এই চৰ্তাৱলীয়ে প্ৰযোজ্য আইনৰ অধীনত উপলব্ধ কোনো অধিকাৰ বা সুৰক্ষা সলনি, সীমিত বা ত্যাগ নকৰে।',
      tosS2Heading: "২. সেৱাৰ প্ৰকৃতি",
      tosS2P1: "PrepareKora-ই অনলাইন মক টেষ্ট আৰু পৰীক্ষাৰ প্ৰস্তুতিৰ সামগ্ৰীৰ লগতে Premium প্ৰৱেশাধিকাৰ আৰু eBook-ৰ দৰে ঐচ্ছিক সেৱা প্ৰদান কৰে। প্ৰতিটো টেষ্টৰ উপলব্ধতা আৰু প্ৰৱেশৰ চৰ্ত মঞ্চৰ প্ৰশাসকসকলে নিয়ন্ত্ৰণ কৰে।",
      tosS2P2: "বিনামূলীয়া বুলি চিহ্নিত কৰা প্ৰকাশিত টেষ্টসমূহ উপলব্ধতা আৰু প্ৰযোজ্য টেষ্ট ছেটিংছৰ অধীনত একাউণ্ট সৃষ্টি নকৰাকৈ দিব পাৰি। টেষ্টৰ প্ৰৱেশাধিকাৰৰ সীমা সক্ৰিয় থাকিলে অতিথি ব্যৱহাৰকাৰীয়ে কেৱল বিনামূলীয়া বুলি চিহ্নিত টেষ্টহে দিব পাৰিব। পঞ্জীয়ন কৰা ব্যৱহাৰকাৰীয়েও দৈনিক কোটা ব্যৱহাৰ নকৰাকৈ উপলব্ধ বিনামূলীয়া টেষ্ট দিব পাৰে। Premium নথকা পঞ্জীয়ন কৰা ব্যৱহাৰকাৰীয়ে প্ৰশাসকে নিৰ্ধাৰণ কৰা দৈনিক কোটাৰ অধীনত সীমিত বা বিনামূলীয়া নহোৱা টেষ্ট দিব পাৰে। ভাৰতীয় মান সময় (IST) অনুসৰি মাজনিশা কোটা পুনৰ আৰম্ভ হয়। Premium ব্যৱহাৰকাৰীয়ে অনুমোদিত চাবস্ক্ৰিপচনৰ বৈধতাৰ সময়ত প্ৰযোজ্য দৈনিক কোটা অবিহনে যোগ্য সীমিত টেষ্টত প্ৰৱেশ কৰিব পাৰে।",
      tosS2P3: "টেষ্টৰ উপলব্ধতা, বিনামূলীয়া টেষ্টৰ নিৰ্ধাৰণ, দৈনিক কোটা, Premium প্লেন, প্লেনৰ নাম, মূল্য, সুবিধা আৰু বৈধতাৰ সময়সীমা সলনি হ'ব পাৰে। প্ৰযোজ্য প্ৰৱেশৰ চৰ্ত আৰু প্লেনৰ বিৱৰণ ৱেবছাইটত দেখুওৱা হ'ব অথবা অনুৰোধ কৰাৰ আগতে জনোৱা হ'ব। টেষ্ট বা Premium সুবিধাত প্ৰৱেশ সেই সময়ত প্ৰযোজ্য ছেটিংছ আৰু বৈধতাৰ অধীনত হ'ব।",
      tosS2P4: "Premium আৰু eBook-ৰ অনুৰোধ বৰ্তমান WhatsApp আৰু সংশ্লিষ্ট UPI/পেমেণ্ট সেৱাৰ জৰিয়তে হাতেকলমে পৰিচালনা কৰা হয়। আগতীয়াকৈ পূৰণ কৰা WhatsApp বাৰ্তা সৃষ্টি কৰিলেই অনুৰোধ পঠিওৱা, পেমেণ্ট কৰা বা সেৱা সক্ৰিয় কৰা নহয়। আপুনি নিজে বাৰ্তাটো পঠিয়াব লাগিব আৰু দিয়া পেমেণ্ট নিৰ্দেশনা অনুসৰণ কৰিব লাগিব। প্ৰশাসকে পেমেণ্ট পৰীক্ষা কৰি সংশ্লিষ্ট অনুৰোধ অনুমোদন কৰাৰ পিছতহে প্ৰৱেশাধিকাৰ প্ৰদান কৰা হয়। সক্ৰিয়কৰণত সময় লাগিব পাৰে আৰু ই তৎক্ষণাৎ হ'ব বুলি নিশ্চয়তা নাই।",
      tosS2P5: "উপলব্ধ হ'লে প্ৰদৰ্শিত eBook-ৰ নমুনা বা পূৰ্বদৰ্শন তথ্যৰ বাবে প্ৰদান কৰা হয়। eBook-ৰ পেমেণ্ট আৰু প্ৰৱেশাধিকাৰৰ নিৰ্দেশনা প্ৰযোজ্য অনুৰোধ প্ৰক্ৰিয়াৰ জৰিয়তে জনোৱা হ'ব। প্ৰযোজ্য আইনে ধন ঘূৰাই দিয়া বা আন প্ৰতিকাৰৰ দাবী নকৰিলে অথবা আমি স্পষ্টভাৱে অনুমোদন নকৰিলে, সাধাৰণতে পেমেণ্ট কৰাৰ পিছত ধন ঘূৰাই দিয়া নহয়।",
      tosS2P6: "PrepareKora-ত বৰ্তমান সংহত অনলাইন পেমেণ্ট গেটৱে নাই। উল্লেখ কৰা যোগাযোগ আৰু পেমেণ্ট পদ্ধতিৰ জৰিয়তে প্ৰদান কৰা তথ্য ব্যৱহাৰ কৰি পেমেণ্ট পৰীক্ষা হাতেকলমে কৰা হয়।",
      tosS3Heading: "৩. যোগ্যতা",
      tosS3P1: "PrepareKora ১৮ বছৰ বা তাতকৈ অধিক বয়সৰ প্ৰাপ্তবয়স্ক ব্যক্তিৰ বাবে নিৰ্ধাৰিত। একাউণ্ট সৃষ্টি বা অতিথি টেষ্ট সেৱা ব্যৱহাৰ কৰিবলৈ আপোনাৰ বয়স কমেও ১৮ বছৰ হ'ব লাগিব। ১৮ বছৰৰ তলৰ হ'লে আপুনি ৱেবছাইট ব্যৱহাৰ কৰিব নালাগে।",
      tosS3P2: "পঞ্জীয়ন কৰা একাউণ্ট সৃষ্টি কৰাৰ সময়ত আপুনি জন্ম তাৰিখ দিব লাগিব আৰু পৃথকভাৱে ঘোষণা কৰিব লাগিব যে আপোনাৰ বয়স ১৮ বছৰ বা তাতকৈ অধিক। আপুনি দিয়া জন্ম তাৰিখ ব্যৱস্থাই পৰীক্ষা কৰে আৰু ঘোষণা চেকবক্স বাছনি কৰা থাকিলেও গণনা কৰা বয়স ১৮ বছৰৰ তলৰ হ'লে একাউণ্ট সৃষ্টি বন্ধ কৰে। এই যোগ্যতা পৰীক্ষাৰ বাবেহে জন্ম তাৰিখ ব্যৱহাৰ কৰা হয় আৰু বৰ্তমানৰ পঞ্জীয়ন প্ৰক্ৰিয়াত ই নতুন PrepareKora ছাত্ৰ-প্ৰ'ফাইল বা প্ৰাপ্তবয়স্ক ঘোষণাৰ ৰেকৰ্ডত সংৰক্ষণ কৰা নহয়। ব্যৱস্থাই প্ৰাপ্তবয়স্ক হোৱাৰ স্ব-ঘোষণা, ইয়াৰ সংস্কৰণ আৰু গ্ৰহণৰ সময় ৰেকৰ্ড কৰে। এয়া স্ব-ঘোষণাৰ প্ৰক্ৰিয়া, স্বতন্ত্ৰ পৰিচয় পৰীক্ষা নহয়।",
      tosS3P3: "অতিথি ব্যৱহাৰকাৰীৰো বয়স কমেও ১৮ বছৰ হ'ব লাগিব। অৱশ্যে বৰ্তমানৰ অতিথি টেষ্ট প্ৰক্ৰিয়াত জন্ম তাৰিখ সংগ্ৰহ কৰা নহয় বা ব্যৱহাৰকাৰীৰ বয়স স্বতন্ত্ৰভাৱে পৰীক্ষা কৰা নহয়। অতিথি টেষ্ট সেৱা ব্যৱহাৰ কৰি আপুনি ঘোষণা কৰে যে আপুনি ১৮+ বয়সৰ যোগ্যতা পূৰণ কৰে।",
      tosS3P4: "একাউণ্ট সৃষ্টি বা তথ্য জমা দিয়াৰ সময়ত আপুনি সঠিক আৰু সত্য তথ্য প্ৰদান কৰিব লাগিব। পঞ্জীয়ন কৰা ব্যৱহাৰকাৰীয়ে বৰ্তমান Student Dashboard → Settings-ৰ জৰিয়তে নিজৰ নাম আৰু মোবাইল/WhatsApp নম্বৰ আপডেট কৰিব পাৰে। Dashboard-ৰ জৰিয়তে ইমেইল ঠিকনা সলনি কৰা আৰু জন্ম তাৰিখ সম্পাদনা কৰা বৰ্তমান সমৰ্থিত নহয়।",
      tosS4Heading: "৪. ব্যৱহাৰকাৰীৰ দায়িত্ব",
      tosS4Item1: "অতিথি ব্যৱহাৰকাৰীয়ে উপলব্ধ টেষ্ট আৰম্ভ কৰাৰ আগতে এটা নাম দিব লাগিব। নামটো ব্যৱহাৰকাৰীয়ে নিজে দিয়ে আৰু ইয়াক স্বতন্ত্ৰভাৱে পৰীক্ষা কৰা নহয়। ফলাফলত দিয়া নামটো ব্যৱহাৰ কৰা হয়। ক্ষেত্ৰখন দেখুওৱা হ'লে WhatsApp/মোবাইল নম্বৰ দিয়া ঐচ্ছিক।",
      tosS4Item2: "একাউণ্টত ছাইন-ইনৰ প্ৰয়োজন হ'লে আপুনি নিজৰ পঞ্জীয়ন কৰা একাউণ্ট ব্যৱহাৰ কৰিব লাগিব। পাছৱৰ্ড আৰু প্ৰমাণীকৰণৰ তথ্য গোপন ৰাখিব লাগিব আৰু আন ব্যক্তিৰ সৈতে একাউণ্ট শ্বেয়াৰ কৰিব নালাগে।",
      tosS4Item3: "আপুনি সঠিক তথ্য দিব লাগিব আৰু আন ব্যক্তিৰ ছদ্মবেশ ধাৰণ কৰিব নালাগে অথবা অনুমতি অবিহনে আন ব্যক্তিৰ ব্যক্তিগত তথ্য বা একাউণ্ট ব্যৱহাৰ কৰিব নালাগে।",
      tosS4Item4: "আপুনি প্ৰতাৰণা, টেষ্টৰ ফলাফলত হেৰফেৰ, টেষ্ট জমাত হস্তক্ষেপ, দৈনিক কোটা অতিক্ৰম বা প্ৰৱেশাধিকাৰৰ সীমা আৰু সুৰক্ষা নিয়ন্ত্ৰণ অতিক্ৰম কৰাৰ চেষ্টা কৰিব নালাগে।",
      tosS4Item5: "আপুনি ৱেবছাইট, ইয়াৰ API, ডেটাবেছ, একাউণ্ট বা প্ৰশাসনিক ব্যৱস্থাত বিঘিনি ঘটাব, ক্ষতি কৰিব, অত্যধিক বোজা দিব বা অনুমোদনহীন প্ৰৱেশৰ চেষ্টা কৰিব নালাগে।",
      tosS4Item6: "আপুনি কোনো অবৈধ উদ্দেশ্যত বা আন ব্যক্তিৰ অধিকাৰ উলংঘা কৰা ধৰণে ৱেবছাইট ব্যৱহাৰ কৰিব নালাগে।",
      tosS4Item7: "ৱেবছাইট বা ইয়াৰ ব্যৱহাৰকাৰীৰ ক্ষতি বা বিঘিনি ঘটাব পৰা ক্ষতিকাৰক ক'ড, ফাইল বা বিষয়বস্তু আপলোড, পঠিওৱা বা প্ৰেৰণ কৰিব নালাগে।",
      tosS5Heading: "৫. টেষ্টত বাধা আৰু সততা নীতি",
      tosS5P1: "মক টেষ্টৰ সততা বজাই ৰখাত সহায় কৰিবলৈ, কোনো অংশগ্ৰহণকাৰীয়ে ব্ৰাউজাৰৰ টেব সলনি কৰিলে, ব্ৰাউজাৰ মিনিমাইজ কৰিলে বা টেষ্টৰ স্ক্ৰীন এৰি গ'লে PrepareKora-ই টেষ্ট-ছেছনৰ নিয়ন্ত্ৰণ প্ৰয়োগ কৰিব পাৰে। নিৰ্ধাৰিত টেষ্ট ছেটিংছৰ ওপৰত নিৰ্ভৰ কৰি এনে বাধা ৰেকৰ্ড কৰা হ'ব পাৰে আৰু ইয়াৰ ফলত সতৰ্কবাণী, প্ৰচেষ্টা বন্ধ কৰা বা টেষ্ট পুনৰ দিয়াত সাময়িক নিষেধাজ্ঞা আৰোপ হ'ব পাৰে।",
      tosS5P2: "অনুমোদিত বাধাৰ সংখ্যা আৰু প্ৰযোজ্য অপেক্ষাৰ সময় প্ৰশাসকে নিৰ্ধাৰণ কৰিব পাৰে আৰু সলনি হ'ব পাৰে। প্ৰযোজ্য সতৰ্কবাণী বা নিষেধাজ্ঞা টেষ্ট ব্যৱস্থাই প্ৰয়োগ কৰিব। আপুনি এই নিয়ন্ত্ৰণসমূহ অতিক্ৰম বা বাধাগ্ৰস্ত কৰাৰ চেষ্টা কৰিব নালাগে।",
      tosS5P3: "এই নিয়ন্ত্ৰণসমূহৰ উদ্দেশ্য হৈছে ন্যায্য টেষ্ট অংশগ্ৰহণত সহায় কৰা। ইয়াৰ দ্বাৰা প্ৰতাৰণা বা সকলো ধৰণৰ অসদাচৰণ ধৰা পৰিব বুলি নিশ্চয়তা দিয়া নহয়।",
      tosS6Heading: "৬. টেষ্টৰ বিষয়বস্তু আৰু প্ৰশাসন",
      tosS6P1: "PrepareKora-ত উপলব্ধ মক টেষ্ট, প্ৰশ্ন, উত্তৰৰ বিকল্প আৰু সংশ্লিষ্ট টেষ্টৰ সামগ্ৰী মঞ্চৰ অনুমোদিত প্ৰশাসকসকলে সৃষ্টি, নিৰ্বাচন, আপলোড আৰু পৰিচালনা কৰে। PrepareKora-ত বৰ্তমান ছাত্ৰ-ছাত্ৰীৰ তথ্যত পৃথক প্ৰৱেশাধিকাৰ থকা স্বতন্ত্ৰ শিক্ষক-প্ৰকাশক ব্যৱস্থা নাই।",
      tosS6P2: "টেষ্টৰ সামগ্ৰী অনুশীলন আৰু শিক্ষামূলক প্ৰস্তুতিৰ বাবে প্ৰদান কৰা হয়। উপযোগী আৰু শুদ্ধ বিষয়বস্তু প্ৰদান কৰিবলৈ আমি চেষ্টা কৰোঁ যদিও প্ৰশ্ন, উত্তৰসূচী, ব্যাখ্যা আৰু আন সামগ্ৰীত ভুল, অস্পষ্টতা বা পুৰণি তথ্য থাকিব পাৰে। প্ৰতিযোগিতামূলক পৰীক্ষা বা আন গুৰুত্বপূৰ্ণ সিদ্ধান্তৰ বাবে নিৰ্ভৰ কৰাৰ আগতে নিৰ্ভৰযোগ্য উৎসৰ জৰিয়তে গুৰুত্বপূৰ্ণ তথ্য পৰীক্ষা কৰিব।",
      tosS6P3: "মক টেষ্টৰ নম্বৰ সেই নিৰ্দিষ্ট টেষ্টত আপোনাৰ প্ৰদৰ্শনৰ এটা সূচক। ই প্ৰকৃত পৰীক্ষাত সফলতা, বাছনি, যোগ্যতা, চাকৰি বা কোনো নিৰ্দিষ্ট ফলাফলৰ নিশ্চয়তা নিদিয়ে।",
      tosS6P4: "প্ৰশাসকে টেষ্ট প্ৰকাশ, আপডেট, অপ্ৰকাশ বা মচি পেলাব পাৰে। কোনো নিৰ্দিষ্ট টেষ্ট বা ইয়াৰ বিষয়বস্তু স্থায়ীভাৱে উপলব্ধ থাকিব বুলি নিশ্চয়তা নাই।",
      tosS7Heading: "৭. বৌদ্ধিক সম্পত্তি",
      tosS7P1: "ৱেবছাইটৰ ডিজাইন, ছফ্টৱেৰ, ক'ড, বিন্যাস, গ্ৰাফিক্স আৰু ব্ৰেণ্ডিং PrepareKora আৰু Yadav Web Technologies-এ বিকাশ বা ব্যৱহাৰ কৰে, সংশ্লিষ্ট মালিকৰ অধিকাৰ আৰু প্ৰযোজ্য অনুজ্ঞাপত্ৰৰ অধীনত। টেষ্টৰ প্ৰশ্ন আৰু সংশ্লিষ্ট সামগ্ৰী অনুমোদিত মঞ্চৰ প্ৰশাসকসকলে পৰিচালনা কৰে, য'ত প্ৰযোজ্য তৃতীয় পক্ষৰ অধিকাৰ বা অনুজ্ঞাপত্ৰ মানি চলা হয়।",
      tosS7P2: "আপুনি নিজৰ বৈধ, ব্যক্তিগত আৰু শিক্ষামূলক প্ৰস্তুতিৰ বাবে ৱেবছাইট আৰু ইয়াৰ টেষ্টৰ সামগ্ৰী ব্যৱহাৰ কৰিব পাৰে। প্ৰাসংগিক অধিকাৰধাৰীৰ অনুমতি অবিহনে সুৰক্ষিত ৱেবছাইট বা টেষ্টৰ বিষয়বস্তু কপি, পৰিৱৰ্তন, আহৰণ, পুনৰ বিতৰণ, বাণিজ্যিকভাৱে ব্যৱহাৰ, ৰাজহুৱাভাৱে পুনৰ প্ৰকাশ বা অননুমোদিত ৰূপান্তৰিত সামগ্ৰী সৃষ্টি কৰিব নালাগে, যদিহে প্ৰযোজ্য আইনে অনুমতি নিদিয়ে।",
      tosS7P3: "এই শাখাৰ কোনো কথাই আপোনাৰ ব্যক্তিগত তথ্যৰ মালিকানা হস্তান্তৰ নকৰে বা প্ৰযোজ্য আইনৰ অধীনত আপোনাৰ কোনো অধিকাৰ আঁতৰাই নিদিয়ে।",
      tosS8Heading: "৮. AI-ৰ দ্বাৰা সৃষ্টি কৰা সুবিধা আৰু অনুবাদ",
      tosS8P1: "টেষ্টৰ ফলাফলৰ পিছৰ কিছুমান ব্যাখ্যা আৰু টেষ্টৰ সময়ৰ ইংগিত ৱেবছাইটৰ বেকএণ্ডৰ জৰিয়তে সংযোগ কৰা AI সেৱা ব্যৱহাৰ কৰি সৃষ্টি কৰা হ'ব পাৰে। উত্তৰ সৃষ্টি কৰিবলৈ প্ৰাসংগিক প্ৰশ্নৰ লিখনী, উত্তৰৰ বিকল্প আৰু প্ৰয়োজনীয় উত্তৰৰ প্ৰসংগ বাহ্যিক সেৱাই প্ৰক্ৰিয়াকৰণ কৰিব পাৰে। অনুবাদৰ বাবে দিয়া লিখনীও বেকএণ্ডৰ জৰিয়তে সংযোগ কৰা অনুবাদ সেৱালৈ পঠিওৱা হ'ব পাৰে।",
      tosS8P2: 'AI ব্যাখ্যা বা ইংগিতৰ বাবে পঠিওৱা প্ৰশ্ন-উত্তৰৰ prompt-ত আপোনাৰ নাম, ইমেইল ঠিকনা, WhatsApp নম্বৰ বা জন্ম তাৰিখ অন্তৰ্ভুক্ত কৰাৰ PrepareKora-ৰ উদ্দেশ্য নাই। বৰ্তমানৰ বিন্যাস অনুসৰি AI prompt আৰু সৃষ্টি কৰা ব্যাখ্যাৰ উত্তৰ PrepareKora Firebase Realtime Database-ত সংৰক্ষণ কৰা নহয়। বাহ্যিক AI আৰু অনুবাদ সেৱা প্ৰদানকাৰীয়ে নিজৰ চৰ্তাৱলী আৰু নীতি অনুসৰি তথ্য প্ৰক্ৰিয়াকৰণ আৰু সংৰক্ষণ কৰিব পাৰে। অধিক বিৱৰণ <a href="privacy.html">গোপনীয়তা নীতি</a>-ত দিয়া হৈছে।',
      tosS8P3: "AI-ৰ দ্বাৰা সৃষ্টি কৰা ব্যাখ্যা, ইংগিত আৰু অনুবাদ শিক্ষণৰ সহায়ক হিচাপে প্ৰদান কৰা হয়। ইয়াত ভুল, বাদ পৰা তথ্য বা বিভ্ৰান্তিকৰ তথ্য থাকিব পাৰে আৰু ইয়াক চৰকাৰী পৰীক্ষা-নিৰ্দেশনা, পেছাদাৰী পৰামৰ্শ বা নিশ্চিতভাৱে শুদ্ধ উত্তৰসূচী হিচাপে গ্ৰহণ কৰিব নালাগে। নিৰ্ভৰ কৰাৰ আগতে গুৰুত্বপূৰ্ণ তথ্য নিজে পৰীক্ষা কৰাৰ দায়িত্ব আপোনাৰ।",
      tosS9Heading: "৯. উপলব্ধতা আৰু কোনো ৱাৰেণ্টি নাই",
      tosS9P1: 'প্ৰযোজ্য আইনৰ অধীনত ৱেবছাইট আৰু ইয়াৰ সুবিধাসমূহ "যেনেকৈ আছে" আৰু "যেনেকৈ উপলব্ধ" ভিত্তিত প্ৰদান কৰা হয়। নিৰ্ভৰযোগ্য প্ৰৱেশাধিকাৰ বজাই ৰাখিবলৈ আমি চেষ্টা কৰোঁ, কিন্তু বাধাহীন, ভুলমুক্ত বা নিৰবচ্ছিন্ন উপলব্ধতাৰ নিশ্চয়তা নিদিওঁ। ৰক্ষণাবেক্ষণ, কাৰিকৰী সমস্যা, নেটৱৰ্ক বিফলতা, সেৱা প্ৰদানকাৰীৰ বন্ধ, সুৰক্ষা ঘটনা বা আমাৰ যুক্তিসংগত নিয়ন্ত্ৰণৰ বাহিৰৰ আন পৰিস্থিতিয়ে প্ৰৱেশাধিকাৰত প্ৰভাৱ পেলাব পাৰে।',
      tosS9P2: "প্ৰতিটো টেষ্ট, প্ৰশ্ন, বিকল্প, উত্তৰ, নম্বৰ, ইংগিত, AI-ৰ ব্যাখ্যা বা অনুবাদ শুদ্ধ, সম্পূৰ্ণ, শেহতীয়া বা কোনো নিৰ্দিষ্ট পৰীক্ষা বা উদ্দেশ্যৰ বাবে উপযুক্ত হ'ব বুলি আমি নিশ্চয়তা নিদিওঁ।",
      tosS9P3: "এই চৰ্তাৱলীৰ কোনো কথাই প্ৰযোজ্য আইনৰ অধীনত আইনসন্মতভাৱে বাদ বা সীমিত কৰিব নোৱাৰা কোনো বিধিগত নিশ্চয়তা, গ্ৰাহকৰ অধিকাৰ, প্ৰতিকাৰ বা আইনী সুৰক্ষা বাদ নিদিয়ে।",
      tosS10Heading: "১০. দায়বদ্ধতাৰ সীমাবদ্ধতা",
      tosS10P1: "প্ৰযোজ্য আইনে অনুমতি দিয়া সৰ্বাধিক পৰিসৰলৈকে, ৱেবছাইট ব্যৱহাৰৰ ফলত হোৱা পৰোক্ষ, আকস্মিক বা পৰিণামজনিত ক্ষতিৰ বাবে PrepareKora আৰু ইয়াৰ পৰিচালক দায়ী নহ'ব; ইয়াৰ ভিতৰত অনুশীলনী টেষ্টৰ বিষয়বস্তু, AI-ৰ ইংগিত বা ব্যাখ্যা, অনুবাদ, টেষ্টৰ নম্বৰ, নেটৱৰ্ক বিঘিনি বা পৰীক্ষাৰ ফলাফলৰ ওপৰত নিৰ্ভৰ কৰাৰ ফলত হোৱা ক্ষতি অন্তৰ্ভুক্ত।",
      tosS10P2: "আইনে এনে বাদ বা সীমাবদ্ধতা নিষিদ্ধ কৰা ক্ষেত্ৰত এই সীমাবদ্ধতাই দায়বদ্ধতা বাদ বা সীমিত নকৰে। ই আপোনাৰ বিধিগত গ্ৰাহকৰ অধিকাৰ, গোপনীয়তাৰ অধিকাৰ, প্ৰতিকাৰ বা আইন অনুসৰি বাদ দিব নোৱাৰা আন কোনো সুৰক্ষা সীমিত নকৰে।",
      tosS11Heading: "১১. একাউণ্টৰ সুৰক্ষা, স্থগিতকৰণ আৰু সমাপ্তি",
      tosS11P1: "আপোনাৰ একাউণ্টৰ প্ৰমাণপত্ৰ গোপন ৰখা আৰু অনুমোদনহীন প্ৰৱেশ ৰোধ কৰিবলৈ যুক্তিসংগত পদক্ষেপ লোৱাৰ দায়িত্ব আপোনাৰ। কোনোবাই আপোনাৰ অনুমতি অবিহনে একাউণ্টত প্ৰৱেশ বা ব্যৱহাৰ কৰা বুলি সন্দেহ হ'লে আমাক জনাওক।",
      tosS11P2: "কোনো ব্যৱহাৰকাৰীয়ে এই চৰ্তাৱলী উলংঘা কৰিছে, অনুমোদনহীন প্ৰৱেশৰ চেষ্টা কৰিছে, ৱেবছাইটৰ অপব্যৱহাৰ কৰিছে, টেষ্টৰ সততা বা ৱেবছাইটৰ সুৰক্ষাত হস্তক্ষেপ কৰিছে বুলি যুক্তিসংগতভাৱে বিশ্বাস কৰিলে অথবা আইনে প্ৰয়োজন কৰিলে আমি প্ৰৱেশাধিকাৰ সীমিত, স্থগিত বা সমাপ্ত কৰিব পাৰোঁ। যুক্তিসংগতভাৱে সম্ভৱ হ'লে, গ্ৰহণ কৰা নিষেধাজ্ঞা বা পদক্ষেপৰ বিষয়ে তথ্য দিব পাৰোঁ। যিকোনো পদক্ষেপ প্ৰযোজ্য আইনী চৰ্ত আৰু উপলব্ধ প্ৰতিকাৰৰ অধীনত থাকিব।",
      tosS11P3: 'পঞ্জীয়ন কৰা ব্যৱহাৰকাৰীয়ে Student Dashboard → Settings → Danger Zone → Delete Account-লৈ গৈ বৰ্তমানৰ পাছৱৰ্ড দি আৰু কাৰ্যটো নিশ্চিত কৰি স্বেচ্ছাই একাউণ্ট মচি পেলাব পাৰে। একাউণ্ট মচাৰ প্ৰক্ৰিয়াৰ জৰিয়তে Firebase Authentication একাউণ্ট আৰু একাউণ্টৰ সৈতে জড়িত ব্যক্তিগত তথ্য মচি পেলোৱা হয়। <a href="privacy.html">গোপনীয়তা নীতি</a>-ত ব্যাখ্যা কৰা অনুসৰি কিছুমান টেষ্ট জমা চিনাক্তকৰণমুক্ত ৰূপত অথবা আইনী সংৰক্ষণৰ উদ্দেশ্যে ৰাখিব পাৰে।',
      tosS11P4: "একাউণ্ট মচি পেলালে ইতিমধ্যে কৰা পেমেণ্ট স্বয়ংক্ৰিয়ভাৱে বাতিল, ওলোটা বা ঘূৰাই দিয়া নহয়; WhatsApp বা পেমেণ্ট সেৱা প্ৰদানকাৰীয়ে স্বতন্ত্ৰভাৱে ৰখা তথ্য আঁতৰোৱা নহয়; আৰু PrepareKora-ৰ বাহিৰত ইতিমধ্যে ডাউনলোড বা শ্বেয়াৰ কৰা কপি মচি নাযায়। প্ৰযোজ্য গোপনীয়তাৰ অধিকাৰ আৰু বিধিগত প্ৰতিকাৰ অক্ষুণ্ণ থাকিব।",
      tosS12Heading: "১২. এই চৰ্তাৱলীত পৰিৱৰ্তন",
      tosS12P1: "ৱেবছাইট, ইয়াৰ সুবিধা, সেৱা বা প্ৰযোজ্য আইনী চৰ্ত সলনি হ'লে আমি এই চৰ্তাৱলী সংশোধন কৰিব পাৰোঁ। সংশোধিত সংস্কৰণ এই পৃষ্ঠাত আপডেট কৰা কাৰ্যকৰী তাৰিখ আৰু শেষ আপডেটৰ তাৰিখসহ প্ৰকাশ কৰা হ'ব।",
      tosS12P2: "প্ৰযোজ্য আইনে কোনো গুৰুত্বপূৰ্ণ পৰিৱৰ্তনৰ বাবে নতুন জাননী বা স্পষ্ট গ্ৰহণৰ প্ৰয়োজন কৰিলে, প্ৰভাৱিত সেৱাৰ বাবে সংশোধিত চৰ্তাৱলীৰ ওপৰত নিৰ্ভৰ কৰাৰ আগতে আমি প্ৰয়োজনীয় পদক্ষেপ গ্ৰহণ কৰিম। এই চৰ্তাৱলীৰ পৰিৱৰ্তনে আপোনাৰ বিধিগত অধিকাৰ হ্ৰাস নকৰে।",
      tosS12P3: "PrepareKora ব্যৱহাৰ নিয়ন্ত্ৰণ কৰা চৰ্তসমূহৰ বিষয়ে অৱগত থাকিবলৈ আপুনি এই পৃষ্ঠা সময়ে সময়ে পৰ্যালোচনা কৰা উচিত।",
      tosS13Heading: "১৩. প্ৰযোজ্য আইন আৰু ন্যায়িক ক্ষেত্ৰাধিকাৰ",
      tosS13P1: "এই চৰ্তাৱলী ভাৰতৰ আইনৰ অধীনত পৰিচালিত হয়। প্ৰযোজ্য আইনৰ অধীনত, ৱেবছাইট-সম্পৰ্কীয় বিবাদ অসমৰ ন্যায়িক ক্ষেত্ৰাধিকাৰ থকা আদালতে শুনানি গ্ৰহণ কৰিব পাৰে।",
      tosS13P2: "এই দফাৰ কোনো কথাই প্ৰযোজ্য আইনৰ অধীনত ক্ষেত্ৰাধিকাৰ থকা গ্ৰাহক আয়োগ, নিয়ন্ত্ৰক কৰ্তৃপক্ষ, আদালত বা আন মঞ্চৰ কাষ চাপিবলৈ আপোনাৰ অধিকাৰ সীমিত নকৰে। ইয়াৰ দ্বাৰা প্ৰযোজ্য তথ্য-সুৰক্ষা আইনৰ অধীনত উপলব্ধ কোনো গোপনীয়তা-সম্পৰ্কীয় অভিযোগ, আপত্তি বা প্ৰতিকাৰো সীমিত নহয়।",
      tosS14Heading: "১৪. যোগাযোগ",
      tosS14P1: "এই চৰ্তাৱলী, Premium বা eBook-ৰ অনুৰোধ, একাউণ্টৰ প্ৰৱেশাধিকাৰ বা ৱেবছাইট-সম্পৰ্কীয় বিষয়ত প্ৰশ্ন থাকিলে যোগাযোগ কৰক:",
      tosContactEmail: '<strong>ইমেইল:</strong> <a href="mailto:yadavwebdeveloper@gmail.com">yadavwebdeveloper@gmail.com</a>',
      tosContactOperator: "<strong>পৰিচালক:</strong> Yadav Subba",
      tosContactProject: "<strong>প্ৰকল্প / ব্যৱসায়ৰ নাম:</strong> PrepareKora · Yadav Web Technologies (বৰ্তমান অনিবন্ধিত ষ্টাৰ্টআপ/ব্যৱসায়ৰ নাম)।",
      tosS14P2: 'ব্যক্তিগত তথ্য-সম্পৰ্কীয় অনুৰোধ, সন্মতি প্ৰত্যাহাৰ বা অভিযোগৰ বাবে প্ৰযোজ্য যোগাযোগ পদ্ধতিৰ বিষয়ে <a href="privacy.html">গোপনীয়তা নীতি</a> চাওক।',
      
      // DISCLAIMER PAGE — ASSAMESE
      disclaimerPageTitle: "অস্বীকৃতি — PrepareKora",
      disclaimerHeading: "অস্বীকৃতি",
      disclaimerIntro: "পৰীক্ষাৰ অনুশীলন, শিক্ষামূলক বিষয়বস্তু আৰু PrepareKora ব্যৱহাৰৰ বিষয়ে গুৰুত্বপূৰ্ণ তথ্য।",
      disclaimerRelatedPages: 'সম্পৰ্কিত পৃষ্ঠা: <a href="terms.html">সেৱাৰ চৰ্তাৱলী</a> · <a href="privacy.html">গোপনীয়তা নীতি</a>',
      disclaimerEffectiveLabel: "কাৰ্যকৰী হোৱাৰ তাৰিখ:", disclaimerEffectiveDate: "৩০ নৱেম্বৰ ২০২৬", disclaimerUpdatedLabel: "শেষবাৰৰ বাবে আপডেট কৰা হৈছে:", disclaimerUpdatedDate: "৩০ নৱেম্বৰ ২০২৬",
      disclaimerS1Heading: "১. কেৱল শিক্ষামূলক উদ্দেশ্যৰ বাবে",
      disclaimerS1P1: "PrepareKora-ই পৰীক্ষাৰ প্ৰস্তুতিত সহায় কৰিবলৈ মক টেষ্ট, অনুশীলনী প্ৰশ্ন, অধ্যয়ন সামগ্ৰী, অনুবাদ আৰু ইয়াৰ সৈতে জড়িত শিক্ষণ সুবিধা প্ৰদান কৰে। সকলো সামগ্ৰী কেৱল সাধাৰণ শিক্ষামূলক আৰু অনুশীলনৰ উদ্দেশ্যে প্ৰদান কৰা হয়। এইবোৰ চৰকাৰী পৰীক্ষাৰ জাননী, নিৰ্ধাৰিত পাঠ্যক্ৰম, পাঠ্যপুথি, পেছাদাৰী প্ৰশিক্ষণ অথবা সংশ্লিষ্ট নিযুক্তি বা পৰীক্ষা কৰ্তৃপক্ষই জাৰি কৰা নিৰ্দেশনাৰ বিকল্প নহয়। এই ৱেবছাইট ব্যৱহাৰ কৰিলে শৈক্ষিক, পৰীক্ষা বা কৰ্মসংস্থাপন সম্পৰ্কীয় সফলতাৰ কোনো নিশ্চয়তা সৃষ্টি নহয়।",
      disclaimerS2Heading: "২. চৰকাৰৰ সৈতে কোনো সম্পৰ্ক বা অনুমোদন নাই",
      disclaimerS2P1: "PrepareKora হৈছে Yadav Subba-ই PrepareKora প্ৰকল্পৰ নামত পৰিচালনা কৰা এটা স্বতন্ত্ৰ পৰীক্ষা-প্ৰস্তুতি মঞ্চ। ইয়াৰ মালিকানা বা পৰিচালনা ভাৰত চৰকাৰ, অসম চৰকাৰ, অথবা কোনো নিযুক্তি ব'ৰ্ড, পৰীক্ষা কৰ্তৃপক্ষ, আৰক্ষী বিভাগ, কৰ্মচাৰী বাছনি সংস্থা, ৰে'লৱে কৰ্তৃপক্ষ বা আন কোনো চৰকাৰী সংস্থাৰ অধীনত নহয়। এই মঞ্চ কোনো এনে সংস্থাৰ দ্বাৰা অনুমোদিত, পৃষ্ঠপোষকতাপ্ৰাপ্ত, সংযুক্ত বা সমৰ্থিত নহয়। পৰীক্ষা, বিভাগ আৰু কৰ্তৃপক্ষৰ নাম কেৱল কোনবোৰ পৰীক্ষাৰ বাবে অনুশীলনী সামগ্ৰী প্ৰাসংগিক হ'ব পাৰে সেয়া চিনাক্ত কৰিবলৈ ব্যৱহাৰ কৰা হয়। যিকোনো চৰকাৰী নাম, চিহ্ন, ল'গ' বা ট্ৰেডমাৰ্কৰ অধিকাৰ সংশ্লিষ্ট মালিকৰ। এইবোৰৰ উল্লেখ বা উপস্থিতিয়ে PrepareKora-ৰ সৈতে কোনো চৰকাৰী সম্পৰ্ক থকাৰ ইংগিত নিদিয়ে।",
      disclaimerS3Heading: "৩. চৰকাৰী জাননী আৰু পৰীক্ষা সম্পৰ্কীয় তথ্য",
      disclaimerS3P1: "পৰীক্ষাৰ তাৰিখ, যোগ্যতাৰ চৰ্ত, খালী পদ, আবেদন প্ৰক্ৰিয়া, পাঠ্যক্ৰম, বাছনিৰ পৰ্যায়, পৰীক্ষাৰ আৰ্হি আৰু নিযুক্তি সম্পৰ্কীয় বিৱৰণ আগতীয়া জাননী নিদিয়াকৈ সলনি হ'ব পাৰে। আমি উপযোগী অনুশীলনী তথ্য প্ৰদান কৰিবলৈ যুক্তিসংগত প্ৰচেষ্টা কৰোঁ, কিন্তু সকলো তথ্য সম্পূৰ্ণ, শেহতীয়া বা ভুলমুক্ত হোৱাৰ নিশ্চয়তা নিদিওঁ। আবেদন, পেমেণ্ট বা আন কোনো গুৰুত্বপূৰ্ণ সিদ্ধান্ত লোৱাৰ আগতে সংশ্লিষ্ট পৰীক্ষা বা নিযুক্তি কৰ্তৃপক্ষৰ চৰকাৰী ৱেবছাইট, জাননী বা যোগাযোগৰ পৰা গুৰুত্বপূৰ্ণ তথ্য সদায় পোনপটীয়াকৈ পৰীক্ষা কৰিব।",
      disclaimerS4Heading: "৪. প্ৰশ্ন, উত্তৰ আৰু অধ্যয়ন সামগ্ৰী",
      disclaimerS4P1: "PrepareKora-ত উপলব্ধ টেষ্ট, প্ৰশ্ন, উত্তৰৰ বিকল্প, উত্তৰসূচী আৰু অধ্যয়ন সামগ্ৰী মঞ্চৰ অনুমোদিত প্ৰশাসকসকলে প্ৰস্তুত, নিৰ্বাচন আৰু পৰিচালনা কৰে। আমি এই সামগ্ৰীসমূহ পৰ্যালোচনা আৰু উন্নত কৰাৰ প্ৰচেষ্টা কৰোঁ, কিন্তু প্ৰশ্ন, বিকল্প, উত্তৰ, ব্যাখ্যা, অনুবাদ বা তথ্যসূত্ৰত ভুল, অস্পষ্টতা, বাদ পৰা তথ্য অথবা পুৰণি তথ্য থাকিব পাৰে। প্ৰয়োজন অনুসৰি বিষয়বস্তু সংশোধন, আপডেট, প্ৰকাশৰ পৰা আঁতৰোৱা বা মচি পেলোৱা হ'ব পাৰে।",
      disclaimerS4P2: "কোনো গুৰুত্বপূৰ্ণ পৰীক্ষা সম্পৰ্কীয় সিদ্ধান্তৰ বাবে অনুশীলনী প্ৰশ্ন বা উত্তৰক তথ্যৰ একমাত্ৰ বা চূড়ান্ত উৎস হিচাপে গ্ৰহণ কৰা উচিত নহয়। ব্যৱহাৰকাৰীসকলে গুৰুত্বপূৰ্ণ তথ্য আৰু উত্তৰ চৰকাৰী জাননী, নিৰ্ধাৰিত অধ্যয়ন সামগ্ৰী আৰু আন নিৰ্ভৰযোগ্য উৎসৰ সৈতে মিলাই পৰীক্ষা কৰা উচিত।",
      disclaimerS5Heading: "৫. AI-ৰ দ্বাৰা সৃষ্টি কৰা ইংগিত, ব্যাখ্যা আৰু অনুবাদ",
      disclaimerS5P1: "কিছুমান টেষ্টৰ সময়ত দিয়া ইংগিত আৰু টেষ্টৰ পিছত দিয়া ব্যাখ্যা ৱেবছাইটৰ বেকএণ্ডৰ জৰিয়তে সংযোগ কৰা AI সেৱাৰ সহায়ত সৃষ্টি কৰা হ'ব পাৰে। AI-ৰ দ্বাৰা সৃষ্টি কৰা বিষয়বস্তু অসম্পূৰ্ণ, বিভ্ৰান্তিকৰ, অসংগত বা ভুল হ'ব পাৰে আৰু ই চৰকাৰী উত্তৰসূচী বা পৰীক্ষা কৰ্তৃপক্ষৰ স্থিতিৰ সৈতে মিল নাথাকিবও পাৰে।",
      disclaimerS5P2: "আন এটা ভাষাত বিষয়বস্তু প্ৰদান কৰিবলৈ কিছুমান লিখিত পাঠ সংযোগ কৰা অনুবাদ সেৱাৰ জৰিয়তেও প্ৰক্ৰিয়াকৰণ কৰা হ'ব পাৰে। অনুবাদে মূল অৰ্থ, কাৰিকৰী পৰিভাষা বা পৰীক্ষা-নিৰ্দিষ্ট প্ৰসংগ সম্পূৰ্ণৰূপে অক্ষুণ্ণ নাৰাখিবও পাৰে।",
      disclaimerS5P3: "AI-ৰ দ্বাৰা সৃষ্টি কৰা ব্যাখ্যা, ইংগিত আৰু অনুবাদ কেৱল অতিৰিক্ত শিক্ষণ সহায়ক হিচাপেহে প্ৰদান কৰা হয়। এইবোৰক চৰকাৰী পৰীক্ষা-নিৰ্দেশনা, পেছাদাৰী পৰামৰ্শ বা নিশ্চিতভাৱে শুদ্ধ উত্তৰ হিচাপে গ্ৰহণ কৰা উচিত নহয়। কোনো গুৰুত্বপূৰ্ণ তথ্যৰ ওপৰত নিৰ্ভৰ কৰাৰ আগতে নিজে পৰীক্ষা কৰি ল'ব।",
      disclaimerS5P4: 'AI আৰু অনুবাদ সেৱাৰ জৰিয়তে বিষয়বস্তু প্ৰক্ৰিয়াকৰণৰ বিষয়ে অধিক তথ্য <a href="privacy.html">গোপনীয়তা নীতি</a>-ত দিয়া হৈছে।',
      disclaimerS6Heading: "৬. মক টেষ্টৰ নম্বৰ আৰু পৰীক্ষাৰ ফলাফল",
      disclaimerS6P1: "মক টেষ্টৰ পিছত প্ৰদৰ্শিত নম্বৰ বা ফলাফলে সেই নিৰ্দিষ্ট অনুশীলনী প্ৰচেষ্টাত, সেই টেষ্টৰ চৰ্ত অনুসৰি আপোনাৰ প্ৰদৰ্শন প্ৰতিফলিত কৰে। ই কোনো চৰকাৰী পৰীক্ষাৰ ফলাফল, প্ৰমাণিত মেধা-স্থান, ভৱিষ্যতৰ নম্বৰৰ পূৰ্বানুমান অথবা উত্তীৰ্ণ হোৱা, বাছনি, চাকৰি, নামভৰ্তি বা আন কোনো ফলাফলৰ নিশ্চয়তা নহয়।",
      disclaimerS6P2: "প্ৰকৃত পৰীক্ষাৰ ফলাফল চৰকাৰী পৰীক্ষা প্ৰক্ৰিয়া, মূল্যায়নৰ মানদণ্ড, যোগ্যতাৰ চৰ্ত, প্ৰতিযোগিতা, প্ৰস্তুতি আৰু আমাৰ নিয়ন্ত্ৰণৰ বাহিৰৰ আন কাৰকৰ ওপৰত নিৰ্ভৰ কৰে। মক টেষ্টত পোৱা বেছি বা কম নম্বৰক প্ৰকৃত পৰীক্ষাত আপোনাৰ চূড়ান্ত প্ৰদৰ্শনৰ নিৰ্ভৰযোগ্য পূৰ্বানুমান হিচাপে গণ্য কৰা উচিত নহয়।",
      disclaimerS7Heading: "৭. Premium সুবিধা আৰু ডিজিটেল সামগ্ৰী",
      disclaimerS7P1: "Premium সুবিধা, eBook আৰু আন পেইড ডিজিটেল সেৱাসমূহ অনুৰোধ কৰাৰ সময়ত জনোৱা প্ৰযোজ্য প্লেনৰ বিৱৰণ, মূল্য, বৈধতাৰ সময়সীমা আৰু প্ৰৱেশৰ চৰ্তৰ অধীনত প্ৰদান কৰা হয়। ভৱিষ্যতৰ অনুৰোধৰ বাবে এই বিৱৰণসমূহ সলনি হ'ব পাৰে।",
      disclaimerS7P2: "বৰ্তমান Premium আৰু eBook-ৰ অনুৰোধসমূহ WhatsApp-ভিত্তিক এটা হাতেকলমে প্ৰক্ৰিয়া আৰু সংশ্লিষ্ট পেমেণ্ট সেৱাৰ জৰিয়তে পৰিচালনা কৰা হয়। আগতীয়াকৈ পূৰণ কৰা WhatsApp বাৰ্তা খোলা বা সৃষ্টি কৰিলেই অনুৰোধ পঠিওৱা, পেমেণ্ট সম্পূৰ্ণ কৰা বা প্ৰৱেশাধিকাৰ সক্ৰিয় কৰা নহয়। আপুনি নিজে বাৰ্তাটো পঠিয়াব লাগিব আৰু দিয়া পেমেণ্ট নিৰ্দেশনা অনুসৰণ কৰিব লাগিব।",
      disclaimerS7P3: "প্ৰশাসকে সংশ্লিষ্ট অনুৰোধ পৰীক্ষা আৰু পেমেণ্ট নিশ্চিত কৰাৰ পিছতহে প্ৰৱেশাধিকাৰ প্ৰদান কৰা হয়। হাতেকলমে পৰীক্ষা আৰু সক্ৰিয়কৰণত সময় লাগিব পাৰে আৰু এয়া তৎক্ষণাৎ সম্পন্ন হ'ব বুলি নিশ্চয়তা নাই। পেমেণ্ট কৰাৰ আগতে ব্যৱহাৰকাৰীসকলে প্লেনৰ বিৱৰণ, বৈধতা আৰু পেমেণ্ট নিৰ্দেশনা পৰ্যালোচনা কৰা উচিত।",
      disclaimerS7P4: "সাধাৰণতে পেমেণ্ট কৰাৰ পিছত ধন ঘূৰাই দিয়া নহয়, যদিহে প্ৰযোজ্য আইনে ধন ঘূৰাই দিয়া বা আন কোনো প্ৰতিকাৰৰ দাবী নকৰে অথবা আমি স্পষ্টভাৱে অনুমোদন নকৰোঁ। এই শাখাৰ কোনো কথাই প্ৰযোজ্য হ'ব পৰা গ্ৰাহকৰ কোনো বিধিগত অধিকাৰ বা প্ৰতিকাৰ আঁতৰাই নিদিয়ে।",
      disclaimerS8Heading: "৮. বাহ্যিক ৱেবছাইট আৰু তৃতীয় পক্ষৰ সেৱা",
      disclaimerS8P1: "ৱেবছাইট হ'ষ্টিং, প্ৰমাণীকৰণ, ডেটাবেছ সংৰক্ষণ, বেকএণ্ডৰ কাম-কাজ, যোগাযোগ, পেমেণ্ট পৰীক্ষা, AI-সহায়ক সুবিধা আৰু অনুবাদৰ বাবে PrepareKora-ই তৃতীয় পক্ষৰ সেৱা ব্যৱহাৰ কৰে বা সেই সেৱাসমূহৰ লিংক প্ৰদান কৰিব পাৰে। ইয়াৰ ভিতৰত GitHub, Firebase/Google, Cloudflare, WhatsApp, UPI/পেমেণ্ট সেৱা প্ৰদানকাৰী আৰু সংযোগ কৰা AI বা অনুবাদ সেৱা প্ৰদানকাৰী থাকিব পাৰে।",
      disclaimerS8P2: "বাহ্যিক ৱেবছাইট আৰু সেৱাসমূহ সংশ্লিষ্ট সেৱা প্ৰদানকাৰীয়ে পৰিচালনা কৰে আৰু সেইবোৰৰ নিজা চৰ্তাৱলী, গোপনীয়তা নীতি, উপলব্ধতাৰ চৰ্ত আৰু তথ্য পৰিচালনাৰ পদ্ধতি থাকিব পাৰে। আমি তেওঁলোকৰ স্বতন্ত্ৰ ব্যৱস্থা বা নীতি নিয়ন্ত্ৰণ নকৰোঁ। কোনো লিংক, সেৱাৰ সংযোগ বা উল্লেখে সেই প্ৰদানকাৰীয়ে আগবঢ়োৱা প্ৰতিটো সামগ্ৰী, বক্তব্য বা সেৱাক PrepareKora-ই সমৰ্থন কৰে বুলি অৱশ্যেই নুবুজায়।",
      disclaimerS8P3: 'বাহ্যিক সেৱা ব্যৱহাৰ কৰাৰ বা তাত তথ্য জমা দিয়াৰ আগতে ব্যৱহাৰকাৰীসকলে সংশ্লিষ্ট প্ৰদানকাৰীৰ চৰ্তাৱলী আৰু গোপনীয়তা সম্পৰ্কীয় তথ্য পৰ্যালোচনা কৰা উচিত। PrepareKora-ৰ জৰিয়তে তৃতীয় পক্ষই ব্যক্তিগত তথ্য প্ৰক্ৰিয়াকৰণ কৰাৰ বিৱৰণ <a href="privacy.html">গোপনীয়তা নীতি</a>-ত ব্যাখ্যা কৰা হৈছে।',
      disclaimerS9Heading: "৯. ৱেবছাইটৰ উপলব্ধতা আৰু কাৰিকৰী বিঘিনি",
      disclaimerS9P1: "PrepareKora উপলব্ধ কৰি ৰাখিবলৈ আমি যুক্তিসংগত প্ৰচেষ্টা কৰোঁ, কিন্তু বাধাহীন বা ভুলমুক্ত কাৰ্যক্ষমতাৰ নিশ্চয়তা দিব নোৱাৰোঁ। ৰক্ষণাবেক্ষণ, ছফ্টৱেৰ আপডেট, নেটৱৰ্ক সংযোগ, ডিভাইচ বা ব্ৰাউজাৰৰ সামঞ্জস্যতা, হ'ষ্টিং বা সেৱা প্ৰদানকাৰীৰ বিফলতা, সুৰক্ষা-সম্পৰ্কীয় ঘটনা অথবা আমাৰ যুক্তিসংগত নিয়ন্ত্ৰণৰ বাহিৰৰ আন পৰিস্থিতিয়ে প্ৰৱেশাধিকাৰত প্ৰভাৱ পেলাব পাৰে।",
      disclaimerS9P2: "কাৰিকৰী বিঘিনিয়ে টেষ্ট লোড কৰা, সংৰক্ষণ কৰা, জমা দিয়া, ফলাফল সৃষ্টি কৰা অথবা ৱেবছাইটৰ আন সুবিধাত প্ৰভাৱ পেলাব পাৰে। ব্যৱহাৰকাৰীসকলে এটা টেষ্ট সম্পূৰ্ণ কৰিবলৈ পৰ্যাপ্ত সময় ৰাখিব লাগে আৰু বিঘিনি ঘটা প্ৰচেষ্টা সদায় পুনৰুদ্ধাৰ কৰিব পৰা যাব বুলি ধৰি ল'ব নালাগে। কাৰিকৰী সমস্যাই আপোনাৰ একাউণ্ট বা টেষ্টত প্ৰভাৱ পেলালে, সমস্যাটো পৰ্যালোচনা কৰিব পৰাকৈ সংশ্লিষ্ট বিৱৰণসহ আমাৰ সৈতে যোগাযোগ কৰিব।",
      disclaimerS9P3: "এই শাখাৰ কোনো কথাই প্ৰযোজ্য আইনৰ অধীনত উপলব্ধ কোনো প্ৰতিকাৰ বা আইনী দায়িত্ব আঁতৰাই নিদিয়ে।",
      disclaimerS10Heading: "১০. দায়বদ্ধতাৰ সীমাবদ্ধতা আৰু প্ৰযোজ্য অধিকাৰ",
      disclaimerS10P1: "PrepareKora-ৰ তথ্য আৰু শিক্ষণ সামগ্ৰী শিক্ষামূলক আৰু অনুশীলনৰ উদ্দেশ্যে প্ৰদান কৰা হয়। চৰকাৰী পৰীক্ষাৰ তথ্য পৰীক্ষা কৰা আৰু অনুশীলনী সামগ্ৰী নিজৰ প্ৰস্তুতিৰ বাবে উপযুক্ত হয় নে নহয় সেয়া নিজে মূল্যায়ন কৰাৰ দায়িত্ব ব্যৱহাৰকাৰীৰ। প্ৰযোজ্য আইনে অনুমতি দিয়া পৰিসৰলৈকে, কেৱল অপৰীক্ষিত অনুশীলনী বিষয়বস্তু, AI-ৰ দ্বাৰা সৃষ্টি কৰা সামগ্ৰী, অনুবাদ, মক টেষ্টৰ নম্বৰ অথবা চৰকাৰী উৎসৰ পৰা পৰীক্ষা কৰা উচিত হোৱা তথ্যৰ ওপৰত ভিত্তি কৰি লোৱা সিদ্ধান্তৰ বাবে আমি দায়ী নহওঁ।",
      disclaimerS10P2: "এই অস্বীকৃতি বা ৱেবছাইটৰ আন চৰ্তাৱলীৰ কোনো কথাই এনে দায়বদ্ধতা, গ্ৰাহকৰ অধিকাৰ, গোপনীয়তাৰ অধিকাৰ, বিধিগত প্ৰতিকাৰ অথবা আন কোনো আইনী সুৰক্ষা বাদ দিয়া বা সীমিত কৰাৰ উদ্দেশ্য নাৰাখে, যিবোৰ আইন অনুসৰি বাদ দিব বা সীমিত কৰিব নোৱাৰি। কোনো বাধ্যতামূলক আইনী বিধানৰ সৈতে সংঘাত হ'লে প্ৰযোজ্য আইনেই প্ৰাধান্য পাব।",
      disclaimerS11Heading: "১১. যোগাযোগ",
      disclaimerS11Intro: "এই অস্বীকৃতিৰ বিষয়ে প্ৰশ্ন, বিষয়বস্তু সম্পৰ্কীয় উদ্বেগ বা স্পষ্টীকৰণৰ বাবে:",
      disclaimerContactGrievance: "<strong>অভিযোগৰ যোগাযোগ ব্যক্তি:</strong> Yadav Subba",
      disclaimerContactRole: "<strong>ভূমিকা:</strong> গোপনীয়তা আৰু ৱেবছাইট-সম্পৰ্কীয় অভিযোগৰ যোগাযোগ ব্যক্তি",
      disclaimerContactEmail: '<strong>ইমেইল:</strong> <a href="mailto:yadavwebdeveloper@gmail.com">yadavwebdeveloper@gmail.com</a>',
      disclaimerContactPlatform: "<strong>মঞ্চ:</strong> PrepareKora · Yadav Web Technologies (বৰ্তমান Yadav Subba-ই পৰিচালনা কৰা এটা অনিবন্ধিত ব্যৱসায়/প্ৰকল্পৰ নাম)।",
      disclaimerS11Privacy: 'ব্যক্তিগত তথ্য, সন্মতি প্ৰত্যাহাৰ, একাউণ্ট মচি পেলোৱা বা গোপনীয়তা সম্পৰ্কীয় অভিযোগৰ অনুৰোধৰ বাবে <a href="privacy.html">গোপনীয়তা নীতি</a>-ও চাওক।',
      
      // REFUND POLICY — ASSAMESE
      refundPageTitle: "ধন ঘূৰাই দিয়াৰ নীতি — PrepareKora",
      refundHeading: "ধন ঘূৰাই দিয়াৰ নীতি",
      refundIntro: "Premium সুবিধা আৰু eBook-ৰ পেমেণ্ট সম্পৰ্কীয় গুৰুত্বপূৰ্ণ তথ্য।",
      refundRelatedPages: 'সম্পৰ্কিত পৃষ্ঠা: <a href="terms.html">সেৱাৰ চৰ্তাৱলী</a> · <a href="privacy.html">গোপনীয়তা নীতি</a> · <a href="disclaimer.html">অস্বীকৃতি</a>',
      refundEffectiveLabel: "কাৰ্যকৰী হোৱাৰ তাৰিখ:", refundEffectiveDate: "৩০ নৱেম্বৰ ২০২৬",
      refundS1Heading: "১. এই নীতিৰ পৰিসৰ",
      refundS1P1: "এই ধন ঘূৰাই দিয়াৰ নীতি PrepareKora-ৰ জৰিয়তে আগবঢ়োৱা পেইড Premium প্ৰৱেশাধিকাৰ প্লেন আৰু eBook ক্ৰয়ৰ ক্ষেত্ৰত প্ৰযোজ্য। বিনামূলীয়া মক টেষ্টৰ বাবে পেমেণ্টৰ প্ৰয়োজন নহয় আৰু এই নীতি সেইবোৰৰ ক্ষেত্ৰত প্ৰযোজ্য নহয়। প্লেনৰ নাম, মূল্য, সুবিধা আৰু বৈধতাৰ সময়সীমা সলনি হ'ব পাৰে আৰু ক্ৰয় সম্পূৰ্ণ কৰাৰ আগতে সেই বিষয়ে জনোৱা হ'ব।",
      refundS2Heading: "২. পেমেণ্ট আৰু অনুৰোধৰ প্ৰক্ৰিয়া",
      refundS2P1: "Premium-ৰ অনুৰোধ আৰু eBook ক্ৰয় বৰ্তমান WhatsApp-ৰ জৰিয়তে হাতেকলমে পৰিচালনা কৰা হয়। এই ক্ৰয়সমূহৰ বাবে PrepareKora-ত বৰ্তমান কোনো সংহত অনলাইন পেমেণ্ট গেটৱে ব্যৱহাৰ কৰা নহয়। আপুনি Premium প্লেন বাছনি কৰিলে, ৱেবছাইটে আপোনাৰ নাম আৰু ইমেইলৰ দৰে অনুৰোধৰ বিৱৰণসহ এটা WhatsApp বাৰ্তা প্ৰস্তুত কৰিব পাৰে। আপুনি নিজে সেই বাৰ্তাটো পঠিয়াব লাগিব আৰু পৰিচালকে জনোৱা পেমেণ্ট নিৰ্দেশনা অনুসৰণ কৰিব লাগিব। eBook-ৰ অনুৰোধ আৰু পেমেণ্টৰ নিৰ্দেশনাও WhatsApp-ৰ জৰিয়তে পৰিচালনা কৰা হয়।",
      refundS2P2: "আগতে পূৰণ কৰা বাৰ্তা স্বয়ংক্ৰিয়ভাৱে পঠিওৱা নহয়, ই নিজে ক্ৰয় সম্পূৰ্ণ নকৰে আৰু পেমেণ্টৰ প্ৰমাণো নহয়। পেমেণ্ট কৰাৰ আগতে আপোনাক জনোৱা প্লেন বা eBook, মূল্য, সুবিধা, বৈধতা আৰু আন ক্ৰয়-সম্পৰ্কীয় বিৱৰণ পৰীক্ষা কৰক। পাছৱৰ্ড, OTP, UPI PIN বা বেংকিং সুৰক্ষা-সম্পৰ্কীয় তথ্য পঠিয়াব নালাগে।",
      refundS3Heading: "৩. Premium পেমেণ্ট পৰীক্ষা আৰু সক্ৰিয়কৰণ",
      refundS3P1: "WhatsApp বাৰ্তা সৃষ্টি কৰিলেই বা পেমেণ্ট আৰম্ভ কৰিলেই Premium প্ৰৱেশাধিকাৰ স্বয়ংক্ৰিয়ভাৱে সক্ৰিয় নহয়। পৰিচালকে পেমেণ্ট হাতেকলমে পৰীক্ষা কৰি অনুৰোধটো অনুমোদন কৰিব লাগিব। সক্ৰিয়কৰণত সময় লাগিব পাৰে আৰু ই তৎক্ষণাৎ নহ'বও পাৰে। প্ৰযোজ্য Premium সুবিধা আৰু বৈধতা অনুমোদিত প্লেনৰ বাবে নিশ্চিত কৰা চৰ্ত অনুসৰিহে হ'ব। আপুনি নিশ্চিতকৰণ লাভ নকৰালৈকে আৰু আপোনাৰ একাউণ্টত প্ৰৱেশাধিকাৰ দেখা নোপোৱালৈকে Premium সক্ৰিয় হৈছে বুলি ধৰি নল'ব।",
      refundS4Heading: "৪. Premium পেমেণ্ট — ধন ঘূৰাই দিয়াৰ চৰ্ত",
      refundS4P1: "কেৱল আপোনাৰ মত সলনি হোৱা, সেৱাটো ব্যৱহাৰ নকৰাৰ সিদ্ধান্ত লোৱা, বৈধতাৰ সময়সীমাৰ কেৱল কিছু অংশ ব্যৱহাৰ কৰা, উপলব্ধ টেষ্টৰ প্ৰৱেশাধিকাৰ ব্যৱহাৰ নকৰা অথবা প্ৰস্তুতিৰ পৰিকল্পনা সলনি কৰাৰ কাৰণে Premium পেমেণ্ট সাধাৰণতে ঘূৰাই দিয়া নহয়। পেমেণ্ট কৰাৰ আগতে আপোনাক নিশ্চিত কৰা প্লেনৰ বিৱৰণ, মূল্য, সুবিধা আৰু বৈধতা পৰ্যালোচনা কৰক।",
      refundS4P2: "এই নীতিয়ে প্ৰযোজ্য আইনৰ অধীনত প্ৰয়োজনীয় ধন ঘূৰাই দিয়া, সংশোধন, পেমেণ্ট ওলোটোৱা বা আন প্ৰতিকাৰ বাদ নিদিয়ে। ধন ঘূৰাই দিয়া বা পেমেণ্ট সম্পৰ্কীয় অভিযোগসমূহ প্ৰযোজ্য গ্ৰাহক-সুৰক্ষা বিধান অনুসৰি পৰ্যালোচনা কৰা হ'ব।",
      refundS5Heading: "৫. eBook ক্ৰয় — ধন ঘূৰাই দিয়াৰ চৰ্ত",
      refundS5P1: "কেৱল আপোনাৰ মত সলনি হোৱা, eBook-টো আৰু নিবিচৰা অথবা ইয়াক ব্যৱহাৰ নকৰাৰ সিদ্ধান্ত লোৱাৰ কাৰণে eBook ক্ৰয়ৰ ধন সাধাৰণতে ঘূৰাই দিয়া নহয়। পেমেণ্ট সম্পূৰ্ণ কৰাৰ আগতে eBook-ৰ শিৰোনাম, মূল্য, বিৱৰণ আৰু উপলব্ধ নমুনা পৰীক্ষা কৰক। উপলব্ধ নমুনা ঐচ্ছিক।",
      refundS5P2: "এই নীতিয়ে প্ৰযোজ্য আইনৰ অধীনত প্ৰয়োজনীয় প্ৰতিকাৰ সীমিত নকৰে, য'ত প্ৰকৃত সমস্যাৰ ভিতৰত সামগ্ৰী লাভ নকৰা, বিৱৰণৰ সৈতে গুৰুত্বপূৰ্ণ অমিল, ত্ৰুটিপূৰ্ণ ডিজিটেল বিষয়বস্তু অথবা সেৱাৰ ত্ৰুটি অন্তৰ্ভুক্ত হ'ব পাৰে।",
      refundS6Heading: "৬. ভুল, ডুপ্লিকেট বা পৰীক্ষা নোহোৱা পেমেণ্ট",
      refundS6P1: "আপুনি যদি ভুল পৰিমাণৰ ধন পৰিশোধ কৰা বুলি, একেটা পেমেণ্ট দুবাৰ কৰা বুলি অথবা পেমেণ্টটো সঠিকভাৱে চিনাক্ত কৰা হোৱা নাই বুলি ভাবে, তেন্তে ইমেইল বা WhatsApp-ৰ জৰিয়তে আমাৰ সৈতে যোগাযোগ কৰক। ক্ৰয়ৰ প্ৰকাৰ, সংশ্লিষ্ট প্লেন বা eBook, পেমেণ্টৰ তাৰিখ আৰু পৰিমাণ, লগতে উপলব্ধ লেনদেনৰ ৰেফাৰেন্স বা প্ৰমাণ অন্তৰ্ভুক্ত কৰক। পাছৱৰ্ড, OTP, UPI PIN বা আন সুৰক্ষা-সম্পৰ্কীয় তথ্য অন্তৰ্ভুক্ত নকৰিব।",
      refundS6P2: "আমি তথ্যসমূহ পৰ্যালোচনা কৰি উপলব্ধ ৰেকৰ্ডৰ সৈতে পেমেণ্ট মিলাই চাম। পেমেণ্ট নিশ্চিত কৰাৰ পিছতহে প্ৰৱেশাধিকাৰ প্ৰদান কৰা হ'ব। প্ৰযোজ্য আইনে প্ৰয়োজন কৰিলে অথবা অনুৰোধটো পৰ্যালোচনা কৰি গ্ৰহণ কৰাৰ পিছত যিকোনো সংশোধন, পেমেণ্ট ওলোটোৱা বা ধন ঘূৰাই দিয়াৰ ব্যৱস্থা কৰা হ'ব।",
      refundS7Heading: "৭. সক্ৰিয়কৰণ, প্ৰৱেশাধিকাৰ বা ডেলিভাৰী সম্পৰ্কীয় সমস্যা",
      refundS7P1: "আপুনি পেমেণ্ট কৰাৰ পিছতো যদি Premium প্ৰৱেশাধিকাৰ সক্ৰিয় হোৱা নাই, অথবা eBook ক্ৰয়ৰ ক্ষেত্ৰত কোনো সমস্যা হৈছে, তেন্তে ক্ৰয়ৰ বিৱৰণ আৰু পেমেণ্টৰ ৰেফাৰেন্সসহ আমাৰ সৈতে যোগাযোগ কৰক। আমি অনুৰোধটো পৰ্যালোচনা কৰিম আৰু উপযুক্ত ক্ষেত্ৰত প্ৰযোজ্য আইন অনুসৰি সংশোধনী ব্যৱস্থা গ্ৰহণ কৰিম অথবা আন প্ৰতিকাৰ প্ৰদান কৰিম। হাতেকলমে পৰীক্ষাৰ বাবে পলম হ'ব পাৰে, কিন্তু ইয়াৰ ফলত প্ৰযোজ্য আইনৰ অধীনত আপোনাৰ উপলব্ধ অধিকাৰ বা প্ৰতিকাৰ আঁতৰাই নিদিয়ে।",
      refundS8Heading: "৮. গ্ৰাহকৰ অধিকাৰ",
      refundS8P1: "এই ধন ঘূৰাই দিয়াৰ নীতিৰ কোনো কথাই আইন অনুসৰি বাদ দিব, সীমিত কৰিব বা ত্যাগ কৰাব নোৱাৰা কোনো গ্ৰাহকৰ অধিকাৰ বা প্ৰতিকাৰ বাদ, সীমিত বা ত্যাগ নকৰে। প্ৰযোজ্য আইনৰ অধীনত ধন ঘূৰাই দিয়া বা আন প্ৰতিকাৰ গ্ৰহণ কৰা হ'লে অথবা বাধ্যতামূলক হ'লে, প্ৰযোজ্য আইনী সময়সীমাৰ ভিতৰত আৰু উপযুক্ত পদ্ধতিৰে সেয়া প্ৰক্ৰিয়াকৰণ কৰা হ'ব। এই নীতি সেৱাৰ চৰ্তাৱলী আৰু ভাৰতৰ প্ৰযোজ্য আইনৰ সৈতে একেলগে পঢ়িব লাগিব।",
      refundS9Heading: "৯. যোগাযোগ আৰু অভিযোগ বিষয়ক বিষয়া",
      refundS9Intro: "পেমেণ্ট, Premium সক্ৰিয়কৰণ, eBook বা ধন ঘূৰাই দিয়াৰ সৈতে জড়িত সমস্যাৰ বাবে পৰিচালকৰ সৈতে যোগাযোগ কৰক:",
      refundContactOperator: "<strong>পৰিচালক:</strong> Yadav Subba",
      refundContactGrievance: "<strong>গোপনীয়তা আৰু অভিযোগৰ যোগাযোগ ব্যক্তি:</strong> Yadav Subba",
      refundContactEmail: '<strong>ইমেইল:</strong> <a href="mailto:yadavwebdeveloper@gmail.com">yadavwebdeveloper@gmail.com</a>',
      refundContactWhatsApp: '<strong>WhatsApp / মোবাইল:</strong> <a href="https://wa.me/917896579939" target="_blank" rel="noopener">+91 7896579939</a>',
      refundS9OperatorNote: "PrepareKora হৈছে Yadav Subba-ই স্বতন্ত্ৰভাৱে পৰিচালনা কৰা এটা অনলাইন প্ৰকল্প। Yadav Web Technologies হৈছে পৰিচালকে ব্যৱহাৰ কৰা এটা অনিবন্ধিত প্ৰকল্পৰ নাম আৰু ই পৃথকভাৱে অন্তৰ্ভুক্ত কোনো কোম্পানী বা আইনী সত্তা নহয়।",
      refundS9ComplaintNote: "গ্ৰাহকৰ অভিযোগসমূহ স্বীকাৰ কৰা হ'ব আৰু প্ৰযোজ্য আইনে নিৰ্ধাৰণ কৰা সময়সীমাৰ ভিতৰত সমাধানৰ ব্যৱস্থা কৰা হ'ব। সংশ্লিষ্ট অনুৰোধ বা পেমেণ্ট চিনাক্ত কৰিব পৰাকৈ পৰ্যাপ্ত তথ্য প্ৰদান কৰক। সংবেদনশীল সুৰক্ষা-সম্পৰ্কীয় তথ্য পঠিয়াব নালাগে।",
      
      // CONTACT PAGE — ASSAMESE
      contactPageTitle: "যোগাযোগ — PrepareKora",
      contactHeading: "আমাৰ সৈতে যোগাযোগ কৰক",
      contactIntro: "আপোনাৰ প্ৰশ্ন, সহায়ৰ অনুৰোধ, মতামত, গোপনীয়তা সম্পৰ্কীয় অনুৰোধ বা অভিযোগ পঠিয়াওক।",
      contactFormEyebrow: "যোগাযোগৰ ফৰ্ম",
      contactFormTitle: "আমি আপোনাক কেনেকৈ সহায় কৰিব পাৰোঁ?",
      contactFormIntro: "প্ৰাসংগিক শ্ৰেণীটো বাছনি কৰি আপোনাৰ অনুৰোধৰ বিৱৰণ দিয়ক। আমাৰ যোগাযোগৰ ইমেইল ঠিকনালৈ প্ৰস্তুত কৰা এটা বাৰ্তাসহ আপোনাৰ ইমেইল এপ খোল খাব। বাৰ্তাটো পৰ্যালোচনা কৰি পঠিয়াবলৈ Send টিপক। এই ফৰ্মে পটভূমিত পোনপটীয়াকৈ কোনো তথ্য প্ৰেৰণ নকৰে।",
      contactNameLabel: "আপোনাৰ নাম", contactNamePlaceholder: "আপোনাৰ নাম লিখক", contactEmailLabel: "আপোনাৰ ইমেইল", contactEmailPlaceholder: "আপোনাৰ ইমেইল ঠিকনা লিখক", contactTopicLabel: "আপোনাৰ বাৰ্তাটো কিহৰ বিষয়ে?", contactTopicDefault: "এটা শ্ৰেণী বাছনি কৰক",
      contactTopicGeneral: "সাধাৰণ অনুসন্ধান", contactTopicTechnical: "কাৰিকৰী সহায় বা একাউণ্টত প্ৰৱেশ", contactTopicTest: "টেষ্ট, প্ৰশ্ন বা উত্তৰ সম্পৰ্কীয় প্ৰতিবেদন", contactTopicPremium: "Premium প্লেন বা eBook পেমেণ্ট/প্ৰৱেশাধিকাৰ", contactTopicPrivacy: "গোপনীয়তা বা ব্যক্তিগত তথ্যৰ অনুৰোধ", contactTopicGrievance: "অভিযোগ বা গ্ৰাহকৰ অভিযোগ", contactTopicBusiness: "ব্যৱসায় বা সহযোগিতা", contactTopicHintDefault: "আপোনাৰ অনুৰোধৰ সৈতে আটাইতকৈ মিল থকা বিকল্পটো বাছনি কৰক।",
      contactHintGeneral: "PrepareKora সম্পৰ্কীয় সাধাৰণ প্ৰশ্নৰ বাবে।",
      contactHintTechnical: "কোনটো পৃষ্ঠা, ডিভাইচ/ব্ৰাউজাৰ আৰু কি সমস্যা হৈছে সেয়া উল্লেখ কৰক। আপোনাৰ পাছৱৰ্ড বা OTP অন্তৰ্ভুক্ত নকৰিব।",
      contactHintTest: "টেষ্টৰ শিৰোনাম আৰু প্ৰশ্নৰ নম্বৰ উল্লেখ কৰক। আপোনাৰ মতে কি ভুল হৈছে সেয়া বুজাই লিখক।",
      contactHintPremium: "বাছনি কৰা প্লেন বা eBook আৰু পেমেণ্ট/অনুৰোধৰ ৰেফাৰেন্স উল্লেখ কৰক। কাৰ্ড বা বেংকিং পাছৱৰ্ড পঠিয়াব নালাগে।",
      contactHintPrivacy: "তথ্য বা একাউণ্ট সম্পৰ্কীয় অনুৰোধটো বৰ্ণনা কৰক। আপোনাৰ একাউণ্ট চিনাক্ত কৰিবলৈ প্ৰয়োজনীয় তথ্যখিনিহে অন্তৰ্ভুক্ত কৰক।",
      contactHintGrievance: "সমস্যাটো, সংশ্লিষ্ট তাৰিখ আৰু পৰ্যালোচনাৰ বাবে থকা যিকোনো ৰেফাৰেন্স নম্বৰ স্পষ্টকৈ উল্লেখ কৰক।",
      contactHintBusiness: "আপোনাৰ প্ৰস্তাৱটো আৰু উত্তৰ দিয়াৰ উপযুক্ত উপায়টো চমুকৈ বৰ্ণনা কৰক।",
      contactReferenceLabel: "টেষ্টৰ শিৰোনাম বা ৰেফাৰেন্স", contactOptional: "(ঐচ্ছিক)", contactReferencePlaceholder: "টেষ্টৰ শিৰোনাম, লেনদেনৰ ৰেফাৰেন্স বা আন প্ৰাসংগিক বিৱৰণ দিয়ক", contactMessageLabel: "আপোনাৰ বাৰ্তা", contactMessagePlaceholder: "আপোনাৰ অনুৰোধৰ বিষয়ে বিতংভাৱে লিখক...", contactContinueButton: "ইমেইললৈ আগবাঢ়ক", contactFormNote: "এই ফৰ্মে আপোনাৰ পৰ্যালোচনা আৰু প্ৰেৰণৰ বাবে এটা ইমেইল প্ৰস্তুত কৰে। পাছৱৰ্ড, OTP, UPI PIN, কাৰ্ডৰ বিৱৰণ বা বেংকিং সুৰক্ষা-সম্পৰ্কীয় তথ্য অন্তৰ্ভুক্ত নকৰিব।",
      contactWhatsAppEyebrow: "WhatsApp", contactWhatsAppTitle: "চমু প্ৰশ্ন", contactWhatsAppText: "PrepareKora সম্পৰ্কীয় চমু প্ৰশ্নৰ বাবে আপুনি +91 7896579939 নম্বৰত WhatsApp-ৰ জৰিয়তে পৰিচালকৰ সৈতে যোগাযোগ কৰিব পাৰে। গোপনীয়তা সম্পৰ্কীয় অনুৰোধ, ব্যক্তিগত তথ্যৰ বিষয়, বিতং প্ৰতিবেদন বা আনুষ্ঠানিক অভিযোগৰ বাবে যোগাযোগৰ ফৰ্ম বা ইমেইল ব্যৱহাৰ কৰক। পাছৱৰ্ড, OTP, UPI PIN বা বেংকিং সুৰক্ষা-সম্পৰ্কীয় তথ্য পঠিয়াব নালাগে।", contactOpenWhatsApp: "WhatsApp খোলক",
      contactCommunityEyebrow: "সমূহ", contactCommunityTitle: "আন পৰীক্ষাৰ্থীৰ সৈতে যোগদান কৰক", contactCommunityText: "টেষ্টৰ ঘোষণা, আলোচনা আৰু সহ-পৰীক্ষাৰ্থীৰ সহায়ৰ বাবে PrepareKora-ৰ শিক্ষাৰ্থী সমূহত যোগদান কৰক। সমূহসমূহ ব্যক্তিগত সহায়ৰ চেনেলৰ পৰা পৃথক। সমূহৰ আন সদস্যসকলে আপোনাৰ WhatsApp প্ৰ'ফাইলৰ তথ্য আৰু ফোন নম্বৰ দেখা পাব পাৰে। সমূহত ব্যক্তিগত একাউণ্টৰ বিৱৰণ, গোপনীয় নথি, পেমেণ্টৰ তথ্য বা সংবেদনশীল তথ্য ভাগ-বতৰা নকৰিব।", contactJoinCommunity: "সমূহত যোগদান কৰক",
      contactOperatorEyebrow: "পৰিচালক আৰু অভিযোগৰ যোগাযোগ", contactOperatorTitle: "PrepareKora", contactOperatorLabel: "পৰিচালক:", contactGrievanceLabel: "গোপনীয়তা আৰু অভিযোগৰ যোগাযোগ ব্যক্তি:", contactContactEmailLabel: "ইমেইল:", contactContactWhatsAppLabel: "WhatsApp / মোবাইল:",
      contactOperatorNote: "PrepareKora হৈছে Yadav Subba-ই স্বতন্ত্ৰভাৱে পৰিচালনা কৰা এটা অনলাইন প্ৰকল্প। Yadav Web Technologies হৈছে পৰিচালকে ব্যৱহাৰ কৰা এটা অনিবন্ধিত প্ৰকল্পৰ নাম; ই পৃথকভাৱে অন্তৰ্ভুক্ত কোনো কোম্পানী বা আইনী সত্তা নহয়। এয়া এটা অনলাইন প্ৰকল্প আৰু বৰ্তমান জনসাধাৰণৰ বাবে কোনো কাৰ্যালয়লৈ আহি পোনপটীয়াকৈ যোগাযোগৰ ব্যৱস্থা নাই।",
      contactPrivacyRequestsNote: "গোপনীয়তা সম্পৰ্কীয় অনুৰোধ আৰু অভিযোগৰ বাবে যোগাযোগৰ ফৰ্ম বা ইমেইল ব্যৱহাৰ কৰক। আমি প্ৰযোজ্য আইনে নিৰ্ধাৰণ কৰা সময়সীমাৰ ভিতৰত অনুৰোধসমূহ পৰ্যালোচনা আৰু নিষ্পত্তি কৰিম।",
      contactMailSubjectPrefix: "PrepareKora যোগাযোগ: ", contactMailGreeting: "নমস্কাৰ,", contactMailNameLabel: "নাম:", contactMailReplyLabel: "উত্তৰৰ ইমেইল:", contactMailCategoryLabel: "শ্ৰেণী:", contactMailReferenceLabel: "ৰেফাৰেন্স:", contactMailNotProvided: "প্ৰদান কৰা হোৱা নাই", contactMailMessageLabel: "বাৰ্তা:", contactMailFooter: "PrepareKora যোগাযোগ ফৰ্মৰ জৰিয়তে প্ৰেৰণ কৰা হৈছে।",

      // PREMIUM PLANS PAGE — ASSAMESE
      premiumPlansPageTitle: "Premium প্লেনসমূহ — PrepareKora",
      premiumPlansHeading: "Premium প্লেনসমূহ",
      premiumPlansIntro: "আপোনাৰ প্ৰস্তুতিৰ সময়সূচীৰ সৈতে মিল থকা এটা প্লেন বাছনি কৰক। Starter আৰু Standard প্লেনত প্ৰতিদিনে দুটা মক টেষ্টৰ সুবিধা আছে, আনহাতে Pro প্লেনে ৩১ দিনৰ বাবে সীমাহীন মক টেষ্টৰ প্ৰৱেশাধিকাৰ দিয়ে।",
      premiumPlansStarterName: "Starter প্লেন", premiumPlansStarterDuration: "সাপ্তাহিক প্ৰৱেশাধিকাৰ · ৭ দিন", premiumPlansOneTimePayment: "এবাৰৰ পেমেণ্ট", premiumPlansStarterDescription: "পৰীক্ষাৰ প্ৰস্তুতিত মনোনিৱেশ কৰিবলৈ এটা হ্ৰস্বম্যাদী প্লেন। সাত দিনৰ বাবে প্ৰতিদিনে দুটা মক টেষ্টৰ সুবিধাৰে দৈনিক অনুশীলন কৰক।",
      premiumPlansStandardName: "Standard প্লেন", premiumPlansStandardDuration: "বৰ্ধিত প্ৰৱেশাধিকাৰ · ২১ দিন", premiumPlansStandardDescription: "একেই দৈনিক মক টেষ্টৰ সুবিধাৰে প্ৰস্তুতিৰ বাবে অধিক সময় লাভ কৰক। তিনি সপ্তাহ ধৰি নিয়মীয়াকৈ অনুশীলন কৰক।",
      premiumPlansProName: "Pro প্লেন", premiumPlansProDuration: "সীমাহীন প্ৰৱেশাধিকাৰ · ৩১ দিন", premiumPlansRecommended: "পৰামৰ্শিত", premiumPlansProDescription: "৩১ দিনৰ বাবে সীমাহীন মক টেষ্টৰ প্ৰৱেশাধিকাৰ লাভ কৰক। প্ৰতিদিনে কোনো টেষ্টৰ সীমা নোহোৱাকৈ যিমানবাৰ ইচ্ছা অনুশীলন কৰক।",
      premiumPlansFeatureHeading: "ইয়াত কি কি অন্তৰ্ভুক্ত আছে", premiumPlansFeatureAvailableTests: "উপলব্ধ মক টেষ্টসমূহৰ প্ৰৱেশাধিকাৰ", premiumPlansFeatureUnlimitedDaily: "প্ৰতিদিনে সীমাহীন মক টেষ্ট", premiumPlansFeature7Days: "৭ দিনৰ প্ৰৱেশাধিকাৰ", premiumPlansFeature21Days: "২১ দিনৰ প্ৰৱেশাধিকাৰ", premiumPlansFeatureUnlimitedAttempts: "সীমাহীন টেষ্ট প্ৰচেষ্টা", premiumPlansValidityLabel: "প্লেনৰ বৈধতা", premiumPlansStarterValidity: "৭ দিন", premiumPlansStandardValidity: "২১ দিন", premiumPlansProValidity: "৩১ দিন", premiumPlansClickHere: "ইয়াত ক্লিক কৰক",
      premiumPlansBenefitsHeading: "আপোনাৰ প্ৰস্তুতিৰ প্ৰৱেশাধিকাৰ বাছনি কৰক", premiumPlansBenefitDailyTitle: "দৈনিক মক টেষ্টৰ প্ৰৱেশাধিকাৰ", premiumPlansBenefitDailyText: "Starter আৰু Standard প্লেনত প্ৰতিদিনে সীমাহীন মক টেষ্টৰ সুবিধা অন্তৰ্ভুক্ত আছে।", premiumPlansBenefitUnlimitedTitle: "Pro-ৰ সৈতে সীমাহীন প্ৰৱেশাধিকাৰ", premiumPlansBenefitUnlimitedText: "Pro প্লেনে ৩১ দিনৰ বাবে সীমাহীন মক টেষ্টৰ প্ৰৱেশাধিকাৰ প্ৰদান কৰে।", premiumPlansBenefitFlexibleTitle: "নমনীয় প্ৰস্তুতি", premiumPlansBenefitFlexibleText: "আপোনাৰ পৰীক্ষাৰ প্ৰস্তুতিৰ সময়সূচীৰ সৈতে মিল থকা প্লেনৰ সময়সীমা বাছনি কৰক।",
      premiumPlansPaymentHeading: "সহজ আৰু স্বচ্ছ মূল্য নিৰ্ধাৰণ:", premiumPlansPaymentChoice: "আপোনাৰ পছন্দৰ প্লেনটো বাছনি কৰি এবাৰতে পেমেণ্ট কৰক।", premiumPlansPaymentStarterStandard: "Starter আৰু Standard প্লেনত প্ৰতিদিনে সীমাহীন মক টেষ্টৰ সুবিধা আছে।", premiumPlansPaymentPro: "Pro প্লেনে ৩১ দিনৰ বাবে সীমাহীন মক টেষ্টৰ প্ৰৱেশাধিকাৰ প্ৰদান কৰে।",
      
      // EXISTING IMPORT, REVIEW, LOGIN AND PREMIUM UI — ASSAMESE
      importJson: "JSON আমদানি কৰক", importTitle: "JSON ৰ পৰা প্ৰশ্ন আমদানি কৰক", importHelp: "এটা প্ৰশ্ন তালিকা বা সম্পূৰ্ণ টেষ্ট অবজেক্ট পেষ্ট কৰক। আমদানিৰ আগতে প্ৰতিটো যাচাই কৰা হয়।", importFormatToggle: "JSON ৰূপ", importPasteLabel: "JSON", importConfirmBtn: "আমদানি কৰক", importEmpty: "প্ৰথমে JSON পেষ্ট কৰক।", importInvalid: "অবৈধ JSON — বানান পৰীক্ষা কৰি পুনৰ চেষ্টা কৰক।", importInvalidShape: "এটা প্ৰশ্ন তালিকা বা questions থকা টেষ্ট অবজেক্ট দিয়ক।", importNoQuestions: "JSON-ত কোনো প্ৰশ্ন পোৱা নগ'ল।", importSuccess: "{n} টা প্ৰশ্ন আমদানি কৰা হ'ল।", importRuleQ: "q — প্ৰয়োজনীয়, ইংৰাজী লিখনী", importRuleOptions: "options — ঠিক ৪টা ষ্ট্ৰিং", importRuleAnswer: "answer — ০ ৰ পৰা ৩ (A=0, B=1, C=2, D=3)", importRuleType: 'type — ঐচ্ছিক: "math" বা "reasoning"', importRuleLatex: "latex — ঐচ্ছিক, কেৱল math ৰ বাবে", importRuleImage: "imageBase64 — ঐচ্ছিক, data:image/... (সৰ্বোচ্চ ~500KB)",
      reviewAnswers: "উত্তৰসমূহ পৰ্যালোচনা কৰক", reviewHide: "পৰ্যালোচনা লুকুৱাওক", reviewCorrectAnswer: "শুদ্ধ উত্তৰ", reviewYourAnswer: "আপোনাৰ উত্তৰ", reviewExplanation: "ব্যাখ্যা", reviewExplanationLoading: "ব্যাখ্যা প্ৰস্তুত হৈ আছে…", reviewExplanationFailed: "ব্যাখ্যা উপলব্ধ নহয়।", prevPage: "পূৰ্বৱৰ্তী", nextPage: "পৰৱৰ্তী", pageOf: "পৃষ্ঠা {a} / {b}", showHint: "সূত্ৰ দেখুৱাওক", hintLoading: "সূত্ৰ প্ৰস্তুত হৈ আছে…", submittedEyebrow: "জমা দিয়া হৈছে", submittedTitle: "পৰীক্ষা জমা দিয়া হৈছে", submittedBody: "আপোনাৰ পৰীক্ষা জমা দিয়া হৈছে। অনুগ্ৰহ কৰি সংশ্লিষ্ট হোৱাটছএপ গোটত ফলাফলৰ বাবে অপেক্ষা কৰক।",
      navDashboard: "ডেশব'ৰ্ড", navPremium: "প্ৰিমিয়াম", loginWelcomeBack: "পুনৰ স্বাগতম", loginWelcomeSub: "পৰীক্ষা দিবলৈ আৰু আপোনাৰ অগ্ৰগতি অনুসৰণ কৰিবলৈ ছাইন ইন কৰক।", continueWithGoogle: "Google ৰ সৈতে আগবাঢ়ক", orDivider: "বা", tabSignIn: "ছাইন ইন", tabSignUp: "একাউণ্ট সৃষ্টি কৰক", createAccountTitle: "আপোনাৰ একাউণ্ট সৃষ্টি কৰক", createAccountSub: "চিৰদিনৰ বাবে বিনামূলীয়া। ক্ৰেডিট কাৰ্ডৰ প্ৰয়োজন নাই।", fullNameLabel: "সম্পূৰ্ণ নাম", emailLabel: "ইমেইল", passwordLabel: "পাছৱৰ্ড", forgotPassword: "পাছৱৰ্ড পাহৰিলে?", signupTermsAgree: "একাউণ্ট সৃষ্টি কৰি আপুনি আমাৰ", termsWord: "চৰ্তাৱলী", privacyWord: "গোপনীয়তা", whatsappRequiredHint: "আৱশ্যক — আমি কেৱল পৰীক্ষাৰ সমস্যাৰ বিষয়ে আপোনাৰ সৈতে যোগাযোগ কৰিম", whatsappInvalid: "বৈধ WhatsApp নম্বৰ দিয়ক", passwordShort: "পাছৱৰ্ড কমেও ৬টা আখৰৰ হ'ব লাগিব", nameRequired: "অনুগ্ৰহ কৰি আপোনাৰ নাম দিয়ক", signInRequired: "ছাইন ইন আৱশ্যক", signInToTake: "এই পৰীক্ষাত অংশ ল'বলৈ ছাইন ইন কৰক", freeTests: "বিনামূলীয়া পৰীক্ষাসমূহ", freeTest: "বিনামূলীয়া", completeProfileTitle: "আপোনাৰ প্ৰ'ফাইল সম্পূৰ্ণ কৰক", completeProfileSub: "আগবাঢ়িবলৈ কেৱল WhatsApp আৱশ্যক।", profileSaved: "প্ৰ'ফাইল সংৰক্ষণ কৰা হ'ল", signOutConfirmTitle: "ছাইন আউট কৰিবনে?", signOutConfirmSub: "আপুনি নিশ্চিতভাৱে ছাইন আউট কৰিব বিচাৰে নেকি?", signOutConfirmBtn: "ছাইন আউট", premiumHeading: "প্ৰিমিয়াম", premiumSub: "এটা সাশ্ৰয়ী প্লেনেৰে সকলো মক টেষ্ট আনলক কৰক।", premiumActive: "প্ৰিমিয়াম সক্ৰিয়", premiumInactive: "কোনো সক্ৰিয় প্লেন নাই", premiumChoosePlan: "প্লেন বাছনি কৰক", premiumPayCta: "WhatsApp-ত পেমেণ্ট কৰক", premiumMyRequests: "মোৰ অনুৰোধসমূহ", premiumRequiredTitle: "আপুনি বিনামূলীয়া ট্ৰায়েল ব্যৱহাৰ কৰি শেষ কৰিছে", premiumRequiredBody: "এই আৰু আন সকলো মক টেষ্টত সীমাহীন প্ৰৱেশাধিকাৰৰ বাবে Premium-লৈ আপগ্ৰেড কৰক।", premiumGoToPanel: "Premium-লৈ যাওক", ebooksHeading: "ইবুক আৰু গাইডবুক", ebooksSub: "আপোনাৰ পৰীক্ষাৰ প্ৰস্তুতি উন্নত কৰিবলৈ বাছনি কৰা গাইডসমূহ।", ebookBuy: "WhatsApp-ত কিনক", ebookView: "চাওক", premQuotaHeading: "দৈনিক পৰীক্ষাৰ কোটা", premQuotaUnlimited: "আপোনাৰ সকলো পৰীক্ষাত সীমাহীন প্ৰৱেশাধিকাৰ আছে।", premQuotaUsedOf: "আজি {used} / {quota} টা বিনামূলীয়া পৰীক্ষা ব্যৱহাৰ কৰা হৈছে", premQuotaRemaining: "{n} টা পৰীক্ষা বাকী — মাজনিশা IST-ত পুনৰ আৰম্ভ হ'ব।", premQuotaExhausted: "কোটা শেষ। সীমাহীন প্ৰৱেশাধিকাৰৰ বাবে Premium-লৈ আপগ্ৰেড কৰক।", premExpiringSoon: "সতৰ্কতা", premRenew: "নৱীকৰণ",
      
      // HOMEPAGE ABOUT SECTION + FOOTER — ASSAMESE
      homeAboutLabel: "মঞ্চৰ বিষয়ে",
      homeAboutHeading: "PrepareKora.in-ৰ বিষয়ে",
      homeAboutLead: "আত্মবিশ্বাসেৰে অনুশীলন, শিকন আৰু প্ৰস্তুতিৰ বাবে এটা সহজ মঞ্চ।",
      homeAboutP1: "PrepareKora হৈছে ADRE, অসম আৰক্ষী, SSC আৰু ৰে'লৱে পৰীক্ষাৰ দৰে প্ৰতিযোগিতামূলক পৰীক্ষাৰ প্ৰস্তুতি চলোৱা ছাত্ৰ-ছাত্ৰীসকলক সহায় কৰিবলৈ নিৰ্মিত এটা অনলাইন মক-টেষ্ট প্লেটফৰ্ম। ছাত্ৰ-ছাত্ৰীসকলে উপলব্ধ মক টেষ্টসমূহ চাব পাৰে, প্ৰশ্নৰ অনুশীলন কৰিব পাৰে আৰু পৰীক্ষা জমা দিয়াৰ পিছত নিজৰ প্ৰদৰ্শন পৰ্যালোচনা কৰিব পাৰে।",
      homeAboutP2: "এই প্লেটফৰ্মে অসমীয়া আৰু ইংৰাজী ভাষা সমৰ্থন কৰে, যাৰ ফলত ছাত্ৰ-ছাত্ৰীসকলে নিজৰ সুবিধাজনক ভাষাত অনুশীলন কৰিব পাৰে। পৰীক্ষাৰ প্ৰস্তুতি সহজ আৰু সকলোৰে বাবে সুলভ কৰি তোলাই আমাৰ লক্ষ্য।",
      homeAboutBottomLine: "লক্ষ্যভিত্তিক অনুশীলন। সহজ অভিজ্ঞতা। উন্নত প্ৰস্তুতি।",
      homeFooterTagline: "পৰীক্ষাৰ প্ৰস্তুতিৰ বাবে এক লক্ষ্যভিত্তিক স্থান।",
      homeFooterNavAria: "ফুটাৰ নেভিগেচন",

      // DASHBOARD — ASSAMESE
      dashSignInRequired: "ছাইন ইন আৱশ্যক",
      dashSignInRequiredSub: "আপোনাৰ ডেশ্বব'ৰ্ড চাবলৈ ছাইন ইন কৰক।",
      dashFreeAccount: "বিনামূলীয়া একাউণ্ট",
      dashNoActivePlan: "কোনো সক্ৰিয় প্লেন নাই",
      dashUnlockEveryPremium: "Premium-ৰ সৈতে প্ৰতিটো টেষ্ট ছিৰিজ আনলক কৰক।",
      dashGetPremium: "Premium লাভ কৰক",
      dashTestsTaken: "দিয়া পৰীক্ষা",
      dashAverageScore: "গড় নম্বৰ",
      dashBestScore: "শ্ৰেষ্ঠ নম্বৰ",
      dashTabPerformance: "কাৰ্যক্ষমতা",
      dashTabPurchases: "ক্ৰয়",
      dashScoreTrend: "নম্বৰৰ প্ৰৱণতা",
      dashStrengthsWeaknesses: "শক্তি আৰু দুৰ্বলতা",
      dashRecentTests: "শেহতীয়া পৰীক্ষা",
      dashRecommendedPractice: "পৰামৰ্শিত অনুশীলন",
      dashPremiumStatus: "আপোনাৰ Premium অৱস্থা",
      dashChoosePlanSub: "প্ৰতিটো মক টেষ্ট আনলক কৰক। এটা পেমেণ্ট, আপোনাৰ প্লেনৰ সময়ত অসীম চেষ্টা।",
      dashLoadingPlans: "প্লেনসমূহ লোড হৈ আছে…",
      dashConfirmPay: "নিশ্চিত কৰি পেমেণ্ট কৰক",
      dashWhatsAppLabel: "হোৱাটছএপ",
      dashPaymentHint: "পেমেণ্ট WhatsApp-ৰ জৰিয়তে কৰা হয়। WhatsApp-ত দেখুওৱা নম্বৰলৈ UPI ট্ৰেন্সফাৰ পঠিয়াওক, তাৰ পিছত UTR / স্ক্ৰীনশ্বট শ্বেয়াৰ কৰক। প্ৰশাসকে কেইঘণ্টামানৰ ভিতৰত পৰীক্ষা কৰি আপোনাৰ প্লেন সক্ৰিয় কৰিব।",
      dashNoPurchases: "এতিয়ালৈকে কোনো ক্ৰয় নাই — ইবুক, পাঠ্যক্ৰম আৰু পেমেণ্ট ইয়াত দেখুৱা হ'ব।",
      dashEbooksLabel: "ইবুক",
      dashBrowseCatalogHint: "ক্ৰয় ইয়াত যোগ কৰিবলৈ আমাৰ ইবুক কেটালগ চাওক।",
      dashBrowseEbooks: "ইবুক চাওক",
      dashAccountDetails: "একাউণ্টৰ বিৱৰণ",
      dashWhatsAppOptional: "হোৱাটছএপ (ঐচ্ছিক)",
      dashDob: "জন্ম তাৰিখ",
      dashPinCode: "PIN ক'ড",
      dashSaveChanges: "পৰিৱৰ্তনসমূহ চেছ কৰক",
      dashSecurity: "সুৰক্ষা",
      dashChangePassHint: "পাছৱৰ্ড সলনি কৰিলে আপোনাৰ ইমেইললৈ এটা ৰিছেট লিংক পঠোৱা হয়।",
      dashChangePassword: "পাছৱৰ্ড সলনি কৰক",
      dashDangerZone: "বিপদ অঞ্চল",
      dashDeleteAccountWarning: "একাউণ্ট মচি পেলালে আপোনাৰ কুইজৰ ইতিহাস, কাৰ্যক্ষমতাৰ পৰিসংখ্যা, চাবস্ক্ৰিপচনৰ প্ৰৱেশ আৰু এফিলিয়েট তথ্য আঁতৰোৱা হয়। ই ৭ দিনৰ অনুগ্ৰহ সময়সহ নিৰ্ধাৰিত হয় — বাতিল কৰিবলৈ ৭ দিনৰ ভিতৰত পুনৰ লগ ইন কৰক।",
      dashDeleteMyAccount: "মোৰ একাউণ্ট মচক",
      dashChangePassTitle: "পাছৱৰ্ড সলনি কৰক",
      dashChangePassSub: "আপোনাৰ বৰ্তমানৰ পাছৱৰ্ড দিয়ক, তাৰ পিছত নতুন এটা বাছনি কৰক।",
      dashCurrentPassword: "বৰ্তমানৰ পাছৱৰ্ড",
      dashNewPassword: "নতুন পাছৱৰ্ড",
      dashConfirmNewPassword: "নতুন পাছৱৰ্ড নিশ্চিত কৰক",
      dashUpdatePassword: "পাছৱৰ্ড আপডেট কৰক",
      dashDeleteAccountTitle: "একাউণ্ট মচিবনে?",
      dashDeleteAccountSub: "ই আপোনাৰ একাউণ্ট, প্ৰ'ফাইল, কুইজৰ ইতিহাস আৰু লগইন কাৰ্যকলাপ আঁতৰায়। এই কাৰ্য অপৰিৱৰ্তনীয়।",
      dashDeleteAccountHint: "নিশ্চিত কৰিবলৈ আপোনাৰ বৰ্তমানৰ পাছৱৰ্ড দিয়ক।",
      dashDeletePermanently: "স্থায়ীভাৱে মচক",
            // DASHBOARD DYNAMIC — ASSAMESE
      dashTrendSubLine: "{tests} · {questions}",
      dashTestsUnit: "{n} টা পৰীক্ষা",
      dashSubjectCount: "{n} টা পৰীক্ষা",
      dashRecentMeta: "{c}/{t} শুদ্ধ",
      dashAllTestsAttempted: "আপুনি উপলব্ধ সকলো পৰীক্ষা দিছে। শুভকামনা!",
      dashTakeTestHint: "আপোনাৰ শক্তি আৰু দুৰ্বলতা ইয়াত চাবলৈ এটা পৰীক্ষা দিয়ক।",
      dashNoTestsYet: "এতিয়ালৈকে কোনো পৰীক্ষা দিয়া নাই। মুখ্য পৃষ্ঠাৰ পৰা এটা বিনামূলীয়া পৰীক্ষাৰে আৰম্ভ কৰক।",
      dashGooglePasswordBtn: "Google-ৰ সৈতে ছাইন ইন কৰা হৈছে",
      dashGooglePasswordTitle: "আপুনি Google-ৰ সৈতে ছাইন ইন কৰে — সলনি কৰিবলৈ কোনো পাছৱৰ্ড নাই।",
      dashGoogleDeleteHint: "মচি পেলোৱাৰ আগতে Google-ৰ সৈতে পুনৰ নিশ্চিত কৰিবলৈ কোৱা হ'ব।",
      dashDeleteCannotUndo: "এই কাৰ্য অপৰিৱৰ্তনীয়।",
      dashPasswordChanged: "পাছৱৰ্ড সফলভাৱে সলনি হ'ল",
      dashAccountDeleted: "একাউণ্ট মচা হ'ল। বিদায়।",
      dashPasswordUnavailable: "এই একাউণ্টৰ বাবে পাছৱৰ্ড সলনি উপলব্ধ নহয়।",
      errCurrentPasswordIncorrect: "বৰ্তমানৰ পাছৱৰ্ড ভুল",
      errWeakPassword: "নতুন পাছৱৰ্ড অতি দুৰ্বল (কমেও ৬ আখৰ)",
      errReauthRequired: "অনুগ্ৰহ কৰি পুনৰ ছাইন ইন কৰি চেষ্টা কৰক",
      errTooManyRequests: "অতি বহু চেষ্টা। পিছত পুনৰ চেষ্টা কৰক।",
      errAccountNotFound: "একাউণ্ট পোৱা নগ'ল",
      errCancelled: "বাতিল কৰা হ'ল",
      errGeneric: "কিবা এটা ভুল হ'ল",
      errEnterCurrentPassword: "আপোনাৰ বৰ্তমানৰ পাছৱৰ্ড দিয়ক",
      errPasswordMinLength: "নতুন পাছৱৰ্ড কমেও ৬ আখৰৰ হ'ব লাগিব",
      errPasswordsMismatch: "নতুন পাছৱৰ্ডসমূহ মিল নাই",
      errNewPasswordSameAsCurrent: "নতুন পাছৱৰ্ড বৰ্তমানৰ পৰা বেলেগ হ'ব লাগিব",
      errNotSignedIn: "ছাইন ইন কৰা নাই",
      errFailedToSave: "চেছ কৰিব পৰা নগ'ল",
      errInvalidWhatsappFull: "বৈধ WhatsApp নম্বৰ দিয়ক (১০–১৫ অংক)",
      premStatusApproved: "অনুমোদিত",
      premStatusRejected: "প্ৰত্যাখ্যাত",
      premStatusPending: "বিচাৰাধীন",
      premLoadFailed: "Premium তথ্য লোড কৰিব পৰা নগ'ল। ৰিফ্ৰেশ্ব কৰি পুনৰ চেষ্টা কৰক।",
      premNoPlans: "বৰ্তমান কোনো প্লেন উপলব্ধ নাই।",
      premNoRequests: "এতিয়ালৈকে কোনো অনুৰোধ নাই।",
      premPlanDaysLine: "{days} দিন · অসীম মক টেষ্ট",
      premRequestSubmitted: "জমা দিয়া হৈছে {date}",
      premRejectionReason: "কাৰণ: {reason}",
      premBannerActive: "Premium সক্ৰিয়",
      premBannerExpired: "Premium ম্যাদোত্তীৰ্ণ",
      premBannerNoPlan: "কোনো সক্ৰিয় প্লেন নাই",
      premDaysLeft: "{n} দিন বাকী",
      premExpiresOn: "{date}-ত ম্যাদ শেষ",
      premLastPlanExpired: "আপোনাৰ শেষৰ প্লেন {date}-ত ম্যাদোত্তীৰ্ণ হৈছিল।",
      premChoosePlanToRenew: "নৱীকৰণ কৰিবলৈ তলৰ পৰা এটা প্লেন বাছনি কৰক।",
      premFreePlanHint: "আপুনি বিনামূলীয়া প্লেনত আছে। প্ৰতিটো মক টেষ্ট আনলক কৰিবলৈ তলৰ পৰা এটা প্লেন বাছনি কৰক।",
      premBannerEndedOn: "আপোনাৰ প্লেন {date}-ত শেষ হৈছিল। প্ৰৱেশ ঘূৰাই পাবলৈ নৱীকৰণ কৰক।",
      premChoosePlanFirst: "প্ৰথমে এটা প্লেন বাছনি কৰক।",
      premEnterNameMin: "আপোনাৰ নাম দিয়ক (কমেও ২ আখৰ)।",
      premEnterValidWhatsapp: "বৈধ WhatsApp নম্বৰ দিয়ক (১০–১৫ অংক)।",
      premPleaseSignIn: "অনুগ্ৰহ কৰি পুনৰ ছাইন ইন কৰক।",
      premSubmitFailed: "অনুৰোধ জমা দিব পৰা নগ'ল।",
      premActiveBadge: "সক্ৰিয়",
      premYouArePremium: "আপুনি Premium.",
      dashSignInRequired: "ছাইন ইন আৱশ্যক",
      dashSignInRequiredSub: "আপোনাৰ ডেশ্বব'ৰ্ড চাবলৈ ছাইন ইন কৰক।",
      dashSignInBtn: "ছাইন ইন",
      dashQuestionPlural: "প্ৰশ্ন",
      premRequestSuccess: "অনুৰোধ জমা দিয়া হ'ল। WhatsApp-ত পেমেণ্ট সম্পূৰ্ণ কৰক।"
    }
  };

  const CACHE_KEY = "pk_translate_cache_v1";
  const MAX_CACHE = 1000;
  let cache = {};

  try {
    const saved = localStorage.getItem(CACHE_KEY);
    if (saved) cache = JSON.parse(saved) || {};
  } catch (e) { cache = {}; }

  function saveCache() {
    try {
      const keys = Object.keys(cache);
      if (keys.length > MAX_CACHE) {
        const trimmed = {};
        keys.slice(-MAX_CACHE).forEach(function (k) { trimmed[k] = cache[k]; });
        cache = trimmed;
      }
      localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
    } catch (e) { /* quota */ }
  }

  function readSaved() {
    try {
      const saved = localStorage.getItem("pk_lang");
      if (saved === "as" || saved === "en") return saved;
    } catch (e) { /* ignore */ }
    return "en";
  }

  const PK = {
    lang: readSaved(),

    t: function (key, vars) {
      const pack = STRINGS[this.lang] || STRINGS.en;
      let text = pack[key] !== undefined ? pack[key] : (STRINGS.en[key] || key);
      if (vars) {
        Object.keys(vars).forEach(function (name) {
          text = text.split("{" + name + "}").join(vars[name]);
        });
      }
      return text;
    },

    locale: function () {
      return this.lang === "as" ? "as-IN" : "en-IN";
    },

    translate: async function (text, target) {
      target = target || this.lang;
      if (!text || typeof text !== "string") return text;
      if (target === "en") return text;

      const key = target + ":" + text.trim();
      if (cache[key]) return cache[key];

      try {
        const result = await window.PK_API.translate(text, target, "en");
        const translated =
          (result && result.translated && String(result.translated).trim()) || text;
        cache[key] = translated;
        saveCache();
        return translated;
      } catch (err) { return text; }
    },

    translateMany: async function (items, target) {
      target = target || this.lang;
      if (!Array.isArray(items)) return [];
      if (target === "en") return items;

      const results = new Array(items.length);
      const pending = [];

      items.forEach(function (item, i) {
        if (!item || typeof item !== "string") { results[i] = item; return; }
        const key = target + ":" + item.trim();
        if (cache[key]) results[i] = cache[key];
        else pending.push({ index: i, text: item });
      });

      if (!pending.length) return results;

      const BATCH = 5;
      for (let i = 0; i < pending.length; i += BATCH) {
        const slice = pending.slice(i, i + BATCH);
        const translated = await Promise.all(
          slice.map(function (entry) { return PK.translate(entry.text, target); })
        );
        slice.forEach(function (entry, j) { results[entry.index] = translated[j]; });
      }
      return results;
    },

    setLang: async function (newLang) {
      if (newLang !== "en" && newLang !== "as") return;
      if (newLang === this.lang) return;

      const body = document.body;

      // Wait for the target font to load BEFORE switching — prevents reflow jump
      if (newLang === "as") {
        try {
          if (document.fonts && document.fonts.load) {
            const fontKey = (document.documentElement.dataset.assameseFont === "rangmon") ? "Rangmon" : "Jyotirupa";
            await Promise.race([
              document.fonts.load('16px "' + fontKey + '"'),
              new Promise(function (r) { setTimeout(r, 800); })
            ]);
          }
        } catch (e) {}
        if (!document.documentElement.dataset.assameseFont) {
          document.documentElement.dataset.assameseFont = "jyotirupa";
        }
      }

      // Fade out
      if (body) {
        body.classList.add("pk-assamese-font-transition");
        body.classList.add("pk-assamese-font-hidden");
      }

      await new Promise(function (r) { setTimeout(r, 150); });

      this.lang = newLang;
      try { localStorage.setItem("pk_lang", newLang); } catch (e) {}

      applyAll();

      document.dispatchEvent(new CustomEvent("pk:langchange", {
        detail: { lang: newLang }
      }));

      // Fade in
      await new Promise(function (r) { setTimeout(r, 30); });
      if (body) {
        body.classList.remove("pk-assamese-font-hidden");
        setTimeout(function () { body.classList.remove("pk-assamese-font-transition"); }, 250);
      }
    },

    clearCache: function () {
      cache = {};
      try { localStorage.removeItem(CACHE_KEY); } catch (e) { /* ignore */ }
    }
  };

  window.PK = PK;

  // Load the Assamese font selected in Admin Settings.
  function applyAssameseFontPreference(font) {
    const root = document.documentElement;
    const nextFont = font === "rangmon" ? "rangmon" : "jyotirupa";

    if (root.dataset.assameseFont === nextFont) return;

    const body = document.body;

    if (!body || root.lang !== "as") {
      root.dataset.assameseFont = nextFont;
      return;
    }

    body.classList.add("pk-assamese-font-transition");
    void body.offsetWidth;
    body.classList.add("pk-assamese-font-hidden");

    window.setTimeout(function () {
      root.dataset.assameseFont = nextFont;
      window.setTimeout(function () {
        body.classList.remove("pk-assamese-font-hidden");
        window.setTimeout(function () {
          body.classList.remove("pk-assamese-font-transition");
        }, 220);
      }, 30);
    }, 180);
  }

  async function loadAssameseFontPreference() {
    const root = document.documentElement;
    root.dataset.assameseFont = "jyotirupa";

    try {
      const res = await fetch(
        "https://preparekora-api.yadavsubba2003.workers.dev/api/settings",
        { headers: { Accept: "application/json" } }
      );

      if (!res.ok) return;
      const data = await res.json();
      applyAssameseFontPreference(data.assameseFont);
    } catch (e) {
      // Keep Jyotirupa as the default.
    }
  }

  loadAssameseFontPreference();

  function applyAll() {
    document.documentElement.lang = PK.lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = PK.t(el.dataset.i18n);
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = PK.t(el.dataset.i18nHtml);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", PK.t(el.dataset.i18nPlaceholder));
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (el) {
      el.setAttribute("aria-label", PK.t(el.dataset.i18nAriaLabel));
    });

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      const active = btn.dataset.lang === PK.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  document.addEventListener("click", function (event) {
    const btn = event.target.closest(".lang-btn");
    if (!btn) return;
    const next = btn.dataset.lang;
    if (next) PK.setLang(next);
  });

  document.addEventListener("DOMContentLoaded", applyAll);
  if (document.readyState !== "loading") applyAll();
})();
