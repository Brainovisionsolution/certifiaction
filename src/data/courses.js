const platformLinks = {
  elementsOfAi: "https://www.elementsofai.com/",
  googleCloud: "https://www.cloudskillsboost.google/",
  microsoftLearn: "https://learn.microsoft.com/training/",
  ibmSkillsBuild: "https://skillsbuild.org/",
  coursera: "https://www.coursera.org/",
  oracleUniversity: "https://education.oracle.com/",
  sqlbolt: "https://sqlbolt.com/",
  hackerrankSql: "https://www.hackerrank.com/domains/sql",
  forage: "https://www.theforage.com/",
  ciscoNetAcad: "https://www.netacad.com/",
  fortinet: "https://training.fortinet.com/",
  paloAltoBeacon: "https://beacon.paloaltonetworks.com/",
  isc2: "https://www.isc2.org/",
  greatLearning: "https://www.mygreatlearning.com/academy",
  postman: "https://learning.postman.com/",
  katalon: "https://academy.katalon.com/",
  sanfoundry: "https://www.sanfoundry.com/",
  istqb: "https://www.istqb.org/",
  googleDigitalGarage: "https://learndigital.withgoogle.com/digitalgarage",
  googleSkillshop: "https://skillshop.withgoogle.com",
  hubspotAcademy: "https://academy.hubspot.com",
  linkedinLearning: "https://www.linkedin.com/learning/",
  salesforceTrailhead: "https://trailhead.salesforce.com/",
  simplilearnSkillUp: "https://www.simplilearn.com/skillup-free-online-courses",
  techcanvass: "https://www.techcanvass.com/",
  heroVired: "https://herovired.com/",
  certiprof: "https://certiprof.com/",
  scrumstudy: "https://www.scrumstudy.com/",
  alison: "https://alison.com/",
  github: "https://github.com/",
  linuxFoundation: "https://training.linuxfoundation.org/"
};

const commonNoExamProcess = (platform, searchTerm, completion) => [
  `Create or sign in to an account on ${platform}.`,
  `Search for "${searchTerm}" on the learning platform.`,
  "Enroll or start the self-paced course; the PDF notes no entrance exam or approval process for these beginner paths where stated.",
  "Complete all lessons, quizzes, exercises, and required activities.",
  completion
];

const courses = [
  {
    slug: "genai-agents-automation",
    title: "GenAI, Agents & Automation",
    category: "Technology",
    summary: "Build a foundation in Python, APIs, databases, Git, LLMs, prompting, and responsible AI.",
    overview: "This roadmap focuses on generative AI foundations and the ecosystem knowledge needed before building agents, automations, and AI-enabled applications.",
    basicKnowledge: ["Python programming fundamentals", "Web and API basics including HTTP, REST, JSON, and authentication", "Basic databases, CRUD operations, and SQL", "Git and GitHub version control", "AI, machine learning, deep learning, and training vs inference", "LLMs, prompt engineering, foundation models, embeddings, fine-tuning, and RAG"],
    certifications: [
      {
        name: "Elements of AI",
        provider: "Elements of AI",
        url: platformLinks.elementsOfAi,
        process: commonNoExamProcess("Elements of AI", "Introduction to AI", "Complete exercises and download the completion certificate."),
        knowledgeRequired: ["AI fundamentals and applications", "Machine learning basics", "Neural networks and deep learning overview", "AI ethics, fairness, bias, and privacy", "Problem solving with AI and system limitations"],
        preparationTime: "15-20 hours"
      },
      {
        name: "Google - Introduction to Generative AI",
        provider: "Google Cloud Skills Boost",
        url: platformLinks.googleCloud,
        process: commonNoExamProcess("Google Cloud Skills Boost", "Introduction to Generative AI", "Pass the assessment and receive a Skills Boost badge."),
        knowledgeRequired: ["AI, ML, and deep learning fundamentals", "Generative AI for text, image, and audio", "Foundation models", "Responsible AI concepts", "Google AI ecosystem including Gemini, Vertex AI, and AI Studio"],
        preparationTime: "2-3 hours"
      },
      {
        name: "Google - Introduction to Large Language Models",
        provider: "Google Cloud Skills Boost",
        url: platformLinks.googleCloud,
        process: commonNoExamProcess("Google Cloud Skills Boost", "Introduction to Large Language Models", "Complete quizzes and activities to receive a Google completion badge."),
        knowledgeRequired: ["Generative AI fundamentals", "LLM concepts and real-world applications", "Transformer architecture at a conceptual level", "Tokens, context windows, and prompting", "Responsible AI and LLM limitations"],
        preparationTime: "2-4 hours"
      },
      {
        name: "Microsoft - Generative AI Fundamentals",
        provider: "Microsoft Learn",
        url: platformLinks.microsoftLearn,
        process: commonNoExamProcess("Microsoft Learn", "Generative AI Fundamentals", "Complete knowledge checks and download the Microsoft Learn completion credential where available."),
        knowledgeRequired: ["AI fundamentals", "Generative AI and foundation models", "Large language models", "Prompt engineering", "Responsible AI", "Azure AI, Azure OpenAI Service, and Microsoft Copilot awareness"],
        preparationTime: "3-5 hours"
      },
      {
        name: "IBM - AI Fundamentals",
        provider: "IBM SkillsBuild",
        url: platformLinks.ibmSkillsBuild,
        process: commonNoExamProcess("IBM SkillsBuild", "AI Fundamentals", "Pass quizzes and claim the IBM digital badge through Credly."),
        knowledgeRequired: ["Artificial intelligence concepts", "Machine learning and model training", "Deep learning", "Natural language processing", "Computer vision", "AI ethics and IBM watsonx awareness"],
        preparationTime: "5-6 hours"
      }
    ]
  },
  {
    slug: "full-stack-web-development-apis",
    title: "Full Stack Web Development + APIs",
    category: "Technology",
    summary: "Understand front-end, back-end, databases, APIs, and AI-adjacent foundations listed in the PDF.",
    overview: "The PDF lists the web stack basics and repeats the beginner AI certification set as the available certification path for this section.",
    basicKnowledge: ["Internet and computer fundamentals", "HTML, CSS, and JavaScript for user interfaces", "Frontend framework awareness", "Backend development basics", "Databases", "APIs, REST, JSON, authentication, GET, and POST requests"],
    certifications: [
      {
        name: "Elements of AI",
        provider: "Elements of AI",
        url: platformLinks.elementsOfAi,
        process: commonNoExamProcess("Elements of AI", "Introduction to AI", "Complete exercises and download the completion certificate."),
        knowledgeRequired: ["AI basics", "Machine learning basics", "Neural networks", "AI ethics", "Problem solving with AI"],
        preparationTime: "15-20 hours"
      },
      {
        name: "Google - Introduction to Generative AI",
        provider: "Google Cloud Skills Boost",
        url: platformLinks.googleCloud,
        process: commonNoExamProcess("Google Cloud Skills Boost", "Introduction to Generative AI", "Complete modules and assessments to earn a badge."),
        knowledgeRequired: ["AI fundamentals", "Generative AI", "Foundation models", "Responsible AI", "Google AI ecosystem"],
        preparationTime: "2-3 hours"
      },
      {
        name: "Google - Introduction to Large Language Models",
        provider: "Google Cloud Skills Boost",
        url: platformLinks.googleCloud,
        process: commonNoExamProcess("Google Cloud Skills Boost", "Introduction to Large Language Models", "Pass quizzes and receive a completion badge."),
        knowledgeRequired: ["Generative AI", "LLMs", "Transformer concepts", "Tokens and context", "Prompt engineering", "Responsible AI"],
        preparationTime: "2-4 hours"
      },
      {
        name: "Microsoft - Generative AI Fundamentals",
        provider: "Microsoft Learn",
        url: platformLinks.microsoftLearn,
        process: commonNoExamProcess("Microsoft Learn", "Generative AI Fundamentals", "Complete modules and knowledge checks."),
        knowledgeRequired: ["AI fundamentals", "Generative AI", "LLMs", "Prompt engineering", "Responsible AI", "Microsoft AI services"],
        preparationTime: "3-5 hours"
      },
      {
        name: "IBM - AI Fundamentals",
        provider: "IBM SkillsBuild",
        url: platformLinks.ibmSkillsBuild,
        process: commonNoExamProcess("IBM SkillsBuild", "AI Fundamentals", "Complete lessons, quizzes, and activities."),
        knowledgeRequired: ["AI", "Machine learning", "Deep learning", "NLP", "Computer vision", "AI ethics"],
        preparationTime: "5-6 hours"
      }
    ]
  },
  {
    slug: "data-analytics-power-bi",
    title: "Data Analytics + Power BI",
    category: "Technology",
    summary: "Learn Excel, SQL, Power BI, data cleaning, ETL, visualization, and analytics storytelling.",
    overview: "This roadmap covers analytics foundations, Power BI, SQL, professional certificates, and a virtual internship path.",
    basicKnowledge: ["Microsoft Excel", "SQL", "Power BI", "Python basics as an optional accelerator", "Database concepts", "Data cleaning and ETL basics", "Data visualization principles"],
    certifications: [
      {
        name: "Microsoft Power BI Data Analyst Learning Path",
        provider: "Microsoft Learn",
        url: platformLinks.microsoftLearn,
        process: commonNoExamProcess("Microsoft Learn", "Power BI Data Analyst Learning Path", "Complete modules, knowledge checks, exercises, and assessments."),
        knowledgeRequired: ["Data analytics fundamentals", "Excel basics", "Data cleaning", "Power BI Desktop and Service", "Data modeling", "Power Query", "Basic DAX", "Data visualization"],
        preparationTime: "20-40 hours"
      },
      {
        name: "Google Data Analytics Professional Certificate (Free Audit)",
        provider: "Coursera",
        url: platformLinks.coursera,
        process: ["Create a Google account and Coursera account.", "Search for Google Data Analytics Professional Certificate.", "Enroll and choose audit access where available.", "Complete courses, quizzes, practice exercises, projects, and capstone work.", "Certificate availability depends on Coursera enrollment and payment policies."],
        knowledgeRequired: ["Data lifecycle and analytical thinking", "Spreadsheets", "SQL basics", "Data cleaning", "Data visualization", "R programming basics", "Data ethics", "Capstone presentation skills"],
        preparationTime: "60-120 hours"
      },
      {
        name: "IBM Data Analyst Professional Certificate",
        provider: "IBM SkillsBuild",
        url: platformLinks.ibmSkillsBuild,
        process: commonNoExamProcess("IBM SkillsBuild", "IBM Data Analyst Professional Certificate", "Complete labs, assignments, projects, and claim the IBM digital credential."),
        knowledgeRequired: ["Data analysis fundamentals", "Excel", "SQL", "Python basics", "Pandas, NumPy, and Matplotlib awareness", "Data visualization", "Data wrangling"],
        preparationTime: "80-150 hours"
      },
      {
        name: "SQL Certification Courses",
        provider: "Oracle University, IBM SkillsBuild, SQLBolt, HackerRank",
        url: platformLinks.sqlbolt,
        process: ["Choose Oracle University, IBM SkillsBuild, SQLBolt, or HackerRank SQL Practice.", "Create an account on the selected platform.", "Complete SQL lessons or practice challenges.", "Take the platform assessment or skill test where offered.", "Download the certificate or badge where the chosen platform provides one."],
        knowledgeRequired: ["Database fundamentals", "SELECT, FROM, WHERE, ORDER BY, and DISTINCT", "Filtering with AND, OR, IN, BETWEEN, and LIKE", "Aggregation functions", "GROUP BY and HAVING", "SQL joins", "Subqueries", "Primary keys, foreign keys, relationships, and normalization"],
        preparationTime: "20-50 hours"
      },
      {
        name: "Accenture Data Analytics Virtual Internship",
        provider: "Forage",
        url: platformLinks.forage,
        process: commonNoExamProcess("Forage", "Accenture Data Analytics and Visualization Virtual Experience Program", "Submit all virtual tasks and receive the Forage completion certificate."),
        knowledgeRequired: ["Business analytics", "Excel skills", "Data visualization", "Business communication", "Problem solving", "Power BI awareness"],
        preparationTime: "Not specified in the PDF"
      }
    ]
  },
  {
    slug: "cloud-devops",
    title: "Cloud + DevOps",
    category: "Technology",
    summary: "Study cloud foundations, Azure, Google Cloud, DevOps, Linux, GitHub, CI/CD, and infrastructure basics.",
    overview: "This path starts with cloud and platform foundations, then adds DevOps culture, Linux command line, GitHub collaboration, and automation awareness.",
    basicKnowledge: ["Cloud computing concepts", "Infrastructure, networking, storage, and security basics", "DevOps culture and CI/CD", "Linux command line", "Git and GitHub version control", "Monitoring, logging, and automation concepts"],
    certifications: [
      {
        name: "Microsoft Azure Fundamentals Learning Path",
        provider: "Microsoft Learn",
        url: platformLinks.microsoftLearn,
        process: commonNoExamProcess("Microsoft Learn", "Azure Fundamentals", "Complete knowledge checks and earn the Microsoft Learn badge."),
        knowledgeRequired: ["Cloud computing fundamentals", "IaaS, PaaS, and SaaS", "Azure core services", "Identity and security", "Governance", "Pricing and cost management", "Azure portal and monitoring awareness"],
        preparationTime: "10-14 hours"
      },
      {
        name: "Google Cloud Computing Foundations",
        provider: "Google Cloud Skills Boost",
        url: platformLinks.googleCloud,
        process: commonNoExamProcess("Google Cloud Skills Boost", "Cloud Computing Foundations", "Complete quizzes, hands-on labs, and knowledge checks to earn a badge."),
        knowledgeRequired: ["Cloud basics", "Virtual machines, containers, storage, and databases", "Networking fundamentals", "IAM, encryption, and security best practices", "Data and AI fundamentals", "Google Cloud Console, Compute Engine, Cloud Storage, BigQuery, and Vertex AI"],
        preparationTime: "10-13 hours"
      },
      {
        name: "IBM DevOps Fundamentals",
        provider: "IBM SkillsBuild",
        url: platformLinks.ibmSkillsBuild,
        process: commonNoExamProcess("IBM SkillsBuild", "DevOps Fundamentals", "Complete quizzes, learning activities, and final assessment to earn an IBM badge."),
        knowledgeRequired: ["DevOps fundamentals", "Agile basics", "CI/CD concepts", "Containers and virtualization", "Automation", "Monitoring and logging"],
        preparationTime: "8-12 hours"
      },
      {
        name: "Linux Foundation Introduction to Linux",
        provider: "The Linux Foundation Training",
        url: platformLinks.linuxFoundation,
        process: commonNoExamProcess("The Linux Foundation Training", "Introduction to Linux", "Complete quizzes, practice exercises, and final assessment to earn a completion certificate."),
        knowledgeRequired: ["Linux fundamentals", "Command line basics", "Linux file system", "Users, groups, permissions, and root", "Bash shell", "Administration basics"],
        preparationTime: "12-15 hours"
      },
      {
        name: "GitHub Foundations Learning Path",
        provider: "GitHub and Microsoft Learn",
        url: platformLinks.microsoftLearn,
        process: ["Create a GitHub account.", "Sign in to Microsoft Learn.", "Search for GitHub Foundations Learning Path.", "Complete Git, GitHub, repository, branch, pull request, Actions, and collaboration modules.", "Finish exercises and knowledge checks to earn the learning badge."],
        knowledgeRequired: ["Version control fundamentals", "Git repository, commit, clone, push, pull, and merge", "GitHub repositories and team collaboration", "Branches and pull requests", "GitHub Actions awareness", "Open source collaboration"],
        preparationTime: "Not specified in the PDF"
      }
    ]
  },
  {
    slug: "cybersecurity-essentials",
    title: "Cybersecurity Essentials",
    category: "Technology",
    summary: "Cover computer fundamentals, networking, Linux, security principles, web security, threats, and ethical hacking concepts.",
    overview: "This section moves from beginner security awareness into networking, cryptography, incident response, security operations, and recognized entry-level security credentials.",
    basicKnowledge: ["Computer fundamentals", "Networking fundamentals including IP, DNS, DHCP, HTTP/S, TCP/IP, routers, switches, and firewalls", "Linux basics", "CIA triad, authentication, authorization, and encryption", "Web security basics", "Cyber threat landscape", "Ethical hacking concepts"],
    certifications: [
      {
        name: "Cisco - Introduction to Cybersecurity",
        provider: "Cisco Networking Academy",
        url: platformLinks.ciscoNetAcad,
        process: commonNoExamProcess("Cisco Networking Academy", "Introduction to Cybersecurity", "Complete quizzes, module tests, and final assessment to earn a Cisco certificate."),
        knowledgeRequired: ["Cybersecurity fundamentals", "Cyber threats", "Data protection", "Network security basics", "Security career awareness"],
        preparationTime: "5-7 hours"
      },
      {
        name: "Cisco - Cybersecurity Essentials",
        provider: "Cisco Networking Academy",
        url: platformLinks.ciscoNetAcad,
        process: commonNoExamProcess("Cisco Networking Academy", "Cybersecurity Essentials", "Complete chapter quizzes, labs, and final exam."),
        knowledgeRequired: ["Security concepts", "Network security", "Cryptography", "Access control", "Incident response"],
        preparationTime: "15-20 hours"
      },
      {
        name: "IBM - Cybersecurity Fundamentals",
        provider: "IBM SkillsBuild",
        url: platformLinks.ibmSkillsBuild,
        process: commonNoExamProcess("IBM SkillsBuild", "Cybersecurity Fundamentals", "Pass quizzes, activities, and final assessment to receive a Credly badge."),
        knowledgeRequired: ["Security fundamentals", "Networking", "Threat intelligence", "Incident response", "Governance and risk"],
        preparationTime: "10-14 hours"
      },
      {
        name: "Fortinet - NSE 1 Information Security Awareness",
        provider: "Fortinet Training Institute",
        url: platformLinks.fortinet,
        process: commonNoExamProcess("Fortinet Training Institute", "Information Security Awareness", "Pass module assessments and receive the Fortinet digital certificate."),
        knowledgeRequired: ["Cybersecurity basics", "Online threats", "Password security", "Safe internet usage", "Social engineering attacks"],
        preparationTime: "2-4 hours"
      },
      {
        name: "Fortinet - NSE 2 The Evolution of Cybersecurity",
        provider: "Fortinet Training Institute",
        url: platformLinks.fortinet,
        process: commonNoExamProcess("Fortinet Training Institute", "The Evolution of Cybersecurity", "Complete modules and assessment."),
        knowledgeRequired: ["Evolution of cyber threats", "Modern attack techniques", "Security technologies", "Security awareness", "Malware, ransomware, cloud security, and network security"],
        preparationTime: "3-5 hours"
      },
      {
        name: "Fortinet - NSE 3 Fortinet Product Awareness",
        provider: "Fortinet Training Institute",
        url: platformLinks.fortinet,
        process: commonNoExamProcess("Fortinet Training Institute", "Fortinet Product Awareness", "Complete all modules and earn the certificate."),
        knowledgeRequired: ["Fortinet Security Fabric", "FortiGate", "FortiAnalyzer", "FortiManager", "Security solutions overview"],
        preparationTime: "4-6 hours"
      },
      {
        name: "Palo Alto - Cybersecurity Foundation",
        provider: "Palo Alto Networks Beacon",
        url: platformLinks.paloAltoBeacon,
        process: commonNoExamProcess("Palo Alto Networks Beacon", "Cybersecurity Foundation", "Complete quizzes and final assessment to receive a digital badge."),
        knowledgeRequired: ["Security foundations", "Threats and vulnerabilities", "Security operations", "SOC and incident response", "Cloud security"],
        preparationTime: "6-10 hours"
      },
      {
        name: "ISC2 - Certified in Cybersecurity (CC)",
        provider: "ISC2",
        url: platformLinks.isc2,
        process: ["Create an ISC2 account.", "Join the ISC2 Candidate Program.", "Study official self-paced training resources.", "Schedule the exam through ISC2's testing partner.", "Pass the exam to earn ISC2 Certified in Cybersecurity."],
        knowledgeRequired: ["Security principles", "Governance, risk, and compliance", "Business continuity and disaster recovery", "Access control", "Network security", "Security operations"],
        preparationTime: "Not specified in the PDF"
      }
    ]
  },
  {
    slug: "qa-automation-api-testing",
    title: "QA Automation + API Testing",
    category: "Technology",
    summary: "Prepare for software testing, API testing, Selenium, Playwright, Katalon, JUnit, and ISTQB foundations.",
    overview: "This roadmap combines software testing fundamentals with automation tools, API validation, practical browser automation, and formal testing certifications.",
    basicKnowledge: ["Software testing fundamentals", "Manual testing basics", "Automation testing workflow", "API fundamentals, REST, JSON, and HTTP methods", "Tool awareness: Selenium, Playwright, Postman, Katalon, JUnit, and Jira", "Programming basics for automation"],
    certifications: [
      {
        name: "Introduction to Automation Testing",
        provider: "Great Learning, Katalon Academy, or TestMu AI",
        url: platformLinks.greatLearning,
        process: ["Choose a learning platform such as Great Learning, Katalon Academy, or TestMu AI.", "Search for Introduction to Automation Testing, Software Testing Basics, Selenium Automation Testing, or QA Automation Fundamentals.", "Complete modules, quizzes, practical exercises, and labs.", "Download the digital certificate where issued."],
        knowledgeRequired: ["Software testing fundamentals", "Manual testing basics", "Automation testing basics", "Testing tools awareness"],
        preparationTime: "4-7 hours"
      },
      {
        name: "Great Learning - Introduction to API Testing",
        provider: "Great Learning Academy",
        url: platformLinks.greatLearning,
        process: commonNoExamProcess("Great Learning Academy", "Introduction to API Testing", "Finish quizzes and activities to earn the certificate."),
        knowledgeRequired: ["API fundamentals", "HTTP methods", "Request and response structure", "REST concepts and JSON"],
        preparationTime: "3-5 hours"
      },
      {
        name: "Postman API Testing Workshop",
        provider: "Postman",
        url: platformLinks.postman,
        process: ["Create a Postman account.", "Install Postman Desktop if required.", "Join a Postman Learning Center, community workshop, webinar, or training session.", "Practice requests, collections, variables, environments, and tests.", "Receive participation certificate or badge where the workshop provides one."],
        knowledgeRequired: ["API basics", "Postman collections, requests, environments, and variables", "API validation, assertions, and test scripts", "API keys, bearer tokens, and authorization headers"],
        preparationTime: "4-6 hours"
      },
      {
        name: "TestMu AI - Selenium Certification",
        provider: "TestMu AI",
        url: "",
        process: ["Create a TestMu AI account.", "Search for Selenium 101 or Selenium Automation Certification.", "Study Selenium WebDriver, browser automation, locators, and test execution.", "Complete coding assignments, practical exercises, and any GitHub submission required.", "Receive the digital certification badge after evaluation."],
        knowledgeRequired: ["Selenium fundamentals", "ID, name, XPath, and CSS locators", "Test cases, assertions, and execution", "Programming basics in Java, Python, or JavaScript"],
        preparationTime: "15-20 hours"
      },
      {
        name: "TestMu AI - API Testing Certification",
        provider: "TestMu AI",
        url: "",
        process: ["Create a TestMu AI account.", "Enroll in the API Testing certification track.", "Study REST APIs, HTTP methods, API validation, and automation.", "Complete practical API testing assignments.", "Receive a digital badge after evaluation."],
        knowledgeRequired: ["REST, SOAP, JSON, and XML", "Postman, REST Assured, and Swagger", "OAuth, API keys, and JWT tokens", "API test scripts, validation, and assertions"],
        preparationTime: "15-20 hours"
      },
      {
        name: "TestMu AI - Playwright Certification",
        provider: "TestMu AI",
        url: "",
        process: ["Create a TestMu AI account.", "Open the Playwright 101 certification.", "Review Playwright, locators, browser testing, and cross-browser automation.", "Complete a coding assignment or automation project where required.", "Receive the digital automation testing credential."],
        knowledgeRequired: ["Playwright basics", "CSS selectors, XPath, and Playwright locators", "JavaScript, TypeScript, Python, or Java programming knowledge", "Cross-browser testing"],
        preparationTime: "20-30 hours"
      },
      {
        name: "Katalon Practitioner Certification",
        provider: "Katalon Academy",
        url: platformLinks.katalon,
        process: commonNoExamProcess("Katalon Academy", "Katalon Practitioner Certification", "Complete project-based practical tasks to earn the practitioner certificate."),
        knowledgeRequired: ["Software testing basics", "Katalon Studio test creation, execution, and reporting", "Web automation locators, assertions, and validation"],
        preparationTime: "15-25 hours"
      },
      {
        name: "Sanfoundry JUnit Certification",
        provider: "Sanfoundry",
        url: platformLinks.sanfoundry,
        process: ["Visit the Sanfoundry certification portal.", "Register and complete the community joining process.", "Complete Level 1-10 tests and the final certification exam.", "Meet the required grade for merit recognition.", "Download the certificate if eligible."],
        knowledgeRequired: ["JUnit basics", "JUnit annotations", "Assertions", "Java OOP, classes, and methods"],
        preparationTime: "15-20 hours"
      },
      {
        name: "ISTQB Foundation Level (CTFL)",
        provider: "ISTQB",
        url: platformLinks.istqb,
        process: ["Visit the ISTQB official website.", "Choose Certified Tester Foundation Level.", "Register through an authorized exam provider or member board.", "Study the official syllabus.", "Pass the multiple-choice exam to earn the certification."],
        knowledgeRequired: ["Fundamentals of testing", "SDLC models", "Test design techniques", "Test management", "Testing tools awareness"],
        preparationTime: "Not specified in the PDF"
      }
    ]
  },
  {
    slug: "data-engineering-mlops",
    title: "Data Engineering + MLOps",
    category: "Technology",
    summary: "Study data science foundations, data engineering, MLOps, cloud data services, BigQuery, Azure data, and governance.",
    overview: "This section bridges data foundations, AI fundamentals, MLOps lifecycle concepts, Google Cloud data engineering, Azure data fundamentals, and data practitioner skills.",
    basicKnowledge: ["Data science fundamentals", "Statistics basics", "Data analysis and visualization", "Machine learning awareness", "DevOps and version control basics", "Cloud data platforms", "ETL/ELT, pipelines, data warehouses, and data governance"],
    certifications: [
      {
        name: "Great Learning - Data Science Foundations",
        provider: "Great Learning Academy",
        url: platformLinks.greatLearning,
        process: commonNoExamProcess("Great Learning Academy", "Data Science Foundations", "Finish quizzes and learning activities, then download the certificate."),
        knowledgeRequired: ["Data science fundamentals", "Statistics basics", "Data analysis", "Data visualization", "Machine learning awareness"],
        preparationTime: "4-5 hours"
      },
      {
        name: "IBM - AI Fundamentals",
        provider: "IBM SkillsBuild",
        url: platformLinks.ibmSkillsBuild,
        process: commonNoExamProcess("IBM SkillsBuild", "AI Fundamentals", "Pass quizzes and activities to receive a verified digital credential through Credly."),
        knowledgeRequired: ["AI concepts", "Machine learning", "Deep learning", "AI ethics"],
        preparationTime: "5-6 hours"
      },
      {
        name: "Great Learning - MLOps Fundamentals",
        provider: "Great Learning Academy",
        url: platformLinks.greatLearning,
        process: commonNoExamProcess("Great Learning Academy", "MLOps Fundamentals", "Complete quizzes and assignments to receive a certificate."),
        knowledgeRequired: ["Machine learning workflow", "CI/CD, automation, and version control", "Model deployment, monitoring, retraining, and governance", "Git and GitHub basics"],
        preparationTime: "4-5 hours"
      },
      {
        name: "Google - Introduction to Data Engineering on Google Cloud",
        provider: "Google Cloud Skills Boost",
        url: platformLinks.googleCloud,
        process: commonNoExamProcess("Google Cloud Skills Boost", "Introduction to Data Engineering", "Pass quizzes and activities to receive a Google Cloud Skills Boost badge."),
        knowledgeRequired: ["Data engineering fundamentals", "Google Cloud data platforms", "ETL and ELT", "Big data concepts", "BigQuery basics"],
        preparationTime: "5-6 hours"
      },
      {
        name: "Microsoft Learn - Azure Data Fundamentals",
        provider: "Microsoft Learn",
        url: platformLinks.microsoftLearn,
        process: commonNoExamProcess("Microsoft Learn", "Azure Data Fundamentals", "Pass module assessments and receive a Microsoft Learn completion badge."),
        knowledgeRequired: ["SQL and NoSQL database fundamentals", "Data analytics", "Azure SQL, Azure Synapse, and Azure Storage", "Data warehousing, ETL, and data lakes"],
        preparationTime: "6-7 hours"
      },
      {
        name: "Google - Associate Data Practitioner Learning Path",
        provider: "Google Cloud Skills Boost",
        url: platformLinks.googleCloud,
        process: commonNoExamProcess("Google Cloud Skills Boost", "Associate Data Practitioner", "Pass quizzes and labs to receive a Google learning badge."),
        knowledgeRequired: ["Data fundamentals", "SQL basics", "Data analytics", "Data engineering basics", "BigQuery, Cloud Storage, Dataflow, and Dataproc", "Data governance"],
        preparationTime: "Not specified in the PDF"
      }
    ]
  },
  {
    slug: "digital-marketing-growth",
    title: "Digital Marketing + Growth",
    category: "Business",
    summary: "Learn SEO, content marketing, social media, analytics, paid advertising, funnels, and growth concepts.",
    overview: "This roadmap covers marketing fundamentals, Google Digital Garage, Google Skillshop credentials, and HubSpot Academy marketing certifications.",
    basicKnowledge: ["Internet and digital marketing fundamentals", "Search engine basics and SEO", "Content marketing", "Social media marketing", "Web analytics", "Paid advertising and PPC", "Marketing funnels, acquisition, conversion, lead generation, and retention"],
    certifications: [
      {
        name: "Google - Fundamentals of Digital Marketing",
        provider: "Google Digital Garage",
        url: platformLinks.googleDigitalGarage,
        process: ["Create or sign in with a Google account.", "Visit Google Digital Garage using the exact URL listed in the PDF.", "Search for Fundamentals of Digital Marketing and start the course.", "Complete all modules and pass the final assessment.", "Download the Google certificate of completion."],
        knowledgeRequired: ["Digital marketing fundamentals", "SEO", "SEM and Google Ads basics", "Social media marketing", "Email marketing", "Web analytics"],
        preparationTime: "25-30 hours"
      },
      {
        name: "Google Skillshop - Google Analytics Certification",
        provider: "Google Skillshop",
        url: platformLinks.googleSkillshop,
        process: commonNoExamProcess("Google Skillshop", "Google Analytics Certification", "Pass the required assessment to receive the certification."),
        knowledgeRequired: ["Analytics fundamentals", "Google Analytics 4", "Website metrics", "Campaign tracking and UTM parameters", "Reports and dashboards"],
        preparationTime: "10-12 hours"
      },
      {
        name: "Google Skillshop - Google Ads Search Certification",
        provider: "Google Skillshop",
        url: platformLinks.googleSkillshop,
        process: commonNoExamProcess("Google Skillshop", "Google Ads Search Certification", "Pass the final assessment to receive the credential."),
        knowledgeRequired: ["Google Ads fundamentals", "Keywords and match types", "Responsive search ads", "Bidding strategies", "Campaign optimization"],
        preparationTime: "12-15 hours"
      },
      {
        name: "HubSpot Academy - Digital Marketing Certification",
        provider: "HubSpot Academy",
        url: platformLinks.hubspotAcademy,
        process: commonNoExamProcess("HubSpot Academy", "Digital Marketing Certification Course", "Pass quizzes and final assessment to receive the HubSpot certificate."),
        knowledgeRequired: ["Digital marketing strategy", "SEO fundamentals", "Content marketing", "Social media marketing", "Email marketing"],
        preparationTime: "7-9 hours"
      },
      {
        name: "HubSpot Academy - Content Marketing Certification",
        provider: "HubSpot Academy",
        url: platformLinks.hubspotAcademy,
        process: commonNoExamProcess("HubSpot Academy", "Content Marketing Certification", "Pass all lessons and assessment to earn the certificate."),
        knowledgeRequired: ["Content marketing fundamentals", "Content strategy", "Blogging and SEO", "Storytelling", "Content promotion", "Content analytics"],
        preparationTime: "Not specified in the PDF"
      }
    ]
  },
  {
    slug: "ai-productivity-office-work",
    title: "AI Productivity for Office Work",
    category: "Productivity",
    summary: "Use AI responsibly for office productivity, Copilot workflows, prompting, workplace communication, and automation.",
    overview: "This path focuses on AI literacy for office work, responsible AI, Copilot fundamentals, generative AI for everyone, and workplace AI readiness.",
    basicKnowledge: ["AI and machine learning basics", "Generative AI and LLM concepts", "Prompt engineering", "Responsible AI, fairness, privacy, and bias", "Office productivity use cases", "Microsoft 365 and workplace AI awareness"],
    certifications: [
      {
        name: "Google - Introduction to Generative AI",
        provider: "Google Cloud Skills Boost",
        url: platformLinks.googleCloud,
        process: commonNoExamProcess("Google Cloud Skills Boost", "Introduction to Generative AI", "Complete quizzes and required activities to earn the digital badge."),
        knowledgeRequired: ["AI basics", "Machine learning basics", "Generative AI", "LLMs", "Responsible AI", "Google AI ecosystem"],
        preparationTime: "Approximately 3 hours"
      },
      {
        name: "IBM SkillsBuild - AI Fundamentals",
        provider: "IBM SkillsBuild",
        url: platformLinks.ibmSkillsBuild,
        process: commonNoExamProcess("IBM SkillsBuild", "AI Fundamentals", "Complete lessons, quizzes, and activities to earn an IBM digital badge."),
        knowledgeRequired: ["AI basics", "Machine learning", "Deep learning", "NLP", "Computer vision", "AI ethics", "IBM AI ecosystem"],
        preparationTime: "6-8 hours"
      },
      {
        name: "Google - Introduction to Responsible AI",
        provider: "Google Cloud Skills Boost",
        url: platformLinks.googleCloud,
        process: commonNoExamProcess("Google Cloud Skills Boost", "Introduction to Responsible AI", "Complete activities and receive a Google badge."),
        knowledgeRequired: ["AI fundamentals", "Responsible AI principles", "AI bias", "Explainability", "Privacy and security", "AI risks"],
        preparationTime: "3-4 hours"
      },
      {
        name: "Microsoft Learn - Generative AI for Beginners",
        provider: "Microsoft Learn",
        url: platformLinks.microsoftLearn,
        process: commonNoExamProcess("Microsoft Learn", "Generative AI for Beginners", "Complete knowledge checks and exercises to receive Microsoft Learn achievements."),
        knowledgeRequired: ["AI fundamentals", "Generative AI", "LLMs", "Prompt engineering", "Responsible AI", "Microsoft AI ecosystem"],
        preparationTime: "5-7 hours"
      },
      {
        name: "Microsoft Learn - Microsoft Copilot Fundamentals",
        provider: "Microsoft Learn",
        url: platformLinks.microsoftLearn,
        process: commonNoExamProcess("Microsoft Learn", "Microsoft Copilot Fundamentals", "Pass quizzes and exercises to receive a Microsoft Learn achievement."),
        knowledgeRequired: ["AI basics", "Microsoft Copilot concepts", "Prompt engineering", "Microsoft 365 ecosystem", "Responsible AI"],
        preparationTime: "3-5 hours"
      },
      {
        name: "IBM SkillsBuild - Generative AI for Everyone",
        provider: "IBM SkillsBuild",
        url: platformLinks.ibmSkillsBuild,
        process: commonNoExamProcess("IBM SkillsBuild", "Generative AI for Everyone", "Finish quizzes and activities to receive an IBM digital badge through Credly."),
        knowledgeRequired: ["Generative AI basics", "LLMs", "Prompt engineering", "Responsible AI", "Business applications"],
        preparationTime: "4-6 hours"
      },
      {
        name: "LinkedIn Learning - Career Essentials in Generative AI",
        provider: "LinkedIn Learning",
        url: platformLinks.linkedinLearning,
        process: ["Create or sign in to a LinkedIn account.", "Access LinkedIn Learning and activate trial access if available.", "Search for Career Essentials in Generative AI.", "Complete the learning path, quizzes, and modules.", "Receive the LinkedIn Learning Certificate of Completion."],
        knowledgeRequired: ["AI fundamentals", "Prompt engineering", "Generative AI applications", "Responsible AI", "Workplace AI skills"],
        preparationTime: "Not specified in the PDF"
      }
    ]
  },
  {
    slug: "sales-gtm-crm-systems",
    title: "Sales, GTM + CRM Systems",
    category: "Business",
    summary: "Develop CRM, inbound sales, sales software, Salesforce, GTM, pipeline, and AI plus CRM fundamentals.",
    overview: "This roadmap emphasizes CRM systems, sales methodology, prospecting, pipeline management, HubSpot tools, Salesforce Trailhead, and AI-powered CRM concepts.",
    basicKnowledge: ["CRM fundamentals", "Lead management and qualification", "Sales pipelines and opportunity tracking", "Inbound sales methodology", "Sales communication", "Reporting and dashboards", "AI in CRM and responsible AI basics"],
    certifications: [
      {
        name: "HubSpot CRM Certification",
        provider: "HubSpot Academy",
        url: platformLinks.hubspotAcademy,
        process: commonNoExamProcess("HubSpot Academy", "HubSpot CRM Certification", "Pass the certification assessment and download the certificate."),
        knowledgeRequired: ["CRM fundamentals", "Contact management", "Lead management", "Sales pipeline basics", "CRM reporting", "CRM automation"],
        preparationTime: "4-5 hours"
      },
      {
        name: "HubSpot Inbound Sales Certification",
        provider: "HubSpot Academy",
        url: platformLinks.hubspotAcademy,
        process: commonNoExamProcess("HubSpot Academy", "Inbound Sales Certification", "Complete quizzes and final certification exam."),
        knowledgeRequired: ["Inbound sales fundamentals", "Buyer's journey", "Lead qualification", "Sales discovery", "Sales communication", "Closing deals"],
        preparationTime: "5-6 hours"
      },
      {
        name: "HubSpot Sales Software Certification",
        provider: "HubSpot Academy",
        url: platformLinks.hubspotAcademy,
        process: commonNoExamProcess("HubSpot Academy", "HubSpot Sales Software Certification", "Complete quizzes and final certification to receive a downloadable certificate."),
        knowledgeRequired: ["Sales Hub basics", "Prospecting tools", "Sales automation", "Reporting", "Productivity tools"],
        preparationTime: "4-6 hours"
      },
      {
        name: "Salesforce CRM Fundamentals",
        provider: "Salesforce Trailhead",
        url: platformLinks.salesforceTrailhead,
        process: commonNoExamProcess("Salesforce Trailhead", "CRM Fundamentals", "Complete Trailhead modules and quizzes to receive the badge."),
        knowledgeRequired: ["CRM concepts", "Salesforce basics", "Leads and opportunities", "Accounts and contacts", "Reporting and dashboards"],
        preparationTime: "5-7 hours"
      },
      {
        name: "Salesforce AI + CRM Fundamentals",
        provider: "Salesforce Trailhead",
        url: platformLinks.salesforceTrailhead,
        process: commonNoExamProcess("Salesforce Trailhead", "AI + CRM Fundamentals", "Complete quizzes and module assessments to receive the Trailhead achievement badge."),
        knowledgeRequired: ["CRM fundamentals", "AI fundamentals", "Salesforce Einstein AI", "Generative AI for sales", "Responsible AI", "Business applications"],
        preparationTime: "Not specified in the PDF"
      }
    ]
  },
  {
    slug: "product-thinking-agile",
    title: "Product Thinking + Agile",
    category: "Business",
    summary: "Build product management, Agile, Scrum, roadmapping, prioritization, and customer-centric product skills.",
    overview: "This section covers product management fundamentals and beginner-friendly Agile and Scrum credentials from the platforms named in the PDF.",
    basicKnowledge: ["Product management fundamentals", "Product lifecycle", "Customer-centric thinking", "Product strategy", "Roadmaps and prioritization", "Agile principles and Scrum basics", "Metrics, customer feedback, and stakeholder communication"],
    certifications: [
      {
        name: "Simplilearn - Product Management",
        provider: "Simplilearn SkillUp",
        url: platformLinks.simplilearnSkillUp,
        process: commonNoExamProcess("Simplilearn SkillUp", "Product Management Basics or Introduction to Product Management", "Pass the assessment and download the completion certificate."),
        knowledgeRequired: ["Product management fundamentals", "Product lifecycle management", "Customer-centric thinking", "Product strategy", "Roadmapping basics", "Product metrics"],
        preparationTime: "4-6 hours"
      },
      {
        name: "Techcanvass - Agile Essentials",
        provider: "Techcanvass",
        url: platformLinks.techcanvass,
        process: commonNoExamProcess("Techcanvass", "Agile Essentials", "Pass the final assessment and receive a course completion certificate."),
        knowledgeRequired: ["Agile fundamentals", "Agile manifesto", "Scrum basics", "Agile team collaboration", "Agile planning"],
        preparationTime: "3-4 hours"
      },
      {
        name: "Hero Vired - Agile Methodology",
        provider: "Hero Vired",
        url: platformLinks.heroVired,
        process: commonNoExamProcess("Hero Vired", "Agile Methodology Fundamentals", "Complete quizzes and the final assessment to receive the certificate."),
        knowledgeRequired: ["Agile methodology", "Scrum framework", "Kanban basics", "Agile delivery"],
        preparationTime: "4-5 hours"
      },
      {
        name: "CertiProf - Scrum Foundation Professional Certification",
        provider: "CertiProf",
        url: platformLinks.certiprof,
        process: ["Create a CertiProf account.", "Search for Scrum Foundation Professional Certification.", "Study Agile principles, Scrum framework, roles, events, and artifacts.", "Take the certification assessment.", "Receive the CertiProf credential and digital certificate after passing."],
        knowledgeRequired: ["Agile principles", "Scrum roles", "Scrum events", "Scrum artifacts", "Scrum benefits"],
        preparationTime: "5-7 hours"
      },
      {
        name: "SCRUMstudy - Scrum Fundamentals Certified",
        provider: "SCRUMstudy",
        url: platformLinks.scrumstudy,
        process: ["Create a SCRUMstudy account.", "Access Scrum Fundamentals Certified.", "Study the Scrum Guide material.", "Take the online certification exam.", "Download the certificate after successful completion."],
        knowledgeRequired: ["Scrum framework", "Scrum roles", "Scrum events", "Scrum lifecycle"],
        preparationTime: "5-6 hours"
      },
      {
        name: "Great Learning - Agile Product Management",
        provider: "Great Learning Academy",
        url: platformLinks.greatLearning,
        process: commonNoExamProcess("Great Learning Academy", "Agile Product Management", "Complete quizzes and final assessment to receive a Great Learning certificate."),
        knowledgeRequired: ["Product management fundamentals", "Agile product development", "Product backlog management", "Scrum for product managers", "Customer-centric product design"],
        preparationTime: "Not specified in the PDF"
      }
    ]
  },
  {
    slug: "career-communication",
    title: "Career Communication",
    category: "Career",
    summary: "Improve verbal, written, listening, presentation, workplace etiquette, interpersonal, and business communication skills.",
    overview: "This roadmap focuses on professional communication for interviews, meetings, workplace collaboration, stakeholder interaction, and career readiness.",
    basicKnowledge: ["Verbal communication", "Written communication", "Listening skills", "Presentation skills", "Workplace etiquette", "Interpersonal skills", "Business communication fundamentals"],
    certifications: [
      {
        name: "Simplilearn - Introduction to Business Communication",
        provider: "Simplilearn SkillUp",
        url: platformLinks.simplilearnSkillUp,
        process: commonNoExamProcess("Simplilearn SkillUp", "Introduction to Business Communication", "Pass the assessment and download the completion certificate."),
        knowledgeRequired: ["Business communication fundamentals", "Workplace communication", "Written communication", "Professional etiquette"],
        preparationTime: "3-4 hours"
      },
      {
        name: "Great Learning - Effective Communication",
        provider: "Great Learning Academy",
        url: platformLinks.greatLearning,
        process: commonNoExamProcess("Great Learning Academy", "Effective Communication", "Pass the final assessment and download the certificate."),
        knowledgeRequired: ["Communication fundamentals", "Verbal communication", "Non-verbal communication", "Listening skills", "Workplace communication"],
        preparationTime: "3-5 hours"
      },
      {
        name: "Great Learning - Communication Management",
        provider: "Great Learning Academy",
        url: platformLinks.greatLearning,
        process: commonNoExamProcess("Great Learning Academy", "Communication Management", "Complete quizzes and assessments to receive the certificate."),
        knowledgeRequired: ["Communication planning", "Stakeholder management", "Organizational communication", "Communication monitoring"],
        preparationTime: "4-5 hours"
      },
      {
        name: "Alison - Communication Essentials",
        provider: "Alison Learning Platform",
        url: platformLinks.alison,
        process: commonNoExamProcess("Alison Learning Platform", "Communication Essentials", "Pass the final assessment to receive the digital certificate where available."),
        knowledgeRequired: ["Communication basics", "Interpersonal skills", "Professional communication", "Listening and feedback"],
        preparationTime: "4-6 hours"
      },
      {
        name: "Alison - Upgrade Your Communication Skills for Career and Life Success",
        provider: "Alison Learning Platform",
        url: platformLinks.alison,
        process: commonNoExamProcess("Alison Learning Platform", "Upgrade Your Communication Skills for Career and Life Success", "Complete quizzes and final assessment to receive the digital completion credential."),
        knowledgeRequired: ["Personal communication skills", "Professional communication", "Public speaking", "Career communication", "Interpersonal effectiveness"],
        preparationTime: "Not specified in the PDF"
      }
    ]
  },
  {
    slug: "forward-deployed-engineers-fdes",
    title: "Forward Deployed Engineers (FDEs)",
    category: "Career",
    summary: "Understand the customer-facing engineering role that implements, customizes, integrates, and deploys technology solutions in real environments.",
    overview: "The PDF presents FDEs as a major role section rather than a certification list. This page preserves that guidance and avoids inventing certifications.",
    basicKnowledge: ["Programming in Python, JavaScript, Java, or similar languages", "APIs and integrations", "SQL databases", "Cloud platforms", "System design basics", "Communication and presentation skills", "Requirement gathering, stakeholder management, and problem solving"],
    certifications: []
  }
];

