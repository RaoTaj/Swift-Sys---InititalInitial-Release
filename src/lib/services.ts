export const services = [
  {
    slug: 'custom-software',
    title: 'Custom Software Development',
    shortDesc: 'Tailor-made software solutions built around your exact business needs.',
    icon: '⚙️',
    color: 'cyan',
    hero: {
      title: 'Custom Software Built for Your Business',
      subtitle: 'Off-the-shelf software forces you to change your business processes. We flip that — we build software that fits your processes exactly, from day one.',
      stats: [{ label: 'Projects Delivered', value: '50+' }, { label: 'Client Satisfaction', value: '98%' }, { label: 'Avg Delivery', value: '4 weeks' }, { label: 'Support', value: '24/7' }]
    },
    features: [
      { title: 'Requirement Analysis', desc: 'Deep-dive into your business workflows to map exact requirements before writing a single line of code.' },
      { title: 'Scalable Architecture', desc: 'Built on modern tech stacks that handle growth — from 10 users to 100,000 without rewrites.' },
      { title: 'Full Source Code Ownership', desc: 'You own everything — code, documentation, and IP. No vendor lock-in, ever.' },
      { title: 'API-First Design', desc: 'Every system we build exposes clean APIs so it integrates with your existing tools.' },
      { title: 'QA & Testing', desc: 'Automated and manual testing at every stage — unit, integration, and end-to-end.' },
      { title: 'Post-Launch Support', desc: 'Dedicated support plans with SLA guarantees so your business never stops.' }
    ],
    process: [
      { step: '01', title: 'Discovery', desc: 'Business analysis, requirement gathering, tech stack selection.' },
      { step: '02', title: 'Architecture', desc: 'System design, database schema, API contracts.' },
      { step: '03', title: 'Development', desc: 'Agile sprints with weekly demos and progress updates.' },
      { step: '04', title: 'QA & Launch', desc: 'Full testing, deployment, documentation, and handover.' }
    ],
    techStack: ['NestJS', 'Next.js', 'PostgreSQL', 'Redis', 'Docker', 'AWS', 'TypeScript']
  },
  {
    slug: 'web-development',
    title: 'Web Development',
    shortDesc: 'Fast, SEO-optimized websites that convert visitors into customers.',
    icon: '🌐',
    color: 'cyan',
    hero: {
      title: 'Websites That Work as Hard as You Do',
      subtitle: '70% of businesses lose customers because their website is slow, outdated, or non-existent. We build fast, mobile-first websites that rank on Google and convert visitors into paying customers.',
      stats: [{ label: 'Sites Delivered', value: '30+' }, { label: 'Avg Load Time', value: '<2s' }, { label: 'Mobile Score', value: '95+' }, { label: 'SEO Ready', value: '100%' }]
    },
    features: [
      { title: 'Mobile-First Design', desc: 'Designed for phones first — where 70%+ of your visitors come from.' },
      { title: 'SEO Optimized', desc: 'Technical SEO, meta tags, schema markup, and Google indexing from day one.' },
      { title: 'Lightning Fast', desc: 'Sub-2-second load times using Next.js, CDN, and image optimization.' },
      { title: 'CMS Integration', desc: 'Easily update your own content without touching code.' },
      { title: 'E-commerce Ready', desc: 'Product catalogs, cart, checkout, and payment gateway integration.' },
      { title: 'Analytics Setup', desc: 'Google Analytics, conversion tracking, and heatmaps configured.' }
    ],
    process: [
      { step: '01', title: 'Design', desc: 'Wireframes, UI design, brand alignment.' },
      { step: '02', title: 'Development', desc: 'Next.js build, responsive layout, CMS setup.' },
      { step: '03', title: 'SEO & Speed', desc: 'Optimization, testing, Google Search Console.' },
      { step: '04', title: 'Launch', desc: 'Domain setup, deployment, analytics.' }
    ],
    techStack: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript', 'Vercel', 'Sanity CMS']
  },
  {
    slug: 'mobile-app',
    title: 'Mobile App Development',
    shortDesc: 'iOS and Android apps built with React Native — one codebase, two platforms.',
    icon: '📱',
    color: 'violet',
    hero: {
      title: 'Mobile Apps Your Customers Will Actually Use',
      subtitle: 'Your customers are on their phones 6+ hours a day. We build iOS and Android apps that are fast, intuitive, and built to retain users — not frustrate them.',
      stats: [{ label: 'Apps Delivered', value: '15+' }, { label: 'Platforms', value: 'iOS + Android' }, { label: 'Avg Rating', value: '4.7★' }, { label: 'Retention', value: '+40%' }]
    },
    features: [
      { title: 'Cross-Platform', desc: 'One React Native codebase for both iOS and Android — faster delivery, lower cost.' },
      { title: 'Native Performance', desc: 'Smooth 60fps animations and native device integrations.' },
      { title: 'Offline Support', desc: 'Works without internet — syncs when connection is restored.' },
      { title: 'Push Notifications', desc: 'Targeted push notifications to re-engage users.' },
      { title: 'App Store Submission', desc: 'We handle the full App Store and Play Store submission process.' },
      { title: 'Backend Integration', desc: 'Connects to your existing APIs or we build the backend too.' }
    ],
    process: [
      { step: '01', title: 'UX Research', desc: 'User flows, wireframes, prototype.' },
      { step: '02', title: 'UI Design', desc: 'High-fidelity screens, design system.' },
      { step: '03', title: 'Development', desc: 'React Native build, API integration, testing.' },
      { step: '04', title: 'Launch', desc: 'App Store & Play Store submission, monitoring.' }
    ],
    techStack: ['React Native', 'Expo', 'TypeScript', 'Redux', 'Firebase', 'REST API']
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    shortDesc: 'Intuitive interfaces that users love and businesses profit from.',
    icon: '🎨',
    color: 'violet',
    hero: {
      title: 'Design That Drives Conversions',
      subtitle: 'Bad UX costs businesses millions in lost customers. We design interfaces that are intuitive, beautiful, and built around how your users actually think and behave.',
      stats: [{ label: 'Designs Delivered', value: '40+' }, { label: 'Conversion Lift', value: '+35%' }, { label: 'User Testing', value: 'Always' }, { label: 'Figma Files', value: 'Included' }]
    },
    features: [
      { title: 'User Research', desc: 'Interviews, surveys, and analytics to understand your users before designing.' },
      { title: 'Wireframing', desc: 'Low-fidelity wireframes to validate flows before high-fidelity design.' },
      { title: 'Design System', desc: 'Reusable component library for consistent UI across all screens.' },
      { title: 'Prototyping', desc: 'Interactive Figma prototypes for stakeholder review and user testing.' },
      { title: 'Accessibility', desc: 'WCAG 2.1 compliant designs — usable by everyone.' },
      { title: 'Developer Handoff', desc: 'Pixel-perfect specs, assets, and Figma files handed to developers.' }
    ],
    process: [
      { step: '01', title: 'Research', desc: 'User interviews, competitor analysis, heuristic evaluation.' },
      { step: '02', title: 'Wireframes', desc: 'Information architecture, user flows, lo-fi wireframes.' },
      { step: '03', title: 'UI Design', desc: 'High-fidelity screens, design system, prototype.' },
      { step: '04', title: 'Handoff', desc: 'Developer specs, assets export, implementation support.' }
    ],
    techStack: ['Figma', 'FigJam', 'Maze', 'Hotjar', 'Adobe XD', 'Zeplin']
  },
  {
    slug: 'ai-chatbots',
    title: 'AI Chatbots & Automation',
    shortDesc: 'AI-powered bots for WhatsApp, web, and Slack that automate customer interactions 24/7.',
    icon: '🤖',
    color: 'cyan',
    hero: {
      title: 'Automate Customer Interactions with AI',
      subtitle: 'Your team cannot be online 24/7 — but your AI bot can. We build intelligent chatbots for WhatsApp, your website, and Slack that handle queries, capture leads, and automate workflows around the clock.',
      stats: [{ label: 'Bots Deployed', value: '20+' }, { label: 'Queries Automated', value: '80%' }, { label: 'Response Time', value: '<2s' }, { label: 'Languages', value: 'EN + UR' }]
    },
    features: [
      { title: 'WhatsApp Bot', desc: 'Fully automated WhatsApp Business API bot — orders, queries, bookings, all handled.' },
      { title: 'Web Chat Widget', desc: 'Embeddable AI chat widget for your website — converts visitors to leads.' },
      { title: 'Slack Bot', desc: 'Internal Slack bots for team automation — HR queries, IT tickets, reports.' },
      { title: 'LLM Powered', desc: 'Powered by Claude or GPT-4 — understands context, not just keywords.' },
      { title: 'CRM Integration', desc: 'Automatically logs leads and conversations to your CRM.' },
      { title: 'Human Handoff', desc: 'Seamlessly transfers to a human agent when needed.' }
    ],
    process: [
      { step: '01', title: 'Flow Design', desc: 'Map conversation flows, intents, and fallbacks.' },
      { step: '02', title: 'AI Training', desc: 'Configure LLM, system prompts, knowledge base.' },
      { step: '03', title: 'Integration', desc: 'Connect to WhatsApp API, CRM, and backend.' },
      { step: '04', title: 'Launch & Monitor', desc: 'Deploy, test, and monitor conversation quality.' }
    ],
    techStack: ['NestJS', 'WhatsApp Cloud API', 'Anthropic Claude', 'OpenAI GPT-4', 'Redis', 'PostgreSQL']
  },
  {
    slug: 'api-development',
    title: 'API Development & Integration',
    shortDesc: 'Robust REST and GraphQL APIs that connect your systems and power your products.',
    icon: '🔌',
    color: 'cyan',
    hero: {
      title: 'APIs That Connect Everything',
      subtitle: 'Your business runs on data — but siloed systems waste time and create errors. We build clean, documented APIs that connect your tools, automate data flow, and power your products.',
      stats: [{ label: 'APIs Built', value: '60+' }, { label: 'Uptime SLA', value: '99.9%' }, { label: 'Avg Response', value: '<100ms' }, { label: 'Documented', value: '100%' }]
    },
    features: [
      { title: 'REST API Design', desc: 'Clean, versioned REST APIs following OpenAPI 3.0 specification.' },
      { title: 'GraphQL', desc: 'Flexible GraphQL APIs for complex data requirements.' },
      { title: 'Third-Party Integration', desc: 'Stripe, Twilio, SendGrid, Salesforce, HubSpot, and more.' },
      { title: 'Authentication', desc: 'JWT, OAuth2, API keys — secure by default.' },
      { title: 'Rate Limiting', desc: 'DDoS protection, rate limiting, and request throttling.' },
      { title: 'API Documentation', desc: 'Auto-generated Swagger docs so your team can self-serve.' }
    ],
    process: [
      { step: '01', title: 'Design', desc: 'API contract, endpoint design, data models.' },
      { step: '02', title: 'Build', desc: 'NestJS development, validation, error handling.' },
      { step: '03', title: 'Security', desc: 'Auth, rate limiting, penetration testing.' },
      { step: '04', title: 'Docs & Deploy', desc: 'Swagger docs, deployment, monitoring.' }
    ],
    techStack: ['NestJS', 'GraphQL', 'Swagger', 'JWT', 'Redis', 'PostgreSQL', 'Docker']
  },
  {
    slug: 'erp-crm',
    title: 'ERP & CRM Solutions',
    shortDesc: 'Custom ERP and CRM systems built for how your business actually operates.',
    icon: '🏢',
    color: 'violet',
    hero: {
      title: 'ERP & CRM That Fits Your Business',
      subtitle: 'Generic ERP systems make you adapt to their way of working. We build custom ERP and CRM solutions designed around your exact processes — so your team actually uses them.',
      stats: [{ label: 'Systems Built', value: '10+' }, { label: 'Modules', value: 'Fully Custom' }, { label: 'Training', value: 'Included' }, { label: 'Migration', value: 'Handled' }]
    },
    features: [
      { title: 'Custom Modules', desc: 'HR, inventory, sales, finance, procurement — only what you need.' },
      { title: 'Role-Based Access', desc: 'Granular permissions so every user sees only what they should.' },
      { title: 'Real-Time Reporting', desc: 'Live dashboards with KPIs that matter to your business.' },
      { title: 'Data Migration', desc: 'We migrate your existing data from Excel, legacy systems, or other ERPs.' },
      { title: 'Mobile Access', desc: 'Full ERP access from mobile — for field teams and management on the go.' },
      { title: 'Third-Party Integration', desc: 'Connects to accounting software, payment gateways, and shipping APIs.' }
    ],
    process: [
      { step: '01', title: 'Process Mapping', desc: 'Document all business workflows and pain points.' },
      { step: '02', title: 'Module Design', desc: 'Design custom modules, roles, and data models.' },
      { step: '03', title: 'Development', desc: 'Build, test, and iterate with your team.' },
      { step: '04', title: 'Training & Go-Live', desc: 'Staff training, data migration, and launch.' }
    ],
    techStack: ['NestJS', 'Next.js', 'PostgreSQL', 'Redis', 'TypeORM', 'Docker', 'AWS']
  },
  {
    slug: 'pos-fintech',
    title: 'POS & FinTech Solutions',
    shortDesc: 'Payment systems, POS terminals, and fintech platforms built to financial-grade standards.',
    icon: '💳',
    color: 'cyan',
    hero: {
      title: 'Financial-Grade Payment Systems',
      subtitle: 'Payment systems require zero tolerance for errors. We build POS terminals, payment gateways, and fintech platforms with EMV compliance, DUKPT encryption, and real-time transaction processing.',
      stats: [{ label: 'Transactions/Day', value: '1M+' }, { label: 'EMV Compliant', value: '100%' }, { label: 'Uptime', value: '99.99%' }, { label: 'Security', value: 'PCI-DSS' }]
    },
    features: [
      { title: 'POS Terminal Software', desc: 'Android and Linux POS apps with EMV chip, NFC contactless, and magnetic stripe support.' },
      { title: 'Payment Gateway', desc: 'Custom payment gateway with support for Visa, Mastercard, Stripe, and local schemes.' },
      { title: 'SoftPOS / TapOnPhone', desc: 'Turn any Android phone into a payment terminal using NFC.' },
      { title: 'DUKPT Encryption', desc: 'Derived Unique Key Per Transaction encryption for maximum card data security.' },
      { title: 'ISO 8583 Integration', desc: 'Native ISO 8583 message handling for bank host connectivity.' },
      { title: 'Merchant Management', desc: 'Full merchant onboarding, settlement, and reconciliation platform.' }
    ],
    process: [
      { step: '01', title: 'Compliance Review', desc: 'PCI-DSS, EMV, and local scheme requirements.' },
      { step: '02', title: 'Architecture', desc: 'Security design, encryption, key management.' },
      { step: '03', title: 'Development', desc: 'POS app, gateway, and host integration.' },
      { step: '04', title: 'Certification', desc: 'EMV certification, UAT, and production launch.' }
    ],
    techStack: ['Android (Kotlin)', 'NestJS', 'ISO 8583', 'DUKPT', 'EMV', 'PostgreSQL', 'Redis']
  },
  {
    slug: 'database-development',
    title: 'Database Development & Optimization',
    shortDesc: 'Database design, migration, and performance tuning for systems that cannot afford to be slow.',
    icon: '🗄️',
    color: 'violet',
    hero: {
      title: 'Databases That Never Slow You Down',
      subtitle: 'A poorly designed database will eventually kill your application. We design, build, and optimize databases that handle millions of records with sub-millisecond query times.',
      stats: [{ label: 'DBs Optimized', value: '25+' }, { label: 'Query Speed', value: '-90%' }, { label: 'Uptime', value: '99.9%' }, { label: 'Data Safe', value: '100%' }]
    },
    features: [
      { title: 'Schema Design', desc: 'Normalized, well-indexed schemas designed for your query patterns.' },
      { title: 'Performance Tuning', desc: 'Query optimization, index strategy, and execution plan analysis.' },
      { title: 'Migration', desc: 'Zero-downtime migrations from legacy databases to modern PostgreSQL.' },
      { title: 'Replication & Clustering', desc: 'Read replicas, failover clusters, and high-availability setups.' },
      { title: 'Backup Strategy', desc: 'Automated backups, point-in-time recovery, and disaster recovery planning.' },
      { title: 'Monitoring', desc: 'Real-time database performance monitoring with alerting.' }
    ],
    process: [
      { step: '01', title: 'Audit', desc: 'Analyze current schema, slow queries, and bottlenecks.' },
      { step: '02', title: 'Design', desc: 'Redesign schema, indexing strategy, caching layer.' },
      { step: '03', title: 'Optimize', desc: 'Query rewriting, index creation, connection pooling.' },
      { step: '04', title: 'Monitor', desc: 'Deploy monitoring, alerting, and ongoing tuning.' }
    ],
    techStack: ['PostgreSQL', 'SQL Server', 'Redis', 'TimescaleDB', 'pgAdmin', 'Prometheus']
  },
  {
    slug: 'website-maintenance',
    title: 'Website Maintenance & Support',
    shortDesc: 'Keep your website fast, secure, and up-to-date with our managed maintenance plans.',
    icon: '🔧',
    color: 'cyan',
    hero: {
      title: 'Your Website, Always Running Perfectly',
      subtitle: 'Websites break, get hacked, go slow, and go out of date. Our maintenance plans keep your website fast, secure, and updated — so you can focus on your business, not your website.',
      stats: [{ label: 'Sites Maintained', value: '25+' }, { label: 'Uptime Guaranteed', value: '99.9%' }, { label: 'Response Time', value: '<4 hours' }, { label: 'Security Scans', value: 'Weekly' }]
    },
    features: [
      { title: 'Uptime Monitoring', desc: '24/7 uptime monitoring with instant alerts if your site goes down.' },
      { title: 'Security Updates', desc: 'Weekly security scans, patches, and malware removal.' },
      { title: 'Performance Optimization', desc: 'Monthly speed audits and optimization to keep load times under 2 seconds.' },
      { title: 'Content Updates', desc: 'Up to 10 content changes per month — text, images, new pages.' },
      { title: 'Daily Backups', desc: 'Automated daily backups with one-click restore.' },
      { title: 'Monthly Reports', desc: 'Traffic, performance, and security report delivered every month.' }
    ],
    process: [
      { step: '01', title: 'Onboarding', desc: 'Access handover, audit, and baseline report.' },
      { step: '02', title: 'Monitoring Setup', desc: 'Uptime, performance, and security monitoring configured.' },
      { step: '03', title: 'Monthly Cycle', desc: 'Updates, backups, optimization, content changes.' },
      { step: '04', title: 'Reporting', desc: 'Monthly performance and security report delivered.' }
    ],
    techStack: ['Vercel', 'Cloudflare', 'UptimeRobot', 'Google PageSpeed', 'Sucuri', 'AWS S3']
  },
  {
    slug: 'dedicated-team',
    title: 'Dedicated Development Team',
    shortDesc: 'Hire a full-stack development team that works exclusively on your project.',
    icon: '👥',
    color: 'violet',
    hero: {
      title: 'Your Own Engineering Team, On Demand',
      subtitle: 'Hiring engineers is slow, expensive, and risky. Our dedicated team model gives you experienced full-stack engineers who work exclusively on your project — at a fraction of the cost of hiring in-house.',
      stats: [{ label: 'Team Size', value: '2-10 devs' }, { label: 'Time Zone', value: 'Flexible' }, { label: 'Notice Period', value: '30 days' }, { label: 'Experience', value: '3-8 years' }]
    },
    features: [
      { title: 'Full-Stack Engineers', desc: 'Frontend, backend, mobile, and DevOps — all covered by our team.' },
      { title: 'Direct Communication', desc: 'Daily standups, Slack access, and direct line to your developers.' },
      { title: 'Agile Process', desc: 'Sprint planning, backlog management, and weekly demos.' },
      { title: 'Flexible Scaling', desc: 'Scale your team up or down with 30 days notice.' },
      { title: 'IP Protection', desc: 'Full NDA and IP assignment — everything belongs to you.' },
      { title: 'No HR Overhead', desc: 'No recruitment, payroll, benefits, or equipment costs.' }
    ],
    process: [
      { step: '01', title: 'Requirements', desc: 'Team size, skills, timezone, and project scope.' },
      { step: '02', title: 'Team Selection', desc: 'CV review, technical interviews, trial period.' },
      { step: '03', title: 'Onboarding', desc: 'Tool setup, codebase handover, sprint kickoff.' },
      { step: '04', title: 'Delivery', desc: 'Ongoing sprints, demos, and continuous delivery.' }
    ],
    techStack: ['NestJS', 'Next.js', 'React Native', 'PostgreSQL', 'AWS', 'Docker', 'Kubernetes']
  },
  {
    slug: 'it-consulting',
    title: 'IT Consulting & Digital Transformation',
    shortDesc: 'Strategic technology advice to modernize your business and outpace competitors.',
    icon: '💡',
    color: 'cyan',
    hero: {
      title: 'Technology Strategy That Moves Your Business Forward',
      subtitle: 'Most businesses use outdated technology because they do not know what is available or where to start. We audit your current tech stack, identify opportunities, and build a roadmap to modernize your operations.',
      stats: [{ label: 'Companies Advised', value: '20+' }, { label: 'Cost Savings', value: 'Avg 40%' }, { label: 'ROI', value: '3-5x' }, { label: 'Roadmap', value: 'Delivered' }]
    },
    features: [
      { title: 'Tech Stack Audit', desc: 'Full review of your current systems, tools, and processes to identify gaps and inefficiencies.' },
      { title: 'Digital Roadmap', desc: '12-month technology roadmap with priorities, costs, and expected ROI.' },
      { title: 'Vendor Selection', desc: 'Unbiased evaluation of software vendors, cloud providers, and tools.' },
      { title: 'Team Assessment', desc: 'Evaluate your current engineering team structure and hiring needs.' },
      { title: 'Process Automation', desc: 'Identify manual processes that can be automated to save time and cost.' },
      { title: 'Change Management', desc: 'Help your team adopt new technology with training and documentation.' }
    ],
    process: [
      { step: '01', title: 'Discovery', desc: 'Stakeholder interviews, system audit, pain point mapping.' },
      { step: '02', title: 'Analysis', desc: 'Gap analysis, opportunity identification, benchmarking.' },
      { step: '03', title: 'Roadmap', desc: 'Prioritized recommendations with timelines and ROI estimates.' },
      { step: '04', title: 'Implementation', desc: 'Hands-on support to execute the roadmap.' }
    ],
    techStack: ['AWS', 'Azure', 'GCP', 'Jira', 'Confluence', 'Miro', 'Figma']
  },
  {
    slug: 'server-monitoring',
    title: 'Server Monitoring & Alerting',
    shortDesc: 'Real-time infrastructure monitoring with instant alerts on Slack, WhatsApp, Email, and Jira.',
    icon: '📡',
    color: 'cyan',
    hero: {
      title: 'Know Before Your Customers Do',
      subtitle: 'Server issues cost businesses thousands per minute of downtime. Our monitoring system watches your infrastructure 24/7 and alerts your team the instant something goes wrong — before your customers notice.',
      stats: [{ label: 'Alert Time', value: '<30 sec' }, { label: 'Metrics Tracked', value: '20+' }, { label: 'Uptime', value: '99.99%' }, { label: 'Channels', value: '4' }]
    },
    features: [
      { title: 'CPU & Memory Monitoring', desc: 'Real-time tracking of CPU load, memory usage, and swap — with configurable thresholds.' },
      { title: 'Disk & Storage Alerts', desc: 'Alert when disk usage exceeds 80% — before your server crashes from full storage.' },
      { title: 'Multi-Channel Alerting', desc: 'Instant alerts on Slack, WhatsApp, Email, and Jira — your team gets notified wherever they are.' },
      { title: 'Uptime Monitoring', desc: 'HTTP/HTTPS endpoint monitoring with instant downtime alerts.' },
      { title: 'Custom Thresholds', desc: 'Set your own alert thresholds per server and per metric.' },
      { title: 'Alert Escalation', desc: 'Escalation rules — if on-call does not respond in 5 min, alert the next person.' }
    ],
    serverOptions: {
      clientServer: {
        title: 'Use Your Own Server',
        desc: 'We deploy our monitoring agent on your existing server — AWS, GCP, Azure, DigitalOcean, or bare metal. No data leaves your infrastructure.',
        steps: ['Provide SSH access', 'We install monitoring agent', 'Configure thresholds and alert channels', 'Go live in under 1 hour']
      },
      ourServer: {
        title: 'We Host It on AWS',
        desc: 'No server? No problem. We provision and manage a dedicated AWS instance for your monitoring stack. Infrastructure costs are billed separately based on usage.',
        note: 'AWS infrastructure costs are charged at cost price — EC2, RDS, and data transfer fees apply based on your usage. We will provide a full cost estimate before provisioning.'
      }
    },
    process: [
      { step: '01', title: 'Setup', desc: 'Server access, agent installation, metric selection.' },
      { step: '02', title: 'Configure', desc: 'Thresholds, alert channels, escalation rules.' },
      { step: '03', title: 'Test', desc: 'Simulate alerts, verify all channels, fine-tune.' },
      { step: '04', title: 'Monitor', desc: '24/7 automated monitoring with monthly reports.' }
    ],
    techStack: ['Prometheus', 'Grafana', 'Node Exporter', 'Alertmanager', 'Slack API', 'WhatsApp API', 'Jira API', 'AWS']
  },
  {
    slug: 'dashboard-reports',
    title: 'Dashboard & Report Automation',
    shortDesc: 'Custom dashboards with automated reports delivered to Email, Slack, and WhatsApp.',
    icon: '📊',
    color: 'violet',
    hero: {
      title: 'Your Data, Delivered Automatically',
      subtitle: 'Stop manually pulling reports and sending spreadsheets. We build real-time dashboards connected to your database and automate report delivery to Email, Slack, and WhatsApp on your schedule.',
      stats: [{ label: 'Dashboards Built', value: '20+' }, { label: 'Report Types', value: 'Unlimited' }, { label: 'Delivery Channels', value: '3' }, { label: 'Data Sources', value: 'Any' }]
    },
    features: [
      { title: 'Real-Time Dashboard', desc: 'Live charts, KPIs, and tables connected directly to your database — always up to date.' },
      { title: 'Automated Email Reports', desc: 'Daily, weekly, or monthly PDF reports automatically emailed to your team and stakeholders.' },
      { title: 'Slack Reports', desc: 'Key metrics posted to your Slack channel every morning — no login required.' },
      { title: 'WhatsApp Reports', desc: 'Daily summary reports sent to your WhatsApp — perfect for executives on the go.' },
      { title: 'Custom KPIs', desc: 'We build dashboards around the metrics that actually matter to your business.' },
      { title: 'Multi-Database Support', desc: 'PostgreSQL, MySQL, SQL Server, MongoDB, or any REST API as a data source.' }
    ],
    process: [
      { step: '01', title: 'Discovery', desc: 'Identify key metrics, data sources, and report recipients.' },
      { step: '02', title: 'Dashboard Build', desc: 'Design and build real-time dashboard with your KPIs.' },
      { step: '03', title: 'Automation Setup', desc: 'Configure scheduled reports for Email, Slack, and WhatsApp.' },
      { step: '04', title: 'Handover', desc: 'Training, documentation, and ongoing support.' }
    ],
    techStack: ['Next.js', 'Recharts', 'PostgreSQL', 'BullMQ', 'Nodemailer', 'Slack API', 'WhatsApp API', 'AWS S3']
  }
];

export type Service = typeof services[0];