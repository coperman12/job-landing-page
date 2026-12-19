// Two-language support (English default, Hebrew RTL).
// HTML holds the English text; elements marked data-i18n="key" get swapped from this dictionary.
// Attributes use data-i18n-attr="attr:key;attr2:key2".
export type Lang = 'en' | 'he';

const STORAGE_KEY = 'lang';

const en = {
  'meta.title': 'Roy Cuperman | Team Lead & Senior .NET Developer',
  'meta.description': 'Roy Cuperman - Team Lead and Senior Full Stack Developer (C# / .NET / SQL Server) with 14+ years in hi-tech. Looking for a Team Lead or Senior .NET Developer role.',
  'skip': 'Skip to content',
  'aria.home': 'Back to top',
  'aria.nav': 'Main navigation',
  'aria.lang': 'החלפה לעברית',
  'aria.theme': 'Toggle dark mode',
  'aria.menu': 'Open menu',
  'lang.button': 'עב',

  'aria.homepage': 'Back to the main page',
  'pf.meta.title': 'Portfolio | Roy Cuperman',
  'pf.meta.description': 'Roy Cuperman - portfolio: a bilingual accessible job-search site (ASP.NET Core, TypeScript, Supabase), two Garmin watch faces sold in the Connect IQ Store, and RepoAsk, a RAG app that answers questions about a GitHub repository.',
  'pf.eyebrow': 'Selected work',
  'pf.title': 'Portfolio',
  'pf.lead': 'Projects I designed and built end to end, using Claude Code as an AI pair programmer. Each one goes from idea to something people can open, with the decisions behind it explained.',
  'pf.jump.landing': 'Job-search site',
  'pf.jump.garmin': 'Garmin watch faces',
  'pf.jump.repoask': 'RepoAsk',
  'pf.landing.title': 'A bilingual, accessible job-search site',
  'pf.landing.meta': 'Full stack · 2026 · live',
  'pf.landing.sum': 'The site you are on. A landing page that markets me to recruiters, with a contact form that really works, in English and Hebrew (RTL), light and dark.',
  'pf.landing.p1': 'Contact form: client and server validation, honeypot and rate limiting, saved in Supabase. The secret key lives only on the server.',
  'pf.landing.p2': 'Accessibility menu: colors, text size, motion, keyboard navigation and read-aloud, built toward WCAG 2.1 AA.',
  'pf.landing.p3': 'Every new message sends me an email, through a Supabase webhook and an n8n workflow.',
  'pf.landing.p4': 'Docker behind Traefik on my own VPS, with HTTPS, a strict CSP, and GitHub Actions that test and deploy on every push.',
  'pf.landing.link': 'Source code on GitHub',
  'pf.landing.link2': 'Open the live site',
  'pf.landing.alt': 'The main page of the job-search site, with the hero section and the photo',
  'pf.garmin.title': 'All-in Live, watch faces for Garmin',
  'pf.garmin.meta': 'Embedded · Monkey C · 2026',
  'pf.garmin.sum': 'Two configurable watch faces, All-in Live Digital and All-in Live Analog, for 41 round AMOLED Garmin models. Built from scratch on the Connect IQ SDK and sold in the Connect IQ Store, with a 3-day free trial.',
  'pf.garmin.p1': '4 layouts, 6 data slots and 15 metrics to choose from: heart rate, stress, Body Battery, steps and more.',
  'pf.garmin.p2': 'A live background drawn in code that follows the time of day, the weather and the heart-rate zone.',
  'pf.garmin.p3': 'Settings in two places, the phone app and a menu on the watch, both writing the same properties. 8 languages.',
  'pf.garmin.p4': 'Build and test tooling in Python and Bash: one command builds all 41 models, and simulator screenshots are scripted.',
  'pf.garmin.p5': 'All-in Live Analog shows the same data behind analog hands, in 8 hand styles, from skeleton to jet turbine.',
  'pf.garmin.link': 'Screenshots and code excerpts on GitHub',
  'pf.garmin.note': 'The source code is private because the watch faces are sold in the Connect IQ Store. Happy to walk through it in an interview.',
  'pf.garmin.alt1': 'All-in Live Digital with the morning background',
  'pf.garmin.alt2': 'All-in Live Digital with the midday background',
  'pf.garmin.alt3': 'All-in Live Analog with skeleton hands',
  'pf.garmin.alt4': 'All-in Live Analog with jet turbine hands',
  'pf.garmin.cap': 'Top: All-in Live Digital, morning and midday backgrounds. Bottom: All-in Live Analog, skeleton and jet turbine hands. Connect IQ simulator.',
  'pf.repoask.title': 'RepoAsk, ask a GitHub repository anything',
  'pf.repoask.meta': 'AI · RAG · Full stack · 2026',
  'pf.repoask.sum': 'A web app that answers questions about a private GitHub repository in natural language, and shows the exact code each answer relies on.',
  'pf.repoask.p1': 'RAG pipeline: files are split into chunks with line ranges, embedded, and stored in PostgreSQL with pgvector for similarity search.',
  'pf.repoask.p2': 'Answers cite their sources, with links to the exact lines on GitHub. A question with no support in the code gets "not found", not a guess.',
  'pf.repoask.p3': 'A semantic cache over the question history: a rephrased question is answered in under 0.1 seconds instead of about 4, plus related and popular questions.',
  'pf.repoask.p4': 'Sign-in with per-user access to chosen repositories, login and daily-question limits, a read-only GitHub token, and Docker deployment.',
  'pf.repoask.p5': 'Documented like a real project: architecture diagram, 7 user stories, a requirements spec, and 25 automated tests.',
  'pf.repoask.note': 'The code is in a private repository. A live demo and a walkthrough of the architecture are available on request.',
  'pf.repoask.alt': 'RepoAsk answering a question about a repository, with the cited code sources listed below the answer',
  'pf.repoask.cap': 'An answer served from the cache, with the cited sources and related questions.',
  'pf.cta.title': 'Want to see more, or talk about a role?',
  'pf.cta.text': 'I am happy to walk through any of these projects, including the private code.',

  'nav.strengths': 'Strengths',
  'nav.experience': 'Experience',
  'nav.stack': 'Tech',
  'nav.projects': 'Portfolio',
  'nav.learning': 'Learning',
  'nav.contact': 'Contact',

  'hero.status': 'Open to new opportunities',
  'hero.hi': "Hi there, I'm",
  'hero.name': 'Roy Cuperman',
  'hero.lead': '14+ years in hi-tech. I led a team of 10 developers at Commbox while staying hands-on in the code, and worked directly with enterprise customers all the way - from specification, through cloud and on-premises deployment, to ongoing support.',
  'hero.cta': "Let's talk",
  'hero.photoAlt': 'Roy Cuperman',
  'hero.badge': 'Team of 10',
  'hero.badgeLead': 'Hands-on Team Lead',

  'stats.years': 'years in hi-tech',
  'stats.team': 'developers in the team I led',
  'stats.mgmt': 'development management roles',
  'stats.commbox': 'years at Commbox',

  'strengths.eyebrow': 'What I bring',
  'strengths.title': 'My strengths',
  's1.title': 'Team leadership',
  's1.text': 'Led a Professional Services team of 10 developers: mentoring, code reviews, architectural guidance and ownership of technical decisions in customer projects.',
  's2.title': 'Full stack in C# / .NET',
  's2.text': 'C#, ASP.NET MVC, .NET Core, REST APIs and Entity Framework on the server, JavaScript on the client. OOP, SOLID and design patterns as the foundation.',
  's3.title': 'Databases',
  's3.text': 'SQL Server throughout my career: table design, T-SQL, stored procedures, LINQ and performance tuning.',
  's4.title': 'Enterprise integrations',
  's4.text': 'Designed and built complex integrations with CRM, BI, Exchange Web Services (EWS) and file sanitization (CDR) systems.',
  's5.title': 'Customer-facing delivery',
  's5.text': 'Requirements, technical specification, cloud and on-premises deployments, ongoing support for large organizations, and work with external vendors.',
  's6.title': 'DevOps & AI',
  's6.text': 'Always learning: Docker, Kubernetes, Jenkins and AWS in the DevOps program, and building AI agents with Claude Code, MCP and n8n in the AI Builder program.',

  'exp.eyebrow': '14+ years',
  'exp.title': 'My journey',
  'exp.commbox': 'Led a team of 10 developers while remaining a hands-on developer. Worked directly with enterprise customers, deployed the platform in the cloud and on-premises, and built integrations with CRM, BI, EWS and CDR.',
  'exp.weekend': 'Managed web development, including external vendors. Built websites and web apps for mobile and desktop with ASP.NET MVC and RESTful services, on SQL Server with Entity Framework.',
  'exp.hoogel': 'Managed development of a classes and hobbies website, including external vendors. ASP.NET on an N-tier architecture, with T-SQL on SQL Server.',
  'exp.telline': 'Developed and maintained web and mobile sites in ASP.NET MVC, including telesport.co.il and livegames.co.il, as well as IVR systems.',

  'stack.eyebrow': 'My toolbox',
  'stack.title': 'Technologies',

  'learn.eyebrow': 'Always learning',
  'learn.title': 'Education & training',
  'learn.inProgress': 'In progress',
  'learn.ai': 'Building AI agents with Claude Code and MCP, prompt and context engineering, and automations in n8n.',
  'learn.devops': 'Linux, Git, Docker, Jenkins, CI/CD, Kubernetes, AWS and Ansible.',
  'learn.ruppin.title': 'Software Engineering Practitioner',
  'learn.ruppin.meta': 'Ruppin Academic Center · 2009 – 2011',
  'learn.ruppin': 'The foundation: programming, data structures and databases.',

  'proj.eyebrow': 'Built in my free time',
  'proj.title': 'Side projects',
  'proj.garmin.title': 'All-in Live, watch faces for Garmin',
  'proj.garmin.text': 'Two configurable watch faces, All-in Live Digital and All-in Live Analog, sold in the Connect IQ Store for 41 round AMOLED Garmin models. 4 layouts, 15 metrics to choose from, settings on the watch and in the phone app, and a live background drawn in code that follows the time of day, the weather and the heart-rate zone.',
  'proj.garmin.link': 'Screenshots and code excerpts on GitHub',
  'proj.garmin.alt': 'All-in Live Digital on a Garmin watch, with the live evening background',
  'proj.all': 'See the full portfolio',

  'contact.eyebrow': 'Get in touch',
  'contact.title': 'Looking for a Team Lead or a Senior .NET Developer?',
  'contact.text': "Leave your details and I'll get back to you soon. You can also reach me directly on LinkedIn.",

  'form.name': 'Full name',
  'form.email': 'Email',
  'form.phone': 'Phone',
  'form.company': 'Company',
  'form.message': 'Message',
  'form.optional': '(optional)',
  'form.submit': 'Send message',
  'form.err.required': 'This field is required',
  'form.err.name': 'Name must be 2-100 characters',
  'form.err.email': 'Please enter a valid email',
  'form.err.phone': 'Please enter a valid phone number',
  'form.err.company': 'Up to 100 characters',
  'form.err.message': 'Message must be 10-2000 characters',
  'form.sending': 'Sending...',
  'form.success': "Thanks! Your message was received - I'll get back to you soon.",
  'form.failed': 'Sending failed. Please try again in a moment, or reach me on LinkedIn.',
  'form.rateLimited': 'Too many messages were sent. Please try again in a few minutes.',

  'float.cta': 'Leave your details',

  'a11y.open': 'Accessibility menu (Alt+A)',
  'a11y.title': 'Accessibility menu',
  'a11y.close': 'Close accessibility menu',
  'a11y.colors': 'Colors',
  'a11y.colors.default': 'Default',
  'a11y.colors.hcDark': 'High contrast dark',
  'a11y.colors.hcLight': 'High contrast light',
  'a11y.colors.mono': 'Monochrome',
  'a11y.colors.lowSat': 'Low saturation',
  'a11y.text': 'Text',
  'a11y.text.size': 'Text size',
  'a11y.text.smaller': 'Decrease text size',
  'a11y.text.larger': 'Increase text size',
  'a11y.text.spacing': 'Wider spacing',
  'a11y.text.font': 'Readable font',
  'a11y.display': 'Display',
  'a11y.links': 'Highlight links',
  'a11y.headings': 'Highlight headings',
  'a11y.guide': 'Reading guide',
  'a11y.cursor': 'Large cursor',
  'a11y.motion': 'Stop animations',
  'a11y.read': 'Read aloud',
  'a11y.read.page': 'Read the page',
  'a11y.read.click': 'Read on click or Tab',
  'a11y.read.speed': 'Reading speed',
  'a11y.read.slow': 'Slow',
  'a11y.read.normal': 'Normal',
  'a11y.read.fast': 'Fast',
  'a11y.read.reading': 'Reading...',
  'a11y.read.paused': 'Paused',
  'a11y.read.pause': 'Pause',
  'a11y.read.resume': 'Resume',
  'a11y.read.close': 'Turn off read aloud',
  'a11y.read.speedShort': 'Speed',
  'a11y.read.slower': 'Read slower',
  'a11y.read.faster': 'Read faster',
  'a11y.read.noVoice': 'No voice for this language was found on this device. You can add one in the system settings.',
  'a11y.read.unsupported': 'This browser does not support read aloud.',
  'a11y.read.failed': 'Read aloud stopped because of a problem on this device.',
  'a11y.keys': 'Keyboard navigation',
  'a11y.keys.enable': 'Shortcuts and strong focus ring',
  'a11y.keys.note': 'Turns on the number and letter shortcuts listed below, and a bold frame around the focused item',
  'a11y.key.tab': 'Move between links and fields',
  'a11y.key.menu': 'Open or close this menu',
  'a11y.key.esc': 'Close the menu or stop reading',
  'a11y.key.sections': 'Jump to a section',
  'a11y.key.nextPrev': 'Next or previous section',
  'a11y.key.top': 'Top of the page',
  'a11y.key.form': 'Contact form',
  'a11y.key.read': 'Read the page or stop',
  'a11y.hint.default': "The site's regular colors",
  'a11y.hint.hcDark': 'Black background with bright text across the page',
  'a11y.hint.hcLight': 'White background with black text across the page',
  'a11y.hint.mono': 'Removes all color, the page turns shades of gray',
  'a11y.hint.lowSat': 'Softens the colors so they are less intense',
  'a11y.hint.size': 'Makes all the text on the page larger or smaller',
  'a11y.hint.spacing': 'Adds space between lines, letters and words',
  'a11y.hint.font': 'Switches the page to a plain, easy-to-read font',
  'a11y.hint.links': 'Underlines and frames every link on the page',
  'a11y.hint.headings': 'Marks the headings with a background and a side bar',
  'a11y.hint.guide': 'A horizontal band follows the mouse to help you keep your line',
  'a11y.hint.cursor': 'Makes the mouse pointer much bigger',
  'a11y.hint.motion': 'Stops moving, blinking and typing effects on the page',
  'a11y.hint.readPage': 'Reads the page from where you are and scrolls along with the text',
  'a11y.hint.readClick': 'Reads a paragraph you click, text you select, or a link or field you reach with Tab',
  'a11y.hint.speed': 'How fast the page is read aloud. Applies to both reading options above, and can be changed during reading',
  'a11y.hint.reset': 'Returns every option in this menu to its default',
  'a11y.reset': 'Reset all settings',
  'a11y.statement': 'Accessibility statement',
  'a11y.statement.text': 'This site is built with the goal of meeting WCAG 2.1 level AA, the basis of Israeli Standard 5568. It uses semantic HTML for screen readers, works with a keyboard, and offers this menu for adjusting colors, text, motion and read aloud. It has not gone through a formal external accessibility audit, so some issues may remain.',
  'a11y.statement.contact': 'If you run into an accessibility problem, please tell me through the contact form or on LinkedIn, and I will fix it as soon as I can.',
};

export type Key = keyof typeof en;

const he: Record<Key, string> = {
  'meta.title': 'רעי קופרמן | Team Lead & Senior .NET Developer',
  'meta.description': 'רעי קופרמן - ראש צוות ומפתח Full Stack בכיר (C# / .NET / SQL Server) עם 14+ שנות ניסיון בהייטק. מחפש תפקיד Team Lead או Senior .NET Developer.',
  'skip': 'דלג לתוכן',
  'aria.home': 'לראש הדף',
  'aria.nav': 'ניווט ראשי',
  'aria.lang': 'Switch to English',
  'aria.theme': 'החלפת מצב תצוגה',
  'aria.menu': 'פתיחת תפריט',
  'lang.button': 'EN',

  'aria.homepage': 'חזרה לדף הראשי',
  'pf.meta.title': 'תיק עבודות | רעי קופרמן',
  'pf.meta.description': 'רעי קופרמן - תיק עבודות: אתר חיפוש עבודה דו-לשוני ונגיש (ASP.NET Core, TypeScript, Supabase), שני פרצופי שעון ל-Garmin שנמכרים בחנות Connect IQ, ו-RepoAsk, אפליקציית RAG שעונה על שאלות על repository ב-GitHub.',
  'pf.eyebrow': 'עבודות נבחרות',
  'pf.title': 'תיק עבודות',
  'pf.lead': 'פרויקטים שתכננתי ובניתי מקצה לקצה, עם Claude Code כשותף פיתוח מבוסס AI. כל אחד עובר מרעיון למשהו שאפשר לפתוח ולהשתמש בו, וההחלטות שמאחוריו מוסברות.',
  'pf.jump.landing': 'אתר חיפוש העבודה',
  'pf.jump.garmin': 'פרצופי שעון ל-Garmin',
  'pf.jump.repoask': 'RepoAsk',
  'pf.landing.title': 'אתר חיפוש עבודה דו-לשוני ונגיש',
  'pf.landing.meta': 'Full stack · 2026 · באוויר',
  'pf.landing.sum': 'האתר שאתם נמצאים בו. דף נחיתה ששיווק אותי למגייסים, עם טופס יצירת קשר שבאמת עובד, באנגלית ובעברית (RTL), במצב בהיר וכהה.',
  'pf.landing.p1': 'טופס יצירת קשר: ולידציה בצד הלקוח והשרת, honeypot והגבלת קצב, ושמירה ב-Supabase. המפתח הסודי נמצא רק בשרת.',
  'pf.landing.p2': 'תפריט נגישות: צבעים, גודל טקסט, תנועה, ניווט במקלדת והקראה, בנוי לפי WCAG 2.1 ברמה AA.',
  'pf.landing.p3': 'כל הודעה חדשה שולחת לי מייל, דרך webhook של Supabase ו-workflow ב-n8n.',
  'pf.landing.p4': 'Docker מאחורי Traefik על VPS שלי, עם HTTPS, CSP מחמיר, ו-GitHub Actions שבודק ומעלה לאוויר בכל push.',
  'pf.landing.link': 'קוד המקור ב-GitHub',
  'pf.landing.link2': 'פתיחת האתר החי',
  'pf.landing.alt': 'הדף הראשי של אתר חיפוש העבודה, עם אזור הפתיחה והתמונה',
  'pf.garmin.title': 'All-in Live, פרצופי שעון ל-Garmin',
  'pf.garmin.meta': 'Embedded · Monkey C · 2026',
  'pf.garmin.sum': 'שני פרצופי שעון שאפשר להתאים אישית, All-in Live Digital ו-All-in Live Analog, ל-41 דגמי Garmin עגולים עם מסך AMOLED. נבנו מאפס על ה-Connect IQ SDK ונמכרים בחנות Connect IQ, עם 3 ימי ניסיון בחינם.',
  'pf.garmin.p1': '4 פריסות, 6 משבצות נתונים ו-15 מדדים לבחירה: דופק, לחץ, Body Battery, צעדים ועוד.',
  'pf.garmin.p2': 'רקע חי שמצויר בקוד ומשתנה לפי השעה ביום, מזג האוויר ואזור הדופק.',
  'pf.garmin.p3': 'הגדרות בשני מקומות, באפליקציה בטלפון ובתפריט בשעון, ושניהם כותבים לאותם מאפיינים. 8 שפות.',
  'pf.garmin.p4': 'כלי בנייה ובדיקה ב-Python ו-Bash: פקודה אחת בונה את כל 41 הדגמים, וצילומי הסימולטור אוטומטיים.',
  'pf.garmin.p5': 'All-in Live Analog מציג את אותם נתונים מאחורי מחוגים, ב-8 סגנונות, משלד שקוף ועד טורבינת סילון.',
  'pf.garmin.link': 'צילומים וקטעי קוד ב-GitHub',
  'pf.garmin.note': 'קוד המקור פרטי כי הפרצופים נמכרים בחנות Connect IQ. אשמח לעבור עליו יחד בראיון.',
  'pf.garmin.alt1': 'All-in Live Digital עם רקע הבוקר',
  'pf.garmin.alt2': 'All-in Live Digital עם רקע הצהריים',
  'pf.garmin.alt3': 'All-in Live Analog עם מחוגי שלד',
  'pf.garmin.alt4': 'All-in Live Analog עם מחוגי טורבינת סילון',
  'pf.garmin.cap': 'למעלה: All-in Live Digital, רקעי בוקר וצהריים. למטה: All-in Live Analog, מחוגי שלד וטורבינת סילון. צולם בסימולטור Connect IQ.',
  'pf.repoask.title': 'RepoAsk, שואלים repository ב-GitHub כל שאלה',
  'pf.repoask.meta': 'AI · RAG · Full stack · 2026',
  'pf.repoask.sum': 'אפליקציית web שעונה בשפה טבעית על שאלות על repository פרטי ב-GitHub, ומציגה את הקוד המדויק שכל תשובה נשענת עליו.',
  'pf.repoask.p1': 'צנרת RAG: הקבצים מחולקים לקטעים עם טווחי שורות, מקבלים embeddings, ונשמרים ב-PostgreSQL עם pgvector לחיפוש דמיון.',
  'pf.repoask.p2': 'התשובות מצטטות את המקורות, עם קישור לשורות המדויקות ב-GitHub. שאלה שאין לה תמיכה בקוד מקבלת "לא מצאתי", לא ניחוש.',
  'pf.repoask.p3': 'cache סמנטי מעל היסטוריית השאלות: שאלה שנוסחה מחדש נענית בפחות מ-0.1 שנייה במקום כ-4, ובנוסף שאלות קשורות ושאלות פופולריות.',
  'pf.repoask.p4': 'כניסה עם הרשאה לכל משתמש ל-repositories שנבחרו, הגבלת ניסיונות כניסה ושאלות ביום, טוקן GitHub לקריאה בלבד, והעלאה ב-Docker.',
  'pf.repoask.p5': 'מתועד כמו פרויקט אמיתי: תרשים ארכיטקטורה, 7 user stories, מסמך דרישות ו-25 בדיקות אוטומטיות.',
  'pf.repoask.note': 'הקוד ב-repository פרטי. הדגמה חיה וסקירת הארכיטקטורה זמינות לפי בקשה.',
  'pf.repoask.alt': 'RepoAsk עונה על שאלה על repository, עם מקורות הקוד המצוטטים מתחת לתשובה',
  'pf.repoask.cap': 'תשובה שהוגשה מה-cache, עם המקורות המצוטטים ושאלות קשורות.',
  'pf.cta.title': 'רוצים לראות עוד, או לדבר על משרה?',
  'pf.cta.text': 'אשמח לעבור על כל אחד מהפרויקטים, כולל הקוד הפרטי.',

  'nav.strengths': 'חוזקות',
  'nav.experience': 'ניסיון',
  'nav.stack': 'טכנולוגיות',
  'nav.projects': 'תיק עבודות',
  'nav.learning': 'לימודים',
  'nav.contact': 'צור קשר',

  'hero.status': 'פתוח להצעות עבודה',
  'hero.hi': 'היי, אני',
  'hero.name': 'רעי קופרמן',
  'hero.lead': '14+ שנים בהייטק. הובלתי צוות של 10 מפתחים ב-Commbox, ונשארתי עם הידיים בקוד. עבדתי מול לקוחות Enterprise לאורך כל הדרך: מהאפיון, דרך ההתקנה בענן ואצל הלקוח, ועד הליווי השוטף.',
  'hero.cta': 'בואו נדבר',
  'hero.photoAlt': 'רעי קופרמן',
  'hero.badge': 'צוות של 10',
  'hero.badgeLead': 'ראש צוות שנשאר בקוד',

  'stats.years': 'שנים בהייטק',
  'stats.team': 'מפתחים בצוות שהובלתי',
  'stats.mgmt': 'תפקידי ניהול פיתוח',
  'stats.commbox': 'שנים ב-Commbox',

  'strengths.eyebrow': 'מה אני מביא',
  'strengths.title': 'החוזקות שלי',
  's1.title': 'הובלת צוות',
  's1.text': 'הובלתי צוות Professional Services של 10 מפתחים: חניכה, Code Review, הכוונה ארכיטקטונית ואחריות על ההחלטות הטכניות בפרויקטים של לקוחות.',
  's2.title': 'פיתוח Full Stack',
  's2.text': 'C#, ASP.NET MVC, .NET Core, REST APIs ו-Entity Framework בצד השרת. JavaScript בצד הלקוח. OOP, SOLID ו-Design Patterns כבסיס.',
  's3.title': 'מסדי נתונים',
  's3.text': 'SQL Server לאורך כל הקריירה: תכנון טבלאות, T-SQL, Stored Procedures, LINQ ושיפור ביצועים.',
  's4.title': 'אינטגרציות Enterprise',
  's4.text': 'תכננתי ופיתחתי אינטגרציות מורכבות עם מערכות CRM, BI, Exchange Web Services (EWS) וניטרול קבצים (CDR).',
  's5.title': 'עבודה מול לקוחות',
  's5.text': 'איסוף דרישות, אפיון טכני, התקנות בענן ו-On-Premises, ליווי שוטף של ארגונים גדולים, ועבודה מול ספקים חיצוניים.',
  's6.title': 'DevOps ו-AI',
  's6.text': 'לומד כל הזמן: Docker, Kubernetes, Jenkins ו-AWS במסלול DevOps, ובניית סוכני AI עם Claude Code, MCP ו-n8n במסלול AI Builder.',

  'exp.eyebrow': '14+ שנים',
  'exp.title': 'הדרך המקצועית',
  'exp.commbox': 'הובלתי צוות של 10 מפתחים ונשארתי מפתח פעיל. עבדתי ישירות מול לקוחות Enterprise, התקנתי את הפלטפורמה בענן ואצל הלקוח, ופיתחתי אינטגרציות עם CRM, BI, EWS ו-CDR.',
  'exp.weekend': 'ניהלתי את פיתוח הווב, כולל עבודה מול ספקים חיצוניים. אתרים ואפליקציות ווב למובייל ולדסקטופ ב-ASP.NET MVC וב-RESTful services, ו-SQL Server עם Entity Framework.',
  'exp.hoogel': 'ניהלתי את הפיתוח של אתר חוגים ותחביבים, כולל עבודה מול ספקים. ASP.NET בארכיטקטורת N-tier, ו-T-SQL ב-SQL Server.',
  'exp.telline': 'פיתחתי ותחזקתי אתרי ווב ומובייל ב-ASP.NET MVC, ביניהם telesport.co.il ו-livegames.co.il, ומערכות IVR.',

  'stack.eyebrow': 'ארגז הכלים',
  'stack.title': 'טכנולוגיות',

  'learn.eyebrow': 'תמיד לומד',
  'learn.title': 'השכלה והכשרות',
  'learn.inProgress': 'בתהליך',
  'learn.ai': 'בניית סוכני AI עם Claude Code ו-MCP, הנדסת פרומפטים והקשר, ואוטומציות ב-n8n.',
  'learn.devops': 'Linux, Git, Docker, Jenkins, CI/CD, Kubernetes, AWS ו-Ansible.',
  'learn.ruppin.title': 'הנדסאי תוכנה',
  'learn.ruppin.meta': 'המרכז האקדמי רופין · 2009 – 2011',
  'learn.ruppin': 'הבסיס: תכנות, מבני נתונים ומסדי נתונים.',

  'proj.eyebrow': 'נבנה בזמן הפנוי',
  'proj.title': 'פרויקטים אישיים',
  'proj.garmin.title': 'All-in Live, פרצופי שעון ל-Garmin',
  'proj.garmin.text': 'שני פרצופי שעון (Watch Faces) שאפשר להתאים אישית, All-in Live Digital ו-All-in Live Analog, שנמכרים בחנות Connect IQ ל-41 דגמי Garmin עגולים עם מסך AMOLED. יש בהם 4 פריסות, 15 מדדים לבחירה, הגדרות בשעון ובאפליקציה בטלפון, ורקע חי שמצויר בקוד ומשתנה לפי השעה ביום, מזג האוויר ואזור הדופק.',
  'proj.garmin.link': 'צילומים וקטעי קוד ב-GitHub',
  'proj.garmin.alt': 'All-in Live Digital על שעון Garmin, עם הרקע החי של הערב',
  'proj.all': 'לתיק העבודות המלא',

  'contact.eyebrow': 'צור קשר',
  'contact.title': 'מחפשים ראש צוות או מפתח .NET בכיר?',
  'contact.text': 'השאירו פרטים ואחזור אליכם בהקדם. אפשר גם לפנות אליי ישירות ב-LinkedIn.',

  'form.name': 'שם מלא',
  'form.email': 'אימייל',
  'form.phone': 'טלפון',
  'form.company': 'חברה',
  'form.message': 'הודעה',
  'form.optional': '(רשות)',
  'form.submit': 'שליחה',
  'form.err.required': 'שדה חובה',
  'form.err.name': 'שם באורך 2 עד 100 תווים',
  'form.err.email': 'כתובת אימייל לא תקינה',
  'form.err.phone': 'מספר טלפון לא תקין',
  'form.err.company': 'עד 100 תווים',
  'form.err.message': 'הודעה באורך 10 עד 2000 תווים',
  'form.sending': 'שולח...',
  'form.success': 'תודה! ההודעה התקבלה, אחזור אליך בהקדם.',
  'form.failed': 'השליחה נכשלה. נסו שוב בעוד רגע, או פנו אליי ב-LinkedIn.',
  'form.rateLimited': 'נשלחו יותר מדי הודעות. נסו שוב בעוד כמה דקות.',

  'float.cta': 'השאירו פרטים',

  'a11y.open': 'תפריט נגישות (Alt+A)',
  'a11y.title': 'תפריט נגישות',
  'a11y.close': 'סגירת תפריט הנגישות',
  'a11y.colors': 'צבעים',
  'a11y.colors.default': 'ברירת מחדל',
  'a11y.colors.hcDark': 'ניגודיות גבוהה כהה',
  'a11y.colors.hcLight': 'ניגודיות גבוהה בהירה',
  'a11y.colors.mono': 'שחור-לבן',
  'a11y.colors.lowSat': 'רוויה נמוכה',
  'a11y.text': 'טקסט',
  'a11y.text.size': 'גודל טקסט',
  'a11y.text.smaller': 'הקטנת הטקסט',
  'a11y.text.larger': 'הגדלת הטקסט',
  'a11y.text.spacing': 'ריווח מוגדל',
  'a11y.text.font': 'גופן קריא',
  'a11y.display': 'תצוגה',
  'a11y.links': 'הדגשת קישורים',
  'a11y.headings': 'הדגשת כותרות',
  'a11y.guide': 'סרגל קריאה',
  'a11y.cursor': 'סמן גדול',
  'a11y.motion': 'עצירת אנימציות',
  'a11y.read': 'הקראה',
  'a11y.read.page': 'הקראת הדף',
  'a11y.read.click': 'הקראה בלחיצה או ב-Tab',
  'a11y.read.speed': 'מהירות ההקראה',
  'a11y.read.slow': 'איטי',
  'a11y.read.normal': 'רגיל',
  'a11y.read.fast': 'מהיר',
  'a11y.read.reading': 'מקריא...',
  'a11y.read.paused': 'מושהה',
  'a11y.read.pause': 'השהיה',
  'a11y.read.resume': 'המשך',
  'a11y.read.close': 'כיבוי ההקראה',
  'a11y.read.speedShort': 'מהירות',
  'a11y.read.slower': 'הקראה איטית יותר',
  'a11y.read.faster': 'הקראה מהירה יותר',
  'a11y.read.noVoice': 'לא נמצא במכשיר קול בשפה הזו. אפשר להוסיף קול בהגדרות המערכת.',
  'a11y.read.unsupported': 'הדפדפן הזה לא תומך בהקראה.',
  'a11y.read.failed': 'ההקראה נעצרה בגלל תקלה במכשיר.',
  'a11y.keys': 'ניווט במקלדת',
  'a11y.keys.enable': 'קיצורי מקשים וסימון פוקוס בולט',
  'a11y.keys.note': 'מפעיל את קיצורי המספרים והאותיות שברשימה למטה, ומסגרת בולטת סביב הרכיב הפעיל',
  'a11y.key.tab': 'מעבר בין קישורים ושדות',
  'a11y.key.menu': 'פתיחה וסגירה של התפריט',
  'a11y.key.esc': 'סגירת התפריט או עצירת ההקראה',
  'a11y.key.sections': 'קפיצה לאזור בדף',
  'a11y.key.nextPrev': 'האזור הבא או הקודם',
  'a11y.key.top': 'ראש הדף',
  'a11y.key.form': 'טופס יצירת קשר',
  'a11y.key.read': 'הקראת הדף או עצירה',
  'a11y.hint.default': 'הצבעים הרגילים של האתר',
  'a11y.hint.hcDark': 'רקע שחור וטקסט בהיר בכל הדף',
  'a11y.hint.hcLight': 'רקע לבן וטקסט שחור בכל הדף',
  'a11y.hint.mono': 'מוריד את כל הצבעים, הדף עובר לגווני אפור',
  'a11y.hint.lowSat': 'מרכך את הצבעים כדי שיהיו פחות עזים',
  'a11y.hint.size': 'מגדיל או מקטין את כל הטקסט בדף',
  'a11y.hint.spacing': 'מוסיף רווח בין שורות, אותיות ומילים',
  'a11y.hint.font': 'מחליף את הדף לגופן פשוט וקל לקריאה',
  'a11y.hint.links': 'מוסיף קו ומסגרת לכל קישור בדף',
  'a11y.hint.headings': 'מסמן את הכותרות ברקע ובפס צדדי',
  'a11y.hint.guide': 'פס אופקי עוקב אחרי העכבר ועוזר לא לאבד את השורה',
  'a11y.hint.cursor': 'מגדיל מאוד את סמן העכבר',
  'a11y.hint.motion': 'עוצר תנועה, הבהובים ואפקט הקלדה בדף',
  'a11y.hint.readPage': 'מקריא את הדף ברצף מהמקום שבו אתם נמצאים, וגולל יחד עם הטקסט',
  'a11y.hint.readClick': 'מקריא פסקה שלוחצים עליה, טקסט שמסמנים, או קישור ושדה שמגיעים אליהם ב-Tab',
  'a11y.hint.speed': 'באיזה קצב הדף מוקרא. חל על שתי אפשרויות ההקראה שלמעלה, ואפשר לשנות גם תוך כדי הקראה',
  'a11y.hint.reset': 'מחזיר את כל האפשרויות בתפריט למצב ההתחלתי',
  'a11y.reset': 'איפוס כל ההגדרות',
  'a11y.statement': 'הצהרת נגישות',
  'a11y.statement.text': 'האתר נבנה במטרה לעמוד ב-WCAG 2.1 ברמה AA, הבסיס לתקן הישראלי 5568. הוא בנוי ב-HTML סמנטי לקוראי מסך, עובד עם מקלדת, וכולל את התפריט הזה להתאמת צבעים, טקסט, תנועה והקראה. האתר לא עבר בדיקת נגישות חיצונית רשמית, ולכן ייתכן שעדיין יש בו ליקויים.',
  'a11y.statement.contact': 'נתקלתם בבעיית נגישות? ספרו לי דרך טופס יצירת הקשר או ב-LinkedIn, ואתקן בהקדם.',
};

