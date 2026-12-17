/* ============================================================
   EDIT THIS FILE: all of your portfolio content lives here.
   Everything else (HTML/CSS/JS) reads from this object.
   ============================================================ */

const PORTFOLIO = {
  name: "Khyalddin Niazi",
  handle: "khyalddin",                // shown in the prompt: guest@khyalddin:~$
  avatar: "assets/avatar.jpeg",
  location: "Seattle, WA",            // shown on the contact page

  // live weather in the top bar (free Open-Meteo API, no key needed). Set to null to hide it.
  weather: { latitude: 47.61, longitude: -122.33, unit: "fahrenheit" },   // unit: "fahrenheit" or "celsius"

  // Short bio shown on the main page (cat bio.txt). Keep it to 2–3 sentences.
  bio: "Hello, World! 🐧 I'm Khyalddin, a problem solver who doesn't quit until it works. Off the clock it's gym PRs and cricket. Same mindset everywhere: show up, outwork yesterday, and bring that energy to every team I join.",

  // neofetch-style info lines next to your photo. You can add more, e.g. { label: "Focus", value: "Cloud · AI" }
  info: [
    { label: "Status", value: "open to work", status: true },   // status:true adds a pulsing green dot
  ],

  socials: {
    github: "https://github.com/khyalddinniazi",
    linkedin: "https://linkedin.com/in/khyalddinniazi",
    email: "khyalddin@gmail.com",
  },

  // demo is optional: leave it out if there's no live link
  projects: [
    {
      name: "devagent",
      description: "Multi-agent CLI that turns a one-sentence task into a tested GitHub pull request. 5 sandboxed Claude agents (planner, coder, tester, debugger, PR writer) with human approval gates. Solved 15/15 test tasks at about $0.39 each; 127 automated tests, including simulated attacks.",
      stack: ["Python", "Claude Agent SDK", "GitHub Actions", "Docker"],
      github: "https://github.com/Khyalddinniazi/devagent",
      demo: "https://github.com/Khyalddinniazi/devagent-action-test",
    },
    {
      name: "profile-explorer",
      description: "Explore any GitHub developer in seconds: profile, top repos, language breakdown, and a side-by-side compare mode with shareable links.",
      stack: ["JavaScript", "HTML", "CSS", "GitHub REST API"],
      github: "https://github.com/Khyalddinniazi/Github-Profiles",
      demo: "https://khyalddinniazi.github.io/Github-Profiles/",
    },
    {
      name: "fadak-auto-sales",
      description: "Full-stack site for a real auto service center: service menu, online appointment booking, and a password-protected admin dashboard. Deployed to production.",
      stack: ["Python", "Flask", "SQLite", "Gunicorn", "Render"],
      github: "https://github.com/Khyalddinniazi/fadak-auto-sales",
      demo: "https://fadak-auto-sales.onrender.com",
    },
    {
      name: "briefing-ai",
      description: "Scrapes a company's public website and uses LLMs to write a structured, multilingual Markdown brochure, with both a CLI and a Streamlit web app.",
      stack: ["Python", "OpenAI API", "Streamlit", "Web Scraping"],
      github: "https://github.com/Khyalddinniazi/BriefingAI",
    },
    {
      name: "cicd-eb-pipeline",
      description: "Continuous delivery pipeline that builds, tests and deploys a Node.js app on every push to GitHub, with a manual approval gate before production.",
      stack: ["AWS CodePipeline", "CodeBuild", "Elastic Beanstalk", "Node.js"],
      github: "https://github.com/Khyalddinniazi/cicd-eb-pipeline",
    },
    {
      name: "aws-ecs-fargate-docker",
      description: "Deployed a Docker container on Amazon ECS with Fargate behind an Application Load Balancer, with health checks and CloudWatch monitoring.",
      stack: ["Docker", "Amazon ECS", "Fargate", "ALB", "CloudWatch"],
      github: "https://github.com/Khyalddinniazi/aws-ecs-fargate-docker-deployment",
    },
    {
      name: "aws-ec2-webserver",
      description: "Public Apache web server on EC2 inside a custom VPC, with a frontend deployed through AWS Amplify.",
      stack: ["Amazon EC2", "VPC", "Apache", "AWS Amplify"],
      github: "https://github.com/Khyalddinniazi/aws-ec2-webserver",
    },
  ],

  resume: {
    pdf: "assets/resume.pdf",         // put your real resume here with this name
    experience: [
      {
        title: "Cloud Support Engineer Intern",
        company: "Amazon Web Services (AWS)",
        period: "May 2025 — Aug 2025",
        points: [
          "Developed an OpenSearch troubleshooting chatbot using Amazon Lex, Python-based AWS Lambda and CloudWatch to automate cluster health checks and reduce manual diagnostic work.",
          "Built diagnostic workflows for cluster health and deployment readiness, linking CloudWatch monitoring data to guided, repeatable investigation steps.",
          "Automated IAM configuration validation to flag overly permissive policies before deployment.",
          "Tested workflows with AWS mentors, wrote technical documentation and presented the solution to stakeholders.",
        ],
      },
      {
        title: "IT Support Technician Trainee (400+ hours hands-on)",
        company: "Per Scholas",
        period: "Aug 2026 — Nov 2026",
        points: [
          "Assembled and configured PC components, diagnosed power and hardware failures, and resolved simulated device support tickets.",
          "Troubleshot Windows, DNS/IP configurations, malware incidents, shared drives and Group Policy settings while documenting resolutions.",
        ],
      },
      {
        title: "Professional Security Officer",
        company: "Allied Universal · Seattle, WA",
        period: "Aug 2023 — May 2026",
        points: [
          "Supported 24/7 security system availability by troubleshooting CCTV, DVR, badge-access and network-connected hardware, coordinating with IT teams and vendors.",
          "Managed visitor credentials, escalated equipment failures and documented technical incidents and resolutions.",
        ],
      },
      {
        title: "Customer Service Associate",
        company: "Pan America LLC · Seattle, WA",
        period: "Sep 2021 — Jul 2023",
        points: ["Resolved point-of-sale hardware issues and customer inquiries in a fast-paced environment, explaining solutions clearly."],
      },
    ],
    skills: [
      { label: "Systems & Support", items: "Windows 10/11, Windows Server 2022, Active Directory, Linux, macOS, OS imaging, hardware diagnostics" },
      { label: "Networking", items: "TCP/IP, DNS, DHCP, SSL/TLS, OSI model, network troubleshooting" },
      { label: "Cloud (AWS)", items: "EC2, S3, IAM, Lambda, CloudWatch, OpenSearch, Lex, CodePipeline, CodeBuild, Elastic Beanstalk" },
      { label: "DevOps", items: "Terraform, Docker, Kubernetes, Git, GitHub, Jenkins, CI/CD" },
      { label: "Programming & AI", items: "Python, Bash, SQL, JavaScript, HTML, CSS, OpenAI API, Streamlit, RAG, prompt engineering, API integration" },
    ],
  },

  // link: the public URL to view the cert. On Credly: open your badge, click "Share", copy the public link.
  certificates: [
    { name: "AWS Certified Solutions Architect – Associate", issuer: "Amazon Web Services", date: "", link: "https://www.credly.com/badges/5198bd6f-cbd2-4561-b580-28deb5e95af6/public_url" },
    { name: "AWS Certified Data Engineer – Associate", issuer: "Amazon Web Services", date: "", link: "https://www.credly.com/badges/a3746af8-797e-4c91-b6d1-6dbcfd66c1ba/public_url" },
    { name: "AWS Certified Machine Learning Engineer – Associate", issuer: "Amazon Web Services", date: "", link: "https://www.credly.com/badges/a3d4992b-d2a6-468c-9949-4da915c98a0f/public_url" },
    { name: "AWS Certified AI Practitioner", issuer: "Amazon Web Services", date: "", link: "https://www.credly.com/badges/b7c97296-4ba1-4ad1-9243-5d995c1153d9/public_url" },
    { name: "CompTIA A+", issuer: "CompTIA", date: "", link: "https://www.credly.com/badges/64f83556-ca1e-4c93-b81d-8c9781c04f66/public_url" },
    { name: "Google AI Professional Certificate", issuer: "Google · Coursera", date: "", link: "https://www.coursera.org/account/accomplishments/professional-cert/3OYH5J7WTJKU" },
  ],

  education: [
    {
      degree: "B.S. Information Technology",
      school: "University of Washington Tacoma",
      period: "Graduated March 2026",
      details: "GPA 3.8 / 4.0 · Coursework: Networking Fundamentals (TCP/IP, DNS, Cisco Packet Tracer), Object-Oriented Programming I & II, Information Systems Analysis & Design, Programming for IT & Systems (C#), Hardware & Software Systems, Threat Modeling.",
    },
    {
      degree: "Associate of Arts (AA), Computer Science",
      school: "Highline College",
      period: "",
      details: "",
    },
    {
      degree: "High School Diploma",
      school: "Foster Senior High School",
      period: "",
      details: "",
    },
  ],
};
