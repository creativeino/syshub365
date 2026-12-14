export interface ServiceDetail {
  slug: string;
  title: string;
  category: "Engineering" | "AI & Data" | "Design & Growth" | "Cloud & Security";
  icon: string;
  shortDesc: string;
  heroDescription: string;
  coreFeatures: string[];
  approach: { step: string; title: string; description: string }[];
  whyChooseUs: { title: string; description: string }[];
  techStack: string[];
}

export const servicesData: ServiceDetail[] = [
  {
    "slug": "erp-solutions",
    "title": "ERP Solutions",
    "category": "Engineering",
    "icon": "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
    "shortDesc": "Connect finance, inventory and operations so teams can work from the same records.",
    "heroDescription": "When departments maintain separate spreadsheets, even a simple order can be hard to track. We map how information moves through your business, connect the tools you already use and build reporting around the decisions each team makes.",
    "coreFeatures": [
      "Custom Financial Management",
      "Supply Chain Orchestration",
      "Human Capital Management (HCM)",
      "Inventory & Warehouse Automation",
      "Business Intelligence Dashboards"
    ],
    "approach": [
      {
        "step": "01",
        "title": "Business Audit",
        "description": "Identifying friction points in your current operations and mapping out a unified data flow."
      },
      {
        "step": "02",
        "title": "Architecture Design",
        "description": "Developing a scalable microservices structure to handle complex enterprise modules."
      },
      {
        "step": "03",
        "title": "Data Migration",
        "description": "Executing a secure, zero-loss transition of your legacy data into the new ecosystem."
      },
      {
        "step": "04",
        "title": "Deployment & Training",
        "description": "Launching your centralized hub and ensuring your team is fully empowered to use it."
      }
    ],
    "whyChooseUs": [
      {
        "title": "Global Visibility",
        "description": "Real-time access to operational data from anywhere in the world on any device."
      },
      {
        "title": "Automated Compliance",
        "description": "Built-in audit trails and reporting to ensure global regulatory standards are met."
      },
      {
        "title": "Scalable Operations",
        "description": "Modular architecture that grows seamlessly as your business expands into new markets."
      }
    ],
    "techStack": [
      "PostgreSQL",
      "React",
      "Next.js",
      "Python",
      "FastAPI",
      "Docker",
      "AWS",
      "SAP Integration"
    ]
  },
  {
    "slug": "data-analytics",
    "title": "Data & Analytics",
    "category": "AI & Data",
    "icon": "M4 20V10M10 20V4M16 20v-6M22 20v-9",
    "shortDesc": "Bring data from different systems into dashboards that answer everyday business questions.",
    "heroDescription": "We start with the questions your team needs to answer. Then we connect the relevant sources, agree on how to calculate each metric and build data checks so people can trace a dashboard figure back to its source.",
    "coreFeatures": [
      "Data Pipeline & ETL Engineering",
      "Cloud Data Warehousing",
      "BI Dashboards & Reporting",
      "Embedded Analytics",
      "Data Governance & Quality"
    ],
    "approach": [
      {
        "step": "01",
        "title": "Data Discovery",
        "description": "Mapping your sources, KPIs, and the decision questions leadership actually asks."
      },
      {
        "step": "02",
        "title": "Model & Warehouse",
        "description": "Designing a clean, documented semantic layer your whole organization can trust."
      },
      {
        "step": "03",
        "title": "Build Dashboards",
        "description": "Self-serve BI your teams adopt, no data scientist required."
      },
      {
        "step": "04",
        "title": "Embed & Automate",
        "description": "Surfacing analytics in-app with natural-language querying for instant answers."
      }
    ],
    "whyChooseUs": [
      {
        "title": "Single Source of Truth",
        "description": "End scattered tools and conflicting numbers once and for all."
      },
      {
        "title": "Faster Decisions",
        "description": "Self-serve BI means no more waiting days on report requests."
      },
      {
        "title": "Data-Driven Culture",
        "description": "Put analytics exactly where the work happens, in your own product."
      }
    ],
    "techStack": [
      "Snowflake",
      "BigQuery",
      "Airflow",
      "dbt",
      "Looker",
      "Metabase",
      "Python"
    ]
  },
  {
    "slug": "product-strategy",
    "title": "Product Strategy & MVP",
    "category": "Design & Growth",
    "icon": "M12 2l3 7h7l-5.5 4.5L18.5 21 12 16.5 5.5 21l2-7.5L2 9h7l3-7Z",
    "shortDesc": "Test your idea with real users before investing in a full product.",
    "heroDescription": "We identify the assumptions behind your idea and build a prototype to test them. Feedback from early users helps us decide what the first release needs, what can wait and how to measure adoption.",
    "coreFeatures": [
      "Product Discovery & Research",
      "MVP Design Sprints (6-8 weeks)",
      "Technical Architecture & Roadmaps",
      "Market & Feasibility Validation",
      "Agile Product Ownership"
    ],
    "approach": [
      {
        "step": "01",
        "title": "Discover & Validate",
        "description": "Researching the market, your users, and your real competitive edge."
      },
      {
        "step": "02",
        "title": "Scope the MVP",
        "description": "Cutting to the smallest, most valuable, lovable core worth shipping."
      },
      {
        "step": "03",
        "title": "Design Sprint",
        "description": "Wireframes, prototypes, and measurable hypotheses before you commit budget."
      },
      {
        "step": "04",
        "title": "Ship & Learn",
        "description": "Launch, instrument, and iterate on real user data rather than guesswork."
      }
    ],
    "whyChooseUs": [
      {
        "title": "De-risked Investment",
        "description": "Validate the idea before you commit a heavy engineering budget."
      },
      {
        "title": "Weeks, Not Months",
        "description": "Ship a usable MVP in 6-8 weeks instead of a year of hidden work."
      },
      {
        "title": "Production-Ready From Day One",
        "description": "No throwaway prototypes, just a clean, typed foundation you can scale."
      }
    ],
    "techStack": [
      "Next.js",
      "Supabase",
      "Firebase",
      "Figma",
      "TypeScript",
      "Postgres",
      "Analytics"
    ]
  },
  {
    "slug": "cybersecurity",
    "title": "Cybersecurity Defense",
    "category": "Cloud & Security",
    "icon": "M12 2l7 4v6c0 5-3.5 9-7 10-3.5-1-7-5-7-10V6l7-4Zm-2.5 10 2 2 4-4",
    "shortDesc": "Identify security risks in your applications and infrastructure and prioritize practical fixes.",
    "heroDescription": "We review access controls, cloud settings and application safeguards against your business requirements. The result is a prioritized plan that explains which issues need attention, who owns each change and how to verify the fixes.",
    "coreFeatures": [
      "Vulnerability Assessments",
      "Advanced Penetration Testing",
      "Security Architecture Design",
      "Data Encryption Strategies",
      "Incident Response & Forensics"
    ],
    "approach": [
      {
        "step": "01",
        "title": "Threat Modeling",
        "description": "Identifying the most likely attack vectors specific to your industry and tech stack."
      },
      {
        "step": "02",
        "title": "Vulnerability Auditing",
        "description": "Conducting rigorous automated and manual tests to expose critical security flaws."
      },
      {
        "step": "03",
        "title": "Remediation & Hardening",
        "description": "Patching vulnerabilities and implementing robust security layers across your infrastructure."
      },
      {
        "step": "04",
        "title": "Active Defense",
        "description": "Setting up real-time intrusion detection systems and continuous security monitoring."
      }
    ],
    "whyChooseUs": [
      {
        "title": "Risk Mitigation",
        "description": "Proactively eliminate vulnerabilities before they can be exploited by malicious actors."
      },
      {
        "title": "Regulatory Compliance",
        "description": "Avoid massive fines by ensuring your systems meet strict international data laws."
      },
      {
        "title": "Client Trust",
        "description": "Demonstrate to your customers that their sensitive data is protected by military-grade security."
      }
    ],
    "techStack": [
      "Kali Linux",
      "Metasploit",
      "Burp Suite",
      "Nessus",
      "CrowdStrike",
      "Cloudflare",
      "AWS Shield"
    ]
  },
  {
    "slug": "crm-solutions",
    "title": "CRM Solutions",
    "category": "Engineering",
    "icon": "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
    "shortDesc": "Give sales and support teams a shared view of customer conversations and follow-ups.",
    "heroDescription": "We map the steps from first inquiry to ongoing support. Custom pipelines, reminders and integrations help your team see what each customer needs and who should follow up next.",
    "coreFeatures": [
      "Predictive Lead Scoring",
      "Automated Sales Pipelines",
      "Omnichannel Communication Sync",
      "Customer Sentiment Analysis",
      "Advanced Reporting & Analytics"
    ],
    "approach": [
      {
        "step": "01",
        "title": "Workflow Mapping",
        "description": "Analyzing your sales and support cycles to design a CRM that follows your human processes."
      },
      {
        "step": "02",
        "title": "UX Prototyping",
        "description": "Crafting intuitive interfaces that maximize team adoption and data entry speed."
      },
      {
        "step": "03",
        "title": "Integration",
        "description": "Syncing your CRM with existing email, social, and financial tools for a unified view."
      },
      {
        "step": "04",
        "title": "Optimization",
        "description": "Using AI to identify deal-closing patterns and continuously refining your sales funnel."
      }
    ],
    "whyChooseUs": [
      {
        "title": "Accelerated Deal Velocity",
        "description": "AI-driven automation that reduces the time from initial lead to final closing."
      },
      {
        "title": "Deep Customer Insights",
        "description": "Uncover hidden behavioral patterns to provide hyper-personalized service."
      },
      {
        "title": "Reduced Manual Overhead",
        "description": "Automate repetitive data entry so your sales team can focus on relationships."
      }
    ],
    "techStack": [
      "Node.js",
      "Redis",
      "Elasticsearch",
      "React",
      "Next.js",
      "Salesforce API",
      "HubSpot Sync"
    ]
  },
  {
    "slug": "ecommerce-development",
    "title": "E-Commerce Development",
    "category": "Engineering",
    "icon": "M6 6h15l-1.5 9h-12L6 6ZM6 6L5 3H2M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM18 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z",
    "shortDesc": "Build online stores with clear product pages, simple checkout and integrated payments.",
    "heroDescription": "We design the shopping experience around how customers find and compare products. From Shopify stores to custom marketplaces, we connect the catalog, checkout, inventory and order management tools.",
    "coreFeatures": [
      "Headless & Shopify Storefronts",
      "Custom Shopping Carts & Checkout",
      "Payment Gateway & FX Integration",
      "Inventory & Logistics Sync",
      "Personalized Search & Recommendations"
    ],
    "approach": [
      {
        "step": "01",
        "title": "Commerce Audit",
        "description": "Analyzing your funnel, platform fit, and the exact blockers hurting conversion today."
      },
      {
        "step": "02",
        "title": "Storefront Design",
        "description": "Designing a conversion-first UX with a checkout your customers actually finish."
      },
      {
        "step": "03",
        "title": "Build & Integrate",
        "description": "Headless build wired into payments, ERP, and shipping endpoints end-to-end."
      },
      {
        "step": "04",
        "title": "Optimize & Scale",
        "description": "A/B testing, performance tuning, and load-testing to stay fast during spikes."
      }
    ],
    "whyChooseUs": [
      {
        "title": "Higher Conversion Rates",
        "description": "A fast, frictionless checkout engineered to sell rather than abandon."
      },
      {
        "title": "Seamless Integrations",
        "description": "Payments, ERP, warehouse, and shipping all talking to each other."
      },
      {
        "title": "Peak-Ready Scale",
        "description": "A headless architecture that stays fast during flash sales and holidays."
      }
    ],
    "techStack": [
      "Next.js",
      "Shopify Storefront API",
      "Stripe",
      "Medusa",
      "Headless CMS",
      "Vercel",
      "Sanity"
    ]
  },
  {
    "slug": "managed-services",
    "title": "Managed IT & Support",
    "category": "Cloud & Security",
    "icon": "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z",
    "shortDesc": "Keep applications and infrastructure running with monitoring, maintenance and technical support.",
    "heroDescription": "We agree on support priorities and escalation paths, then set up monitoring and routine maintenance. When an issue arises, your team has a clear point of contact and a record of what changed.",
    "coreFeatures": [
      "24/7 Monitoring & Incident Response",
      "Proactive Maintenance & Patching",
      "SLA-Backed Support Desk",
      "Security & Compliance Management",
      "Cost & Performance Optimization"
    ],
    "approach": [
      {
        "step": "01",
        "title": "Onboarding & Discovery",
        "description": "Auditing your stack, SLA targets, and the risk profile we're protecting."
      },
      {
        "step": "02",
        "title": "Move to Management",
        "description": "Taking over monitoring, backups, and runbooks for a seamless handover."
      },
      {
        "step": "03",
        "title": "Continual Improvement",
        "description": "Patching, hardening, and performance tuning as your product evolves."
      },
      {
        "step": "04",
        "title": "Review & Report",
        "description": "Monthly SLA reporting and proactive growth planning with your team."
      }
    ],
    "whyChooseUs": [
      {
        "title": "Guaranteed Uptime",
        "description": "SLA-backed availability watched 24/7 by specialists, not hope."
      },
      {
        "title": "Lower Total Cost",
        "description": "Ongoing proactive care beats expensive, reactive firefighting."
      },
      {
        "title": "Focus on the Core",
        "description": "Offload infrastructure to experts and keep your team on the product."
      }
    ],
    "techStack": [
      "Datadog",
      "New Relic",
      "Cloudflare",
      "Kubernetes",
      "Terraform",
      "Grafana",
      "Prometheus"
    ]
  },
  {
    "slug": "web-development",
    "title": "Enterprise Web Systems",
    "category": "Engineering",
    "icon": "M3 5h18v14H3zM3 9h18M9 21v-2M15 21v-2",
    "shortDesc": "Build web applications that stay responsive during peak traffic and support complex business workflows.",
    "heroDescription": "We plan the architecture around your busiest workflows, expected traffic and integration needs. We test how the application behaves under load and set up monitoring so your team can spot performance issues after launch.",
    "coreFeatures": [
      "Custom Web Application Development",
      "Progressive Web Apps (PWA)",
      "API Development & Integration",
      "E-commerce Platforms",
      "Legacy System Modernization"
    ],
    "approach": [
      {
        "step": "01",
        "title": "Discovery & Architecture",
        "description": "We analyze your business logic, defining the optimal tech stack and mapping out a robust system architecture."
      },
      {
        "step": "02",
        "title": "Agile Development",
        "description": "Our engineers build your platform in iterative sprints, ensuring complete visibility over the product roadmap."
      },
      {
        "step": "03",
        "title": "Quality Assurance",
        "description": "Rigorous automated and manual testing guarantees a highly performant experience across all devices."
      },
      {
        "step": "04",
        "title": "Deployment & Scaling",
        "description": "We deploy using modern CI/CD pipelines, ensuring zero-downtime updates and seamless global scaling."
      }
    ],
    "whyChooseUs": [
      {
        "title": "Lightning Fast Performance",
        "description": "Sub-second load times that significantly boost user retention and SEO rankings."
      },
      {
        "title": "Enterprise Security",
        "description": "Bank-level encryption and security protocols to protect your sensitive business data."
      },
      {
        "title": "Seamless Scalability",
        "description": "Microservices architecture designed to effortlessly scale with your highest demands."
      }
    ],
    "techStack": [
      "React",
      "Next.js",
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Kubernetes"
    ]
  },
  {
    "slug": "mobile-apps",
    "title": "Mobile App Development",
    "category": "Engineering",
    "icon": "M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm5 16h.01",
    "shortDesc": "Create native or cross-platform apps for iOS and Android, with support for offline use.",
    "heroDescription": "We choose a development approach based on device features, performance needs and your release schedule. We test core journeys across screen sizes and network conditions before preparing each store submission.",
    "coreFeatures": [
      "Native iOS & Android Development",
      "Cross-Platform (React Native / Flutter)",
      "Offline-First & Sync Architecture",
      "Push Notifications & Deep Linking",
      "App Store Submission & Optimization"
    ],
    "approach": [
      {
        "step": "01",
        "title": "Product Discovery",
        "description": "Defining the mobile roadmap, feature set, and platform priorities that match your product goals."
      },
      {
        "step": "02",
        "title": "UI/UX & Prototyping",
        "description": "Crafting touch-first interfaces and interactive prototypes that your users will love to navigate."
      },
      {
        "step": "03",
        "title": "Agile Build & Test",
        "description": "Shipping in tight sprints with automated device-lab testing across real iOS and Android hardware."
      },
      {
        "step": "04",
        "title": "Release & Growth",
        "description": "Store submission, analytics integration, and iterative feature shipping for sustained traction."
      }
    ],
    "whyChooseUs": [
      {
        "title": "Reach Users Everywhere",
        "description": "Meet customers exactly where they are: in your pocket, in the app store, on the go."
      },
      {
        "title": "Offline-First Reliability",
        "description": "Resilient syncing that keeps the experience smooth even with a patchy connection."
      },
      {
        "title": "App-Store Scale",
        "description": "Performance-tuned listings and snappy builds for discoverability and retention."
      }
    ],
    "techStack": [
      "Swift",
      "Kotlin",
      "React Native",
      "Flutter",
      "Firebase",
      "GraphQL",
      "Expo"
    ]
  },
  {
    "slug": "ui-ux-design",
    "title": "UI/UX Product Design",
    "category": "Design & Growth",
    "icon": "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3ZM12 12l8-4.5M12 12v9M12 12L4 7.5",
    "shortDesc": "Design interfaces that help people find what they need and complete tasks with fewer steps.",
    "heroDescription": "We study where people get stuck and test alternative layouts with interactive prototypes. A shared design system gives developers reusable components and clear guidance on accessibility and interaction.",
    "coreFeatures": [
      "User Research & Journey Mapping",
      "Wireframing & Interactive Prototyping",
      "High-Fidelity UI Design & Systems",
      "Micro-interactions & Animations",
      "Usability Testing & Conversion Optimization"
    ],
    "approach": [
      {
        "step": "01",
        "title": "Empathy & Research",
        "description": "Deep diving into your target audience's behaviors, pain points, and desires."
      },
      {
        "step": "02",
        "title": "Wireframing & Logic",
        "description": "Structuring the information architecture to ensure intuitive navigation and flow."
      },
      {
        "step": "03",
        "title": "Visual Design",
        "description": "Applying your brand identity to create a pixel-perfect, premium aesthetic."
      },
      {
        "step": "04",
        "title": "Testing & Iteration",
        "description": "Validating designs with real users and refining based on actionable feedback."
      }
    ],
    "whyChooseUs": [
      {
        "title": "Higher Conversion Rates",
        "description": "Scientifically designed flows that reduce friction and guide users to action."
      },
      {
        "title": "Brand Elevation",
        "description": "A premium, professional aesthetic that builds immediate trust and credibility."
      },
      {
        "title": "Reduced Support Costs",
        "description": "Intuitive interfaces that empower users to find what they need without assistance."
      }
    ],
    "techStack": [
      "Figma",
      "Framer",
      "Adobe Creative Suite",
      "Protopie",
      "Spline",
      "Tailwind CSS"
    ]
  },
  {
    "slug": "cloud-solutions",
    "title": "Cloud Infrastructure",
    "category": "Cloud & Security",
    "icon": "M17.5 19H9a5 5 0 0 1-.5-9.97A6 6 0 0 1 20 11a4.5 4.5 0 0 1-2.5 8Z",
    "shortDesc": "Set up cloud infrastructure and automated deployments on AWS, Microsoft Azure or Google Cloud.",
    "heroDescription": "We plan capacity, backups and recovery around your application’s needs. Automated builds, tests and deployment pipelines help teams release changes consistently across development and production.",
    "coreFeatures": [
      "Cloud Architecture & Strategy",
      "CI/CD Pipeline Automation",
      "Serverless Deployments",
      "Cloud Security & Compliance Audits",
      "Database Migration & Disaster Recovery"
    ],
    "approach": [
      {
        "step": "01",
        "title": "Infrastructure Audit",
        "description": "Assessing your current setup to identify bottlenecks, security gaps, and cost inefficiencies."
      },
      {
        "step": "02",
        "title": "Architecture Design",
        "description": "Drafting a highly-available, scalable blueprint utilizing the best cloud-native services."
      },
      {
        "step": "03",
        "title": "Migration & Provisioning",
        "description": "Executing a zero-downtime migration and setting up automated provisioning via IaC."
      },
      {
        "step": "04",
        "title": "Continuous Monitoring",
        "description": "Implementing 24/7 observability and automated alerting for proactive issue resolution."
      }
    ],
    "whyChooseUs": [
      {
        "title": "99.99% Uptime Guarantee",
        "description": "Multi-region deployments ensuring your services are always available."
      },
      {
        "title": "Cost Optimization",
        "description": "Auto-scaling infrastructure that ensures you only pay for the resources you actually use."
      },
      {
        "title": "Disaster Resilience",
        "description": "Automated backups and failovers to protect against catastrophic data loss."
      }
    ],
    "techStack": [
      "AWS",
      "Google Cloud",
      "Microsoft Azure",
      "Terraform",
      "Docker",
      "Kubernetes",
      "Linux"
    ]
  },
  {
    "slug": "ai-integration",
    "title": "AI Integration",
    "category": "AI & Data",
    "icon": "M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z",
    "shortDesc": "Connect AI tools to existing workflows for document review, customer support and routine tasks.",
    "heroDescription": "We select a specific task, agree on quality criteria and test how the model handles representative examples. We then integrate it with your tools and add human review where errors would be costly.",
    "coreFeatures": [
      "Custom AI Models & Fine-Tuning",
      "Intelligent Chatbots & Virtual Assistants",
      "Process Automation Workflow",
      "Predictive Analytics & Forecasting",
      "Generative AI Content Systems"
    ],
    "approach": [
      {
        "step": "01",
        "title": "Data Assessment",
        "description": "We evaluate your existing data infrastructure and identify high-impact areas for AI implementation."
      },
      {
        "step": "02",
        "title": "Model Selection",
        "description": "Choosing and customizing the right machine learning models specifically tailored to your use case."
      },
      {
        "step": "03",
        "title": "Integration & Training",
        "description": "Seamlessly integrating AI into your current systems and continuously training models for accuracy."
      },
      {
        "step": "04",
        "title": "Monitoring & Optimization",
        "description": "Ongoing performance tracking to ensure your AI systems adapt and improve over time."
      }
    ],
    "whyChooseUs": [
      {
        "title": "Unprecedented Efficiency",
        "description": "Automate complex, time-consuming tasks to free up your team for strategic initiatives."
      },
      {
        "title": "Data-Driven Decisions",
        "description": "Leverage predictive analytics to forecast trends and make smarter, faster business decisions."
      },
      {
        "title": "Enhanced Customer Experience",
        "description": "Provide 24/7 intelligent support and personalized interactions at scale."
      }
    ],
    "techStack": [
      "OpenAI API",
      "TensorFlow",
      "PyTorch",
      "Python",
      "Hugging Face",
      "LangChain",
      "Vector Databases"
    ]
  },
  {
    "slug": "digital-marketing",
    "title": "Digital Marketing",
    "category": "Design & Growth",
    "icon": "M3 17l6-6 4 4 8-8M15 7h6v6",
    "shortDesc": "Reach potential customers through search, paid advertising and targeted campaigns.",
    "heroDescription": "We identify who you want to reach and what action matters to your business. We use search data, campaign results and conversion tracking to decide which messages and channels to refine.",
    "coreFeatures": [
      "Search Engine Optimization (SEO)",
      "Pay-Per-Click (PPC) Campaigns",
      "Social Media Management & Strategy",
      "Content Strategy & Creation",
      "Conversion Rate Optimization (CRO)"
    ],
    "approach": [
      {
        "step": "01",
        "title": "Market Analysis",
        "description": "Deep competitive research to identify untapped opportunities and optimal acquisition channels."
      },
      {
        "step": "02",
        "title": "Strategy Formulation",
        "description": "Developing a comprehensive, multi-channel marketing roadmap aligned with your revenue goals."
      },
      {
        "step": "03",
        "title": "Campaign Execution",
        "description": "Launching targeted campaigns with compelling ad copy and highly optimized landing pages."
      },
      {
        "step": "04",
        "title": "Analytics & Scaling",
        "description": "Relentless A/B testing and budget reallocation to scale the most profitable campaigns."
      }
    ],
    "whyChooseUs": [
      {
        "title": "Exponential Growth",
        "description": "Strategies designed to aggressively scale your user base and market share."
      },
      {
        "title": "Measurable ROI",
        "description": "Transparent reporting so you know exactly how every marketing dollar is performing."
      },
      {
        "title": "Brand Authority",
        "description": "Establishing your business as the definitive thought leader in your industry."
      }
    ],
    "techStack": [
      "Google Analytics 4",
      "SEMrush",
      "Ahrefs",
      "Meta Ads",
      "Google Ads",
      "HubSpot",
      "Mailchimp"
    ]
  },
  {
    "slug": "graphic-design",
    "title": "Graphic Design",
    "category": "Design & Growth",
    "icon": "M12 19l7-7 3 3-7 7-3-3ZM18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z",
    "shortDesc": "Create a consistent visual identity across logos, marketing materials and digital products.",
    "heroDescription": "We turn your brand’s personality into choices about typography, color and imagery. You receive artwork and usage guidelines that help your team keep print and digital materials consistent.",
    "coreFeatures": [
      "Brand Identity & Logo Design",
      "Digital Marketing Collateral",
      "Social Media Graphic Packages",
      "Print & Packaging Design",
      "Motion Graphics & Animation"
    ],
    "approach": [
      {
        "step": "01",
        "title": "Brand Discovery",
        "description": "Understanding your company's ethos, target audience, and long-term vision."
      },
      {
        "step": "02",
        "title": "Concept Generation",
        "description": "Developing diverse visual directions and mood boards for your approval."
      },
      {
        "step": "03",
        "title": "Design Refinement",
        "description": "Iterating on the chosen concepts to create polished, high-impact final assets."
      },
      {
        "step": "04",
        "title": "Asset Delivery",
        "description": "Providing comprehensive brand guidelines and all necessary file formats."
      }
    ],
    "whyChooseUs": [
      {
        "title": "Instant Recognition",
        "description": "A unique, memorable visual identity that stands out in a crowded marketplace."
      },
      {
        "title": "Brand Consistency",
        "description": "Unified design language across all touchpoints, building profound consumer trust."
      },
      {
        "title": "Emotional Connection",
        "description": "Visuals crafted specifically to evoke the right psychological response from your audience."
      }
    ],
    "techStack": [
      "Adobe Illustrator",
      "Adobe Photoshop",
      "After Effects",
      "Cinema 4D",
      "Figma",
      "InDesign"
    ]
  },
  {
    "slug": "software-licensing",
    "title": "Software Licensing",
    "category": "Cloud & Security",
    "icon": "M15 7a4 4 0 1 0-4 4h4V7ZM3 21l8-8M7 17l2 2",
    "shortDesc": "Choose and manage software licenses for operating systems, business applications and cloud tools.",
    "heroDescription": "We review which tools people use, how many licenses you hold and when subscriptions renew. This helps your team compare plans, remove unused seats and prepare for upcoming renewals.",
    "coreFeatures": [
      "Microsoft 365 & Azure Enterprise Agreements",
      "Enterprise SaaS Solutions (Salesforce, Adobe, etc.)",
      "Cybersecurity & Antivirus Volume Licensing",
      "Database & Cloud Server Licensing",
      "Creative & Design Suite Licensing",
      "License Audits & Spend Optimization",
      "Volume Licensing Agreements (VLA)",
      "Compliance & IT Asset Management"
    ],
    "approach": [
      {
        "step": "01",
        "title": "Inventory Audit",
        "description": "Cataloging all currently utilized software and identifying redundant or unused licenses."
      },
      {
        "step": "02",
        "title": "Needs Assessment",
        "description": "Aligning your software stack with actual business requirements and future growth plans."
      },
      {
        "step": "03",
        "title": "Vendor Negotiation",
        "description": "Leveraging our partnerships to secure enterprise-level discounts and favorable terms."
      },
      {
        "step": "04",
        "title": "Centralized Management",
        "description": "Providing a unified portal to track renewals, compliance, and deployment."
      }
    ],
    "whyChooseUs": [
      {
        "title": "Massive Cost Savings",
        "description": "Eliminate wasted spend on dormant licenses and secure better enterprise rates."
      },
      {
        "title": "Legal Protection",
        "description": "Ensure 100% compliance to avoid devastating vendor audits and legal penalties."
      },
      {
        "title": "Operational Efficiency",
        "description": "Streamline the onboarding process with centralized license provisioning for new hires."
      }
    ],
    "techStack": [
      "Microsoft 365",
      "Microsoft Azure",
      "Amazon Web Services (AWS)",
      "IBM Enterprise Software",
      "Google Workspace",
      "Oracle Database",
      "Salesforce CRM"
    ]
  }
];