const sourceRefs = {
  blsSoftware: {
    sourceName: "U.S. Bureau of Labor Statistics",
    sourceUrl: "https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm"
  },
  blsDataScientists: {
    sourceName: "U.S. Bureau of Labor Statistics",
    sourceUrl: "https://www.bls.gov/ooh/math/data-scientists.htm"
  },
  blsSecurity: {
    sourceName: "U.S. Bureau of Labor Statistics",
    sourceUrl: "https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm"
  },
  blsWeb: {
    sourceName: "U.S. Bureau of Labor Statistics",
    sourceUrl: "https://www.bls.gov/ooh/computer-and-information-technology/web-developers.htm"
  },
  blsMarketing: {
    sourceName: "U.S. Bureau of Labor Statistics",
    sourceUrl: "https://www.bls.gov/ooh/business-and-financial/market-research-analysts.htm"
  },
  blsProject: {
    sourceName: "U.S. Bureau of Labor Statistics",
    sourceUrl: "https://www.bls.gov/ooh/business-and-financial/project-management-specialists.htm"
  },
  blsManagers: {
    sourceName: "U.S. Bureau of Labor Statistics",
    sourceUrl: "https://www.bls.gov/ooh/management/computer-and-information-systems-managers.htm"
  },
  wefSkills: {
    sourceName: "World Economic Forum",
    sourceUrl: "https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/3-skills-outlook/"
  },
  internal: {
    sourceName: "Brainovision internal score",
    sourceUrl: ""
  }
};

function externalStat(label, value, context, source) {
  return { label, value, context, sourceName: source.sourceName, sourceUrl: source.sourceUrl, type: "external" };
}

function internalStat(label, value, context) {
  return { label, value: String(value), unit: "/100", context, sourceName: sourceRefs.internal.sourceName, sourceUrl: "", type: "internal" };
}

function project(title, outcome, tags) {
  return { title, outcome, tags };
}

const courseEnhancements = {
  "forward-deployed-engineers-fdes": {
    displayTitle: "Forward Deployed Engineer (FDE)",
    isFeatured: true,
    featuredRank: 1,
    featuredLabel: "Flagship Track",
    roadmapType: "Flagship roadmap",
    compareCategory: "Technology",
    premiumHero: "Forward Deployed Engineers work where product, customer, and implementation meet: they translate requirements into working solutions, connect APIs and data systems, customize products, communicate with stakeholders, and own deployment outcomes in real environments.",
    topicsCovered: ["Requirement gathering", "Solution design", "APIs and integrations", "Databases", "Cloud deployment", "Customer communication", "Troubleshooting", "Stakeholder management"],
    projectTypes: [
      project("Client requirement-to-solution mapping", "Turn a business problem into a scoped technical implementation plan.", ["Discovery", "Solution design"]),
      project("API integration proof of concept", "Connect two systems and document data flow, authentication, and edge cases.", ["APIs", "Integration"]),
      project("Customer dashboard deployment", "Deploy a basic dashboard that gives a client team visibility into operations.", ["Dashboards", "Deployment"]),
      project("Workflow automation for a client process", "Automate a repeatable customer workflow with clear handoff notes.", ["Automation", "Operations"]),
      project("AI tool implementation for a business team", "Configure and document a practical AI assistant for a business use case.", ["AI tools", "Enablement"])
    ],
    stats: [
      externalStat("Software role outlook", "15%", "Software developers, QA analysts, and testers, 2024-2034", sourceRefs.blsSoftware),
      externalStat("Systems leadership outlook", "15%", "Computer and information systems managers, 2024-2034", sourceRefs.blsManagers),
      internalStat("Client readiness", 88, "Internal score based on communication, implementation, and troubleshooting emphasis"),
      internalStat("Project intensity", 92, "Internal score based on solution design, integrations, and deployment ownership")
    ],
    comparison: {
      difficulty: "Intermediate",
      estimatedTime: "6-10 weeks",
      careerRelevance: "Very high",
      bestFor: "Builders who want customer-facing engineering and implementation ownership",
      projectIntensity: "High",
      outcome: "Customer-facing solution delivery readiness"
    }
  },
  "genai-agents-automation": {
    topicsCovered: ["AI fundamentals", "LLMs", "Prompt engineering", "Responsible AI", "RAG basics", "APIs", "Python foundations"],
    projectTypes: [
      project("AI chatbot", "Build a focused assistant for a defined support or learning task.", ["LLMs", "Prompting"]),
      project("Prompt library", "Create reusable prompt templates for common workflows.", ["Prompting", "Productivity"]),
      project("RAG knowledge assistant", "Prototype document-grounded answering with a small knowledge base.", ["RAG", "Retrieval"]),
      project("Automated email/document assistant", "Draft and summarize workplace content with guardrails.", ["Automation", "Documents"]),
      project("AI workflow automation", "Connect AI outputs with a repeatable business process.", ["APIs", "Workflow"])
    ],
    stats: [
      externalStat("Software role outlook", "15%", "Software developers, QA analysts, and testers, 2024-2034", sourceRefs.blsSoftware),
      externalStat("Skill demand trend", "Fastest-growing", "WEF lists AI and big data among the fastest-growing skills", sourceRefs.wefSkills),
      internalStat("Beginner friendliness", 78, "Internal score based on prerequisite load and entry-level certification accessibility"),
      internalStat("Project readiness", 84, "Internal score based on practical chatbot, RAG, and automation project options")
    ],
    comparison: {
      difficulty: "Beginner to intermediate",
      estimatedTime: "4-8 weeks",
      careerRelevance: "High",
      bestFor: "Students starting with AI, prompting, and automation",
      projectIntensity: "Medium",
      outcome: "AI foundation plus certification readiness"
    }
  },
  "full-stack-web-development-apis": {
    topicsCovered: ["HTML", "CSS", "JavaScript", "Frontend frameworks", "Backend basics", "Databases", "APIs"],
    projectTypes: [
      project("Portfolio website", "Publish a polished site that explains skills and projects.", ["HTML", "CSS"]),
      project("REST API backend", "Create endpoints for a small data-driven application.", ["Backend", "APIs"]),
      project("MERN-style CRUD app", "Build create, read, update, and delete workflows.", ["JavaScript", "Database"]),
      project("Authentication system", "Implement a basic login and protected route flow.", ["Auth", "Security"]),
      project("API-integrated dashboard", "Consume an external API and display useful metrics.", ["APIs", "Dashboard"])
    ],
    stats: [
      externalStat("Web role outlook", "7%", "Web developers and digital designers, 2024-2034", sourceRefs.blsWeb),
      externalStat("Software role outlook", "15%", "Software developers, QA analysts, and testers, 2024-2034", sourceRefs.blsSoftware),
      internalStat("Beginner friendliness", 82, "Internal score based on visible projects and accessible web foundations"),
      internalStat("Portfolio value", 90, "Internal score based on demonstrable project output")
    ],
    comparison: {
      difficulty: "Beginner to intermediate",
      estimatedTime: "6-10 weeks",
      careerRelevance: "High",
      bestFor: "Learners who want visible software projects and API foundations",
      projectIntensity: "High",
      outcome: "Web app and API project readiness"
    }
  },
  "data-analytics-power-bi": {
    topicsCovered: ["Excel", "SQL", "Power BI", "Data cleaning", "DAX", "Dashboards", "Data storytelling"],
    projectTypes: [
      project("Sales dashboard", "Turn sales data into KPI visuals and recommendations.", ["Power BI", "KPIs"]),
      project("Customer segmentation analysis", "Group customer patterns and explain business implications.", ["Analytics", "SQL"]),
      project("Excel-to-Power BI reporting", "Convert spreadsheet reporting into an interactive dashboard.", ["Excel", "Power BI"]),
      project("KPI tracker", "Build a recurring metric tracker for a team or function.", ["Dashboards", "Metrics"]),
      project("Business insights presentation", "Present findings with clear visuals and decision notes.", ["Storytelling", "Presentation"])
    ],
    stats: [
      externalStat("Data scientist outlook", "34%", "Data scientist roles, 2024-2034", sourceRefs.blsDataScientists),
      externalStat("Marketing analyst outlook", "7%", "Market research analysts and marketing specialists, 2024-2034", sourceRefs.blsMarketing),
      internalStat("Beginner friendliness", 80, "Internal score based on Excel, SQL, and Power BI accessibility"),
      internalStat("Business usefulness", 88, "Internal score based on dashboard and reporting applicability")
    ],
    comparison: {
      difficulty: "Beginner",
      estimatedTime: "4-8 weeks",
      careerRelevance: "High",
      bestFor: "Learners who want business insights, dashboards, and reporting skills",
      projectIntensity: "Medium",
      outcome: "Analytics dashboard and reporting readiness"
    }
  },
  "cloud-devops": {
    topicsCovered: ["Cloud fundamentals", "Linux", "GitHub", "CI/CD", "Containers", "Azure", "Google Cloud"],
    projectTypes: [
      project("Static website deployment", "Deploy a simple website and document the hosting workflow.", ["Cloud", "Deployment"]),
      project("CI/CD pipeline", "Automate build or test steps for a small project.", ["GitHub", "CI/CD"]),
      project("Linux server setup", "Configure a basic Linux environment and command workflow.", ["Linux", "Admin"]),
      project("Dockerized app deployment", "Package a simple app and run it consistently.", ["Containers", "Docker"]),
      project("Cloud monitoring demo", "Track health or logs for a deployed service.", ["Monitoring", "Cloud"])
    ],
    stats: [
      externalStat("IT management outlook", "15%", "Computer and information systems managers, 2024-2034", sourceRefs.blsManagers),
      externalStat("Software role outlook", "15%", "Software developers, QA analysts, and testers, 2024-2034", sourceRefs.blsSoftware),
      internalStat("Beginner friendliness", 68, "Internal score based on platform setup and infrastructure prerequisites"),
      internalStat("Project readiness", 86, "Internal score based on deployment, CI/CD, and Linux practice potential")
    ],
    comparison: {
      difficulty: "Intermediate",
      estimatedTime: "6-10 weeks",
      careerRelevance: "High",
      bestFor: "Learners interested in deployment, systems, and platform operations",
      projectIntensity: "High",
      outcome: "Cloud deployment and DevOps foundations"
    }
  },
  "cybersecurity-essentials": {
    topicsCovered: ["Computer fundamentals", "Networking", "Linux basics", "CIA triad", "Web security", "Threat landscape", "Ethical hacking concepts"],
    projectTypes: [
      project("Phishing awareness report", "Create a practical awareness guide with examples and prevention tips.", ["Awareness", "Threats"]),
      project("Basic vulnerability checklist", "Assess a simple system or website against common security checks.", ["Assessment", "Checklist"]),
      project("Network security audit simulation", "Map risks and controls for a small network scenario.", ["Network", "Audit"]),
      project("Password security assessment", "Review password hygiene and suggest controls.", ["Identity", "Security"]),
      project("Incident response playbook", "Document response steps for a common security event.", ["IR", "Process"])
    ],
    stats: [
      externalStat("Security analyst outlook", "29%", "Information security analysts, 2024-2034", sourceRefs.blsSecurity),
      externalStat("Skill demand trend", "Fast-growing", "WEF lists networks and cybersecurity among the fastest-growing skills", sourceRefs.wefSkills),
      internalStat("Beginner friendliness", 72, "Internal score based on networking and Linux prerequisite load"),
      internalStat("Career versatility", 86, "Internal score based on security relevance across industries")
    ],
    comparison: {
      difficulty: "Beginner to intermediate",
      estimatedTime: "5-9 weeks",
      careerRelevance: "Very high",
      bestFor: "Learners interested in security awareness, defense, and risk reduction",
      projectIntensity: "Medium",
      outcome: "Entry-level security awareness and certification readiness"
    }
  },
  "qa-automation-api-testing": {
    topicsCovered: ["Manual testing", "Automation testing", "Selenium", "Playwright", "Postman", "API testing", "JUnit", "ISTQB foundations"],
    projectTypes: [
      project("Selenium test suite", "Automate a small browser workflow and document expected behavior.", ["Selenium", "Automation"]),
      project("API testing collection", "Create API requests, tests, and environment variables.", ["Postman", "APIs"]),
      project("Playwright automation project", "Run cross-browser checks for a sample web app.", ["Playwright", "Testing"]),
      project("Regression testing framework", "Organize repeatable checks for core user flows.", ["Regression", "Framework"]),
      project("Bug reporting workflow", "Document defects with severity, reproduction steps, and evidence.", ["QA", "Reporting"])
    ],
    stats: [
      externalStat("QA tester outlook", "10%", "Software quality assurance analysts and testers, 2024-2034", sourceRefs.blsSoftware),
      externalStat("Software role outlook", "15%", "Software developers, QA analysts, and testers overall, 2024-2034", sourceRefs.blsSoftware),
      internalStat("Beginner friendliness", 78, "Internal score based on accessible manual testing and API testing entry points"),
      internalStat("Project readiness", 88, "Internal score based on automation and API testing project clarity")
    ],
    comparison: {
      difficulty: "Beginner to intermediate",
      estimatedTime: "5-8 weeks",
      careerRelevance: "High",
      bestFor: "Learners who like quality, automation, and repeatable validation",
      projectIntensity: "High",
      outcome: "QA automation portfolio and certification readiness"
    }
  },
  "data-engineering-mlops": {
    topicsCovered: ["Data science foundations", "ETL pipelines", "MLOps", "BigQuery", "Azure data", "Data warehousing", "Data governance"],
    projectTypes: [
      project("ETL pipeline", "Move, transform, and validate a small dataset.", ["ETL", "Data pipelines"]),
      project("BigQuery analytics workflow", "Query and summarize cloud-hosted analytics data.", ["BigQuery", "SQL"]),
      project("Data warehouse mini-project", "Model facts and dimensions for a reporting use case.", ["Warehouse", "Modeling"]),
      project("Model deployment workflow", "Document and prototype model handoff steps.", ["MLOps", "Deployment"]),
      project("Monitoring dashboard", "Track pipeline or model health indicators.", ["Monitoring", "Dashboard"])
    ],
    stats: [
      externalStat("Data scientist outlook", "34%", "Data scientist roles, 2024-2034", sourceRefs.blsDataScientists),
      externalStat("Skill demand trend", "Fastest-growing", "WEF lists AI and big data among the fastest-growing skills", sourceRefs.wefSkills),
      internalStat("Beginner friendliness", 66, "Internal score based on SQL, cloud, and ML workflow prerequisites"),
      internalStat("Project intensity", 90, "Internal score based on pipelines, deployment, and monitoring practice")
    ],
    comparison: {
      difficulty: "Intermediate",
      estimatedTime: "8-12 weeks",
      careerRelevance: "Very high",
      bestFor: "Learners moving from analytics into pipelines, cloud data, and MLOps",
      projectIntensity: "High",
      outcome: "Data pipeline and MLOps foundation"
    }
  },
  "digital-marketing-growth": {
    topicsCovered: ["Digital marketing fundamentals", "SEO", "Content marketing", "Social media", "Google Analytics", "Google Ads", "Funnels"],
    projectTypes: [
      project("SEO audit", "Review a site and recommend search visibility improvements.", ["SEO", "Audit"]),
      project("Content calendar", "Plan content themes, channels, and publishing cadence.", ["Content", "Planning"]),
      project("Ad campaign plan", "Design a search campaign structure with targeting and budget notes.", ["Ads", "PPC"]),
      project("Funnel analysis", "Map conversion stages and identify drop-off risks.", ["Growth", "Funnels"]),
      project("Social media growth dashboard", "Track content performance and audience signals.", ["Social", "Analytics"])
    ],
    stats: [
      externalStat("Marketing analyst outlook", "7%", "Market research analysts and marketing specialists, 2024-2034", sourceRefs.blsMarketing),
      externalStat("Data-driven demand", "87,200", "Average annual openings projected for market research analysts", sourceRefs.blsMarketing),
      internalStat("Beginner friendliness", 86, "Internal score based on accessible tools and certification availability"),
      internalStat("Business usefulness", 84, "Internal score based on direct GTM and reporting applications")
    ],
    comparison: {
      difficulty: "Beginner",
      estimatedTime: "4-7 weeks",
      careerRelevance: "High",
      bestFor: "Learners interested in growth, campaigns, analytics, and content",
      projectIntensity: "Medium",
      outcome: "Marketing campaign and analytics readiness"
    }
  },
  "ai-productivity-office-work": {
    topicsCovered: ["AI basics", "Generative AI", "Prompt engineering", "Responsible AI", "Microsoft Copilot", "Office workflows", "Workplace productivity"],
    projectTypes: [
      project("AI meeting notes workflow", "Create a process for summarizing meetings and tracking actions.", ["AI tools", "Meetings"]),
      project("Prompt templates for office work", "Build a reusable set of prompts for reports, email, and analysis.", ["Prompting", "Productivity"]),
      project("Copilot productivity workflow", "Document AI-assisted workflows across office tasks.", ["Copilot", "Workflow"]),
      project("Document summarization assistant", "Create a repeatable process for summaries and key points.", ["Documents", "AI"]),
      project("Email automation workflow", "Draft, classify, and improve routine email communication.", ["Email", "Automation"])
    ],
    stats: [
      externalStat("Skill demand trend", "Fastest-growing", "WEF lists AI and big data among the fastest-growing skills", sourceRefs.wefSkills),
      externalStat("Technology literacy", "Increasing", "WEF identifies technological literacy as a fast-growing skill", sourceRefs.wefSkills),
      internalStat("Beginner friendliness", 90, "Internal score based on low setup requirements and office-tool familiarity"),
      internalStat("Workplace usefulness", 88, "Internal score based on communication, summarization, and productivity workflows")
    ],
    comparison: {
      difficulty: "Beginner",
      estimatedTime: "2-4 weeks",
      careerRelevance: "High",
      bestFor: "Office workers, students, and professionals adopting AI workflows",
      projectIntensity: "Low to medium",
      outcome: "Practical AI productivity readiness"
    }
  },
  "sales-gtm-crm-systems": {
    topicsCovered: ["CRM fundamentals", "HubSpot", "Salesforce Trailhead", "Inbound sales", "Lead management", "Sales automation", "AI plus CRM"],
    projectTypes: [
      project("CRM pipeline setup", "Create a structured sales pipeline with stages and owner actions.", ["CRM", "Pipeline"]),
      project("Lead scoring workflow", "Define scoring criteria and next actions for leads.", ["Sales", "Automation"]),
      project("Sales email sequence", "Draft a short outreach and follow-up sequence.", ["Email", "GTM"]),
      project("GTM campaign plan", "Map audience, messaging, channels, and metrics.", ["GTM", "Planning"]),
      project("Customer follow-up automation", "Design simple tasks or workflows for post-contact follow-up.", ["CRM", "Automation"])
    ],
    stats: [
      externalStat("Marketing analyst outlook", "7%", "Market research analysts and marketing specialists, 2024-2034", sourceRefs.blsMarketing),
      externalStat("Business systems outlook", "15%", "Computer and information systems managers, 2024-2034", sourceRefs.blsManagers),
      internalStat("Beginner friendliness", 84, "Internal score based on free CRM learning paths and low technical setup"),
      internalStat("Career versatility", 82, "Internal score based on sales, GTM, operations, and CRM overlap")
    ],
    comparison: {
      difficulty: "Beginner",
      estimatedTime: "3-6 weeks",
      careerRelevance: "High",
      bestFor: "Learners interested in CRM, revenue operations, GTM, and sales systems",
      projectIntensity: "Medium",
      outcome: "CRM workflow and GTM operations readiness"
    }
  },
  "product-thinking-agile": {
    topicsCovered: ["Product management", "Product lifecycle", "Agile principles", "Scrum", "Roadmaps", "Prioritization", "User stories"],
    projectTypes: [
      project("Product roadmap", "Create a roadmap tied to goals, users, and delivery phases.", ["Roadmap", "Product"]),
      project("User story map", "Break a product idea into user journeys and stories.", ["Agile", "Stories"]),
      project("Sprint board", "Plan a basic sprint with tasks, owners, and status.", ["Scrum", "Planning"]),
      project("Feature prioritization matrix", "Compare features by impact, effort, and risk.", ["Prioritization", "Strategy"]),
      project("MVP launch plan", "Define scope, metrics, launch steps, and feedback loops.", ["MVP", "Launch"])
    ],
    stats: [
      externalStat("Project role outlook", "6%", "Project management specialists, 2024-2034", sourceRefs.blsProject),
      externalStat("IT project demand", "Growing", "BLS notes demand tied to growing volume and complexity of IT projects", sourceRefs.blsProject),
      internalStat("Beginner friendliness", 83, "Internal score based on concepts, templates, and low tooling barriers"),
      internalStat("Portfolio value", 80, "Internal score based on visible product artifacts and case studies")
    ],
    comparison: {
      difficulty: "Beginner",
      estimatedTime: "3-6 weeks",
      careerRelevance: "Medium to high",
      bestFor: "Learners interested in product, agile teams, and structured delivery",
      projectIntensity: "Medium",
      outcome: "Product thinking and agile execution readiness"
    }
  },
  "career-communication": {
    topicsCovered: ["Verbal communication", "Written communication", "Listening", "Presentation skills", "Workplace etiquette", "Business communication", "Interview communication"],
    projectTypes: [
      project("Resume improvement plan", "Improve resume clarity, role fit, and credential positioning.", ["Resume", "Career"]),
      project("Interview pitch", "Build a concise personal pitch for interviews and networking.", ["Interview", "Speaking"]),
      project("LinkedIn profile upgrade", "Improve profile headline, summary, and project descriptions.", ["LinkedIn", "Branding"]),
      project("Presentation deck", "Prepare a clear deck for a project, idea, or career story.", ["Presentation", "Communication"]),
      project("Professional email writing samples", "Create polished email examples for workplace situations.", ["Writing", "Email"])
    ],
    stats: [
      externalStat("Skill demand trend", "Growing importance", "WEF highlights human-centered skills alongside technology skills", sourceRefs.wefSkills),
      externalStat("Project role outlook", "6%", "Project management specialists, 2024-2034 as a communication-heavy proxy", sourceRefs.blsProject),
      internalStat("Beginner friendliness", 92, "Internal score based on low technical prerequisites"),
      internalStat("Career versatility", 90, "Internal score based on cross-role relevance")
    ],
    comparison: {
      difficulty: "Beginner",
      estimatedTime: "2-4 weeks",
      careerRelevance: "High",
      bestFor: "Students and professionals improving interviews, workplace writing, and presentations",
      projectIntensity: "Low to medium",
      outcome: "Career communication readiness"
    }
  }
};

courses.forEach((course) => {
  Object.assign(course, courseEnhancements[course.slug] || {});
});

export { courses };