const dict: Record<Lang, Record<Key, string>> = { en, he };

let current: Lang = 'en';

export function t(key: Key): string {
  return dict[current][key];
}

export function getLang(): Lang {
  return current;
}

function initialLang(): Lang {
  try {
    const fromUrl = new URLSearchParams(location.search).get('lang');
    if (fromUrl === 'he' || fromUrl === 'en') return fromUrl;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'he' || saved === 'en') return saved;
  } catch {
    // Storage blocked - fall back to English
  }
  return 'en';
}

function apply(lang: Lang): void {
  current = lang;
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === 'he' ? 'rtl' : 'ltr';

  // Each page has its own title and description (data-page on <html>)
  const meta = root.dataset.page === 'portfolio' ? 'pf.meta' : 'meta';
  document.title = t(`${meta}.title` as Key);
  document.querySelector('meta[name="description"]')?.setAttribute('content', t(`${meta}.description` as Key));

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n as Key;
    if (key in en) el.textContent = t(key);
  });

  document.querySelectorAll<HTMLElement>('[data-i18n-attr]').forEach((el) => {
    for (const pair of (el.dataset.i18nAttr ?? '').split(';')) {
      const [attr, key] = pair.split(':');
      if (attr && key in en) el.setAttribute(attr, t(key as Key));
    }
  });

  root.classList.remove('lang-loading');
  document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
}

export function setLang(lang: Lang): void {
  apply(lang);
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Storage blocked - the switch still works for this visit
  }
}

export function initI18n(): void {
  apply(initialLang());
  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    setLang(current === 'en' ? 'he' : 'en');
  });
}
