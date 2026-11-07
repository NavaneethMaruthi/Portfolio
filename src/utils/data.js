/* ============================================================
   src/utils/data.js
   Single source of truth for all resume/portfolio data.
============================================================ */

const RESUME_DATA = {

  /* ── PERSONAL ── */
  personal: {
    name: 'Navaneeth Maruthi',
    initials: 'NM',
    tagline: 'Software & Data Engineer',
    email: 'maruthi.n@northeastern.edu',
    phone: '(857) 421-9106',
    location: 'Boston, MA',
    university: 'Northeastern University',
    degree: 'MS in Computer Science',
    graduationYear: 'May 2027',
    photo: 'assets/img/profile.jpg',
    linkedin: 'https://www.linkedin.com/in/navaneethm32',
    github: 'https://github.com/NavaneethMaruthi',
    resume: 'assets/Navaneeth_Maruthi.pdf',
    available: true,
  },

  /* ── HERO ── */
  hero: {
    intro: 'Hi, I\'m',
    highlight: 'Navaneeth Maruthi',
    subtitle: 'Software & Data Engineer with <strong>2+ years</strong> shipping production-grade web apps and data pipelines at Cognizant. Full-stack to cloud infrastructure — React, Node.js, Spark ETL, and serverless AWS architectures.',
    chips: [
      { label: 'Apache Spark',  type: 'purple' },
      { label: 'Snowflake',     type: 'purple' },
      { label: 'React.js',      type: 'cyan'   },
      { label: 'Node.js',       type: 'cyan'   },
      { label: 'AWS',           type: 'purple' },
      { label: 'Python',        type: 'purple' },
      { label: 'ETL Pipelines', type: 'cyan'   },
      { label: 'Kubernetes',    type: 'purple' },
    ],
    stats: [
      { num: '2+',   label: 'Yrs Experience'   },
      { num: '100+', label: 'Code Reviews Led' },
      { num: '40%',  label: 'Faster Data Prep' },
    ],
  },

  /* ── ABOUT ── */
  about: {
    paragraphs: [
      'Software engineer shipping production-grade web apps and data pipelines at Cognizant. I own features end-to-end — React frontend, Node.js backend, cloud infrastructure on AWS — without handing off.',
      'Most recently architected an async distributed system on AWS evolving a sync API into a serverless event-driven pipeline using <strong>SNS, SQS, Lambda and Terraform</strong> — achieving <strong>614x throughput improvement</strong> in benchmarks. I\'m equally at home writing Spark ETL jobs and shipping React UIs.',
    ],
    skills: [
      {
        category: 'Languages',
        tags: ['Python', 'JavaScript ES6', 'Java', 'Go', 'SQL', 'C++', 'C#'],
      },
      {
        category: 'Frontend',
        tags: ['Three.js', 'React.js', 'Angular', 'HTML5', 'CSS3'],
      },
      {
        category: 'Backend & APIs',
        tags: ['Node.js', 'Spring Boot', 'REST APIs', 'Express.js', 'JWT Auth', 'OpenAPI/Swagger', 'Firebase', 'Stripe', 'Sentry'],
      },
      {
        category: 'Data & Cloud',
        tags: ['Apache Spark', 'Snowflake', 'Hive', 'Kafka', 'AWS Lambda', 'SNS/SQS', 'DynamoDB', 'AWS S3/ECS/ECR', 'AWS Bedrock', 'Terraform', 'GCP', 'CloudWatch', 'ArcGIS Pro/Online'],
      },
      {
        category: 'Databases',
        tags: ['PostgreSQL', 'MongoDB', 'MySQL', 'Snowflake', 'Hive', 'NoSQL'],
      },
      {
        category: 'DevOps & Tools',
        tags: ['Docker', 'Kubernetes', 'CI/CD', 'Git', 'Maven', 'Agile/Scrum'],
      },
    ],
    highlights: [
      {
        icon: '🎓',
        title: 'MS Computer Science — Northeastern University',
        desc: 'Boston, MA · Expected May 2027. Focused on distributed systems, data engineering, and scalable backend architecture.',
      },
      {
        icon: '🏢',
        title: '2+ Years at Cognizant',
        desc: 'Built Spark ETL pipelines processing multi-year datasets for a leading global financial services client, led 100+ code reviews, and shipped Angular + REST API features for enterprise clients.',
      },
      {
        icon: '🌳',
        title: 'Technical Associate Intern — NU Arboretum',
        desc: 'Building the data and GIS foundation (MySQL, ArcGIS) for a future public-facing Arboretum website, organizing 7,500+ records across plants, structures, and recreational features.',
      },
      {
        icon: '🧠',
        title: 'ML & Algorithms',
        desc: 'Built ML models (Random Forest, KNN, Neural Networks) achieving 98.25% accuracy. Implemented Apriori, hierarchical clustering, and gradient descent from scratch.',
      },
      {
        icon: '📜',
        title: 'JPMorgan Chase Software Engineering Simulation',
        desc: 'Completed Forage simulation covering financial software engineering practices — Feb 2026.',
      },
    ],
  },

  /* ── EXPERIENCE ── */
  experience: [
    {
      company: 'Northeastern University — Arboretum',
      role: 'Technical Associate Intern',
      location: 'Boston, MA',
      period: 'Sep 2026 – Present',
      dotStyle: 'default',
      bullets: [
        'Designed and built <strong>MySQL</strong> relational database schemas from the ground up for the Horticulture and Grounds teams, organizing <strong>7,500+ records</strong> — including <strong>2,000+ plant records</strong>, <strong>1,800+ fences and walls</strong>, and <strong>3,700+ recreational features</strong> — into a structured, queryable data foundation.',
        'Conducted field-level <strong>data validation</strong> by cross-checking records against on-site observations, identifying and resolving discrepancies to ensure data integrity across the collected dataset.',
        'Built and published <strong>10+ interactive geospatial feature layers</strong> using <strong>ArcGIS Pro</strong> and <strong>ArcGIS Online</strong>, configuring attribute tables to visualize plant inventory, infrastructure, and recreational assets across the grounds.',
        'Documented database schemas, data collection procedures, and technical workflows as <strong>Phase 1</strong> of a multi-part initiative — laying the foundation that Phase 2 will build the <strong>public-facing Arboretum website</strong> on.',
      ],
      tech: ['MySQL', 'SQL', 'Database Design', 'Data Validation', 'ArcGIS Pro', 'ArcGIS Online', 'GIS', 'Technical Documentation'],
    },
    {
      company: 'Cognizant',
      role: 'Junior Software Engineer · Client: Leading Global Financial Services Firm',
      location: 'Bangalore, India',
      period: 'Nov 2022 – Oct 2024',
      dotStyle: 'default',
      bullets: [
        'Reduced data preparation time by <strong>~40%</strong> by designing <strong>Apache Spark-based ETL</strong> jobs that migrated and transformed <strong>10+ years</strong> of historical datasets across <strong>100+ dataset registrations</strong> into the <strong>AWS Refined Zone</strong>, eliminating manual processing overhead for a <strong>10-person</strong> analytics team.',
        'Reduced new data source onboarding from <strong>24 hours to 3 hours</strong> by registering datasets and defining pipelines via a <strong>Swagger-enabled</strong> REST API, enabling dynamic configuration and reusability across <strong>3 ingestion zones</strong>.',
        'Managed data ingestion across a <strong>3-zone architecture</strong>: <strong>Confirmed Zone</strong> (raw validation & structural integrity), <strong>Semantic Zone</strong> (business logic & semantic transformations), and <strong>Provisioning Zone</strong> (downstream load preparation).',
        'Loaded <strong>100+ datasets</strong> into <strong>Snowflake</strong> for analytical reporting, enforcing <strong>schema contracts</strong> and data quality standards ensuring reliable consumption by a <strong>10-person</strong> enterprise reporting team.',
        'Leveraged <strong>AWS S3</strong> for intermediate staging under <strong>Control-M</strong> orchestration, validated end-to-end using <strong>Prana</strong> and <strong>AWS Athena</strong> — ensuring structural integrity across all datasets pre- and post-migration.',
        'Drove <strong>100+ code reviews</strong> over <strong>~30 months</strong> in <strong>Agile/CI/CD</strong> sprints using Git, collaborating with engineers, QA, and business stakeholders to validate pipeline integrity and ship reliable software.',
      ],
      tech: ['Apache Spark', 'Snowflake', 'AWS S3', 'AWS Athena', 'Control-M', 'Swagger', 'REST APIs', 'Prana', 'Git', 'Agile', 'CI/CD'],
    },
    {
      company: 'Cognizant',
      role: 'Software Engineer Intern',
      location: 'Bangalore, India',
      period: 'Apr 2022 – Sep 2022',
      dotStyle: 'cyan',
      bullets: [
        'Built and shipped <strong>SPA features</strong> for an enterprise internal web application serving <strong>100+ users</strong> using <strong>Spring Boot (Java)</strong> and <strong>Angular</strong>, delivering UI components and backend endpoints across Agile sprint cycles with unit test coverage via Java testing frameworks.',
        'Integrated <strong>Spring Boot REST APIs</strong> into an existing platform to automate internal issue resolution workflows, reducing monthly support tickets by <strong>30%</strong> and removing manual intervention from recurring operational tasks.',
      ],
      tech: ['Spring Boot', 'Java', 'Angular', 'REST APIs', 'Unit Testing', 'Agile'],
    },
  ],

  /* ── PROJECTS ── */
  projects: [
    {
      icon: '🫀',
      title: 'BodyMap 3D — Health Symptom Tracker',
      badge: '✦ Three.js · AI-Powered',
      desc: 'Built a full-stack <strong>interactive 3D health tracker</strong> where users click directly on a realistic GLTF human body model to log symptoms. Implemented <strong>raycasting-based body region detection</strong> across front and back anatomy, severity color markers (green → mild, red → severe), and <strong>AI-powered health insights</strong> via locally hosted LLaMA 3.2. Features a real-time analytics dashboard with JWT auth and bcrypt password hashing.',
      tech: ['React', 'Three.js', 'React Three Fiber', 'Node.js', 'MongoDB', 'JWT', 'LLaMA 3.2', 'Ollama'],
      links: [
        { label: '⌥ GitHub', url: 'https://github.com/NavaneethMaruthi/Body-Map' },
      ],
    },
    {
      icon: '📈',
      title: 'TradeFlow — Distributed FIX Protocol Engine',
      badge: '✦ Distributed Systems · AWS ECS',
      desc: 'Engineered the <strong>Order Router</strong> and <strong>cost-aware circuit breaker</strong> in Go for a distributed FIX protocol trading engine, routing orders across <strong>5 AWS SQS queues</strong> by financial impact and tripping when slippage exceeded <strong>$500/min</strong>. Deployed 4 containerized microservices to <strong>AWS ECS Fargate</strong> via Terraform IaC; instrumented CloudWatch for latency and cost tracking, validated throughput under load with Locust.',
      tech: ['Go', 'AWS SQS', 'AWS ECS Fargate', 'Terraform', 'CloudWatch', 'Locust', 'Docker'],
      links: [
        { label: '⌥ GitHub', url: 'https://github.com/Shanaya-1981/tradeflow' },
      ],
    },
    {
      icon: '🎯',
      title: 'Alignify',
      badge: '✦ Live & Deployed',
      desc: 'Designed and shipped a <strong>product-focused goal-planning app</strong> with emphasis on UX and accessibility. Conducted usability studies, resolved Lighthouse contrast failures, and achieved <strong>WCAG-compliant design</strong> across all components. Secured with JWT auth, protected routes, and persistent MongoDB storage. Containerized with Docker and live on Render.',
      tech: ['React.js', 'Node.js', 'Express', 'MongoDB Atlas', 'JWT', 'Docker', 'Render'],
      links: [
        { label: '🔗 Live', url: 'https://alignify-6va4.onrender.com' },
      ],
    },
    {
      icon: '💼',
      title: 'FreelanceFlow',
      badge: '✦ Full Stack SPA',
      desc: 'Backend-heavy SPA focused on <strong>data modeling and scale</strong> — designed a normalized <strong>4-collection MongoDB schema</strong> handling 50+ users, 300+ projects, and 700+ timesheet entries. Architected real-time notifications, REST API layer with JWT auth, and efficient query patterns to minimize database round trips.',
      tech: ['JavaScript ES6', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'JWT'],
      links: [
        { label: '🔗 Live', url: 'https://freelanceflow-1.onrender.com' },
      ],
    },
    {
      icon: '🔬',
      title: 'Wisconsin Breast Cancer Diagnosis',
      badge: '✦ Outperforms Human Radiologists',
      desc: 'Engineered an end-to-end ML classification pipeline on the Wisconsin Diagnostic dataset. Evaluated 4 model architectures (Logistic Regression, Random Forest, Decision Tree, KNN), implemented GridSearch hyperparameter tuning, and selected the best model based on AUC and false negative rate — achieving <strong>98.25% accuracy</strong> and outperforming human radiologist miss rates at <strong>4.76% false negatives</strong>.',
      tech: ['Python', 'scikit-learn', 'GridSearch', 'Random Forest', 'Logistic Regression', 'KNN', 'Decision Tree'],
      links: [
        { label: '⌥ GitHub', url: 'https://github.com/NavaneethMaruthi/wisconsin-breast-cancer' },
      ],
    },
  ],

  /* ── CONTACT ── */
  contact: {
    heading: 'Contact Me',
    subtext: 'Open to <strong>full-time Data Engineer</strong> and <strong>Full Stack Engineer</strong> opportunities starting <strong>2027</strong>. Based in Boston, MA.',
    links: [
      { icon: '<i class="fa-regular fa-envelope"></i>', label: 'Email',    value: 'maruthi.n@northeastern.edu',  url: 'mailto:maruthi.n@northeastern.edu' },
      { icon: '<i class="fa-brands fa-linkedin"></i>',  label: 'LinkedIn', value: 'linkedin.com/in/navaneethm32', url: 'https://www.linkedin.com/in/navaneethm32' },
      { icon: '<i class="fa-brands fa-github"></i>',    label: 'GitHub',   value: 'github.com/NavaneethMaruthi', url: 'https://github.com/NavaneethMaruthi' },
    ],
  },

};