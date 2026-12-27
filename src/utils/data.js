/* ============================================================
   src/utils/data.js
   Single source of truth for all portfolio content.
   Used by every page: index.html, experience.html,
   projects.html and project.html?id=<case id>
============================================================ */

/* exported RESUME_DATA */

const RESUME_DATA = {
  /* ── PERSONAL ── */
  personal: {
    name: 'Navaneeth Maruthi',
    firstName: 'Navaneeth',
    initials: 'NM',
    tagline: 'Software & Data Engineer',
    email: 'maruthi.n@northeastern.edu',
    location: 'Boston, MA',
    university: 'Northeastern University',
    degree: 'MS in Computer Science',
    graduationYear: 'May 2027',
    focus: 'Distributed systems, data engineering, backend architecture',
    photo: 'assets/img/profile.jpg',
    linkedin: 'https://www.linkedin.com/in/navaneethm32',
    github: 'https://github.com/NavaneethMaruthi',
    resume: 'assets/Navaneeth_Maruthi.pdf',
    available: true,
    availability: 'Open to full-time roles from 2027',
  },

  /* ── HOME: about me ── */
  home: {
    headline: 'I turn messy real-world data into systems people can rely on.',
    intro:
      'Software and data engineer. Two years building production data pipelines at Cognizant for a global financial services firm, now finishing an MS in Computer Science at Northeastern. I like problems where the data is untidy, the stakes are real, and the answer has to hold up.',
    proof: [
      {
        value: '2 yrs',
        label: 'building production data pipelines at Cognizant',
      },
      {
        value: '24h → 3h',
        label: 'to onboard a new data source, after my pipeline work',
      },
      { value: '99.98%', label: 'uptime on my 24/7 MBTA data collector' },
      { value: '92/100', label: 'for my offline AI assistant, with Wi-Fi off' },
    ],
  },

  /* ── EDUCATION (shown on the career line and experience page) ── */
  education: {
    id: 'northeastern',
    school: 'Northeastern University',
    degree: 'MS in Computer Science',
    location: 'Boston, MA',
    period: 'Expected May 2027',
    summary:
      'Distributed systems, data engineering and scalable backend architecture.',
  },

  /* ── EXPERIENCE (newest first) ── */
  experience: [
    {
      id: 'arboretum',
      summary:
        'Turned 7,500+ grounds records into a MySQL and ArcGIS foundation for a future public website.',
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
      tech: [
        'MySQL',
        'SQL',
        'Database Design',
        'Data Validation',
        'ArcGIS Pro',
        'ArcGIS Online',
        'GIS',
        'Technical Documentation',
      ],
    },
    {
      id: 'cognizant-swe',
      summary:
        'Cut new data source onboarding from 24 hours to 3 and data prep by about 40%.',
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
      tech: [
        'Apache Spark',
        'Snowflake',
        'AWS S3',
        'AWS Athena',
        'Control-M',
        'Swagger',
        'REST APIs',
        'Prana',
        'Git',
        'Agile',
        'CI/CD',
      ],
    },
    {
      id: 'cognizant-intern',
      summary:
        'Shipped Spring Boot APIs that cut monthly support tickets by 30%.',
      company: 'Cognizant',
      role: 'Software Engineer Intern',
      location: 'Bangalore, India',
      period: 'Apr 2022 – Sep 2022',
      dotStyle: 'cyan',
      bullets: [
        'Built and shipped <strong>SPA features</strong> for an enterprise internal web application serving <strong>100+ users</strong> using <strong>Spring Boot (Java)</strong> and <strong>Angular</strong>, delivering UI components and backend endpoints across Agile sprint cycles with unit test coverage via Java testing frameworks.',
        'Integrated <strong>Spring Boot REST APIs</strong> into an existing platform to automate internal issue resolution workflows, reducing monthly support tickets by <strong>30%</strong> and removing manual intervention from recurring operational tasks.',
      ],
      tech: [
        'Spring Boot',
        'Java',
        'Angular',
        'REST APIs',
        'Unit Testing',
        'Agile',
      ],
    },
  ],

  /* ── SKILLS ── */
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
      tags: [
        'Node.js',
        'Spring Boot',
        'REST APIs',
        'Express.js',
        'JWT Auth',
        'OpenAPI/Swagger',
        'Firebase',
        'Stripe',
        'Sentry',
      ],
    },
    {
      category: 'Data & Cloud',
      tags: [
        'Apache Spark',
        'Snowflake',
        'Hive',
        'Kafka',
        'AWS Lambda',
        'SNS/SQS',
        'DynamoDB',
        'AWS S3/ECS/ECR',
        'AWS Bedrock',
        'Terraform',
        'GCP',
        'CloudWatch',
        'ArcGIS Pro/Online',
      ],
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

  /* ── OTHER HIGHLIGHTS ── */
  highlights: [
    {
      title: 'ML & algorithms',
      desc: 'Built ML models (Random Forest, KNN, neural networks) reaching 98.25% accuracy. Implemented Apriori, hierarchical clustering and gradient descent from scratch.',
    },
    {
      title: 'JPMorgan Chase Software Engineering Simulation',
      desc: 'Completed the Forage simulation on financial software engineering practices, Feb 2026.',
    },
  ],

  /* ── CASE STUDIES: one page each at project.html?id=<id> ── */
  cases: [
    {
      id: 'mbta',
      color: '#da291c',
      teaser:
        'Logged every Boston subway train every 15 seconds to find where the Red Line stops running evenly.',
      keyResult: {
        value: '39%',
        label: 'irregular gaps at Andrew, double either branch',
      },
      metrics: [
        { value: '15.5M', label: 'vehicle records' },
        { value: '99.98%', label: 'collection uptime' },
        { value: '$0', label: 'a month to run' },
      ],
      visual: 'redline',
      /* Northbound irregular-gap share, 7 am–7 pm, 24 weekdays (repo README) */
      chart: {
        ashmont: { start: ['Fields Corner', '15%'], end: ['JFK/UMass', '17%'] },
        braintree: {
          start: ['Quincy Adams', '15%'],
          end: ['JFK/UMass', '22%'],
        },
        merge: ['Andrew', '39%'],
        trunk: ['South Station to Davis', '28–37%'],
        caption:
          'Irregular gaps between trains, northbound Red Line, 7 am to 7 pm, 24 weekdays (9 Nov to 15 Dec 2026). A gap is irregular when it is under half or over 1.5 times the platform’s typical gap.',
      },
      title: 'MBTA Transit Reliability',
      context: 'Personal project, Nov 2026 to now',
      problem:
        'Red Line riders often get two trains close together and then a long wait. The MBTA publishes where every train is right now, but not the history you would need to measure where service becomes uneven.',
      solution: [
        'A collector on a free-tier Google Cloud VM polls the MBTA API every 15 seconds and stores every raw response, so any parsing mistake can be fixed later.',
        'A heartbeat checks that data is fresh and alerts by email if it goes stale or the disk fills.',
        'DuckDB analysis turns snapshots into arrivals, departures, dwell times and gaps between trains, checked against one train traced by hand and against train counts that must match from station to station.',
      ],
      after: [
        '223,407 polls over 38 days at 99.98% uptime and $0 a month.',
        'Found that uneven service starts where the branches merge: irregular gaps double at Andrew (39%).',
        'Morning rush downtown: trains typically come every 4.3 minutes, but 1 in 10 waits is longer than 9.',
        'Detected a three-day planned diversion from train movements alone: 426 mid-line reversals in a day against a normal 0 to 8.',
      ],
      stack: [
        'Python',
        'DuckDB',
        'Google Cloud',
        'systemd',
        'healthchecks.io',
        'GTFS',
      ],
      links: [
        {
          label: 'Code and findings',
          url: 'https://github.com/NavaneethMaruthi/mbta-transit-reliability',
        },
      ],
    },
    {
      id: 'shopfloor',
      color: '#e0a200',
      teaser:
        'An AI assistant for maintenance technicians that runs fully offline, because plant networks often can’t reach the cloud.',
      keyResult: { value: '92/100', label: 'on the practice pack, Wi-Fi off' },
      metrics: [
        { value: '5', label: 'input types: photo, audio, manual, code, video' },
        { value: '16 GB', label: 'fanless laptop, no cloud' },
        { value: '~5 s', label: 'per video answer, down from 90+' },
      ],
      visual: 'modalities',
      title: 'Shopfloor Assistant',
      context: 'IEEE AI Hackathon 2026, Multimodal LLM Challenge',
      problem:
        'When a machine fails mid-shift, a technician pieces answers together from a long manual, a faded nameplate, an odd noise and a log file. Plant networks are often cut off from the internet on purpose, so cloud AI can’t help, and offline industrial AI is priced for enterprises, not a 40-person shop.',
      solution: [
        'One chat that routes photos, audio, manuals, code and video to small open-weight models running locally through Ollama, with nothing sent to the cloud.',
        'Answers about a manual must quote it, and each quote is checked against the text, so “the manual doesn’t say” can be trusted.',
        'Video becomes one labelled grid of changed frames so it fits the model’s context; generated code runs in a sandbox and retries on failure.',
      ],
      after: [
        '92 of 100 on the practice pack with Wi-Fi off: audio 100%, images 96%, documents 95%, code 85%, video 80%.',
        'Document answers dropped from about 30 seconds to under 9 by switching to an instruct model.',
        'Video went from 25% accuracy at 90–130 seconds to 100% at about 5 seconds on the first four items.',
        'Refused 4 of 5 questions the manual couldn’t answer instead of inventing specifications.',
      ],
      results: [
        { label: 'Audio', value: 100 },
        { label: 'Images', value: 96 },
        { label: 'Documents', value: 95 },
        { label: 'Code', value: 85 },
        { label: 'Video', value: 80 },
      ],
      stack: ['Python', 'Ollama', 'Qwen3-VL', 'Whisper', 'Gradio', 'ffmpeg'],
      links: [
        {
          label: 'Code and test results',
          url: 'https://github.com/NavaneethMaruthi/shopfloor-assistant',
        },
      ],
    },
    {
      id: 'cognizant',
      color: '#127a74',
      teaser:
        'Rebuilt how a global financial services firm onboards and prepares data for its analytics team.',
      keyResult: { value: '24h → 3h', label: 'to onboard a new data source' },
      metrics: [
        { value: '−40%', label: 'data preparation time' },
        { value: '100+', label: 'datasets into Snowflake' },
        { value: '100+', label: 'code reviews led' },
      ],
      visual: 'beforeafter',
      title: 'Data ingestion platform for a global financial services firm',
      context: 'Cognizant, Nov 2022 to Oct 2024',
      problem:
        'A 10-person analytics team was spending heavy manual effort preparing 10+ years of historical data, and every new data source took a full day to onboard.',
      solution: [
        'Spark ETL jobs that migrated and transformed the historical datasets into the AWS refined zone.',
        'Datasets and pipelines registered through a Swagger-documented REST API, reusable across three ingestion zones instead of configured by hand each time.',
        'Loads into Snowflake with schema contracts, staged on S3, validated end to end with Athena.',
      ],
      after: [
        'New data source onboarding went from 24 hours to 3.',
        'Data preparation time dropped by about 40%.',
        '100+ datasets loaded into Snowflake for the enterprise reporting team.',
        'Led 100+ code reviews over about 30 months.',
      ],
      stack: [
        'Apache Spark',
        'Snowflake',
        'AWS S3',
        'Athena',
        'REST APIs',
        'Control-M',
      ],
      links: [],
    },
    {
      id: 'tradeflow',
      color: '#2f8f46',
      teaser:
        'A trading engine that measures what latency costs in dollars, and stops large orders when it costs too much.',
      keyResult: {
        value: '$500/min',
        label: 'slippage trips the circuit breaker',
      },
      metrics: [
        { value: '4', label: 'Go services on ECS Fargate' },
        { value: '5', label: 'SQS queues' },
        { value: '30 s', label: 'breaker cool-down' },
      ],
      visual: 'architecture',
      title: 'TradeFlow',
      context: 'Team of two, Scalable Distributed Systems, Spring 2026',
      problem:
        'In trading, delay costs money: a 200 ms delay on a 5,000-share order at $150.50 can cost over $1,000 in slippage. Monitoring tools show that latency went up, not what it cost.',
      solution: [
        'My part: the order router in Go, which sends orders over 1,000 shares to a priority queue and lowers that threshold before market open.',
        'A cost-aware circuit breaker that stops large orders for 30 seconds when slippage passes $500 a minute.',
        'CloudWatch metrics and Locust load tests. My teammate built the gateway, exchange simulator, cost engine and Terraform.',
      ],
      /* TODO(Navaneeth): add measured Locust results here (orders/sec, p95 latency, a breaker trip test). */
      after: [
        'Runs as four Go services on AWS ECS Fargate across five SQS queues, all provisioned with Terraform.',
        'The cost alert to circuit breaker loop closes on its own, without anyone watching a dashboard.',
      ],
      stack: [
        'Go',
        'AWS SQS',
        'ECS Fargate',
        'Terraform',
        'CloudWatch',
        'Locust',
      ],
      links: [
        { label: 'Code', url: 'https://github.com/Shanaya-1981/tradeflow' },
      ],
    },
    {
      id: 'bodymap',
      color: '#d9467a',
      teaser:
        'Log pain by clicking where it hurts on a 3D body, so the history you bring to a doctor is precise.',
      keyResult: { value: '3D', label: 'click-to-log on front and back' },
      metrics: [
        { value: 'Local', label: 'LLaMA 3.2, notes stay on device' },
        { value: '2', label: 'body models' },
        { value: 'JWT', label: 'sign-in and editable history' },
      ],
      visual: 'screens',
      screens: [
        {
          src: 'https://raw.githubusercontent.com/NavaneethMaruthi/Body-Map/main/screenshots/dashboard.png',
          alt: 'BodyMap dashboard: a 3D body model with two severity markers and a summary panel of recent logs',
        },
        {
          src: 'https://raw.githubusercontent.com/NavaneethMaruthi/Body-Map/main/screenshots/ai.png',
          alt: 'BodyMap AI insight panel suggesting possible causes and next steps for a logged symptom',
        },
      ],
      title: 'BodyMap 3D',
      context: 'Personal project, 2026',
      /* TODO(Navaneeth): confirm this problem statement in your own words. */
      problem:
        'Describing pain to a doctor depends on memory: where it hurt, how badly, and how that changed over weeks. A notes app records words, not where on the body.',
      solution: [
        'Click directly on a 3D body model to log a symptom; raycasting finds the exact region on the front or back.',
        'Markers are coloured by severity, and a dashboard shows totals, average severity and the most affected region.',
        'Insights come from LLaMA 3.2 running locally, so health notes are not sent to a cloud AI service.',
      ],
      /* TODO(Navaneeth): add a real outcome if you have one (people who used it, feedback, a demo link). */
      after: [
        'Full stack app with JWT sign-in and editable history, on male and female body models.',
      ],
      stack: ['React', 'Three.js', 'Node.js', 'MongoDB', 'Ollama'],
      links: [
        {
          label: 'Code and screenshots',
          url: 'https://github.com/NavaneethMaruthi/Body-Map',
        },
      ],
    },
  ],

  /* ── MORE PROJECTS (smaller, link out) ── */
  moreProjects: [
    {
      icon: '🎯',
      title: 'Alignify',
      badge: '✦ Live & Deployed',
      desc: 'Designed and shipped a <strong>product-focused goal-planning app</strong> with emphasis on UX and accessibility. Conducted usability studies, resolved Lighthouse contrast failures, and achieved <strong>WCAG-compliant design</strong> across all components. Secured with JWT auth, protected routes, and persistent MongoDB storage. Containerized with Docker and live on Render.',
      tech: [
        'React.js',
        'Node.js',
        'Express',
        'MongoDB Atlas',
        'JWT',
        'Docker',
        'Render',
      ],
      links: [{ label: '🔗 Live', url: 'https://alignify-6va4.onrender.com' }],
    },
    {
      icon: '💼',
      title: 'FreelanceFlow',
      badge: '✦ Full Stack SPA',
      desc: 'Backend-heavy SPA focused on <strong>data modeling and scale</strong> — designed a normalized <strong>4-collection MongoDB schema</strong> handling 50+ users, 300+ projects, and 700+ timesheet entries. Architected real-time notifications, REST API layer with JWT auth, and efficient query patterns to minimize database round trips.',
      tech: [
        'JavaScript ES6',
        'Node.js',
        'Express',
        'MongoDB',
        'REST APIs',
        'JWT',
      ],
      links: [
        { label: '🔗 Live', url: 'https://freelanceflow-1.onrender.com' },
      ],
    },
    {
      icon: '🔬',
      title: 'Wisconsin Breast Cancer Diagnosis',
      badge: '✦ Outperforms Human Radiologists',
      desc: 'Engineered an end-to-end ML classification pipeline on the Wisconsin Diagnostic dataset. Evaluated 4 model architectures (Logistic Regression, Random Forest, Decision Tree, KNN), implemented GridSearch hyperparameter tuning, and selected the best model based on AUC and false negative rate — achieving <strong>98.25% accuracy</strong> and outperforming human radiologist miss rates at <strong>4.76% false negatives</strong>.',
      tech: [
        'Python',
        'scikit-learn',
        'GridSearch',
        'Random Forest',
        'Logistic Regression',
        'KNN',
        'Decision Tree',
      ],
      links: [
        {
          label: '⌥ GitHub',
          url: 'https://github.com/NavaneethMaruthi/wisconsin-breast-cancer',
        },
      ],
    },
  ],

  /* ── CONTACT ── */
  contact: {
    heading: 'Hiring for 2027?',
    subtext:
      'I’m looking for full-time data engineer and software engineer roles starting in 2027, in Boston or remote.',
    links: [
      {
        label: 'LinkedIn',
        value: 'linkedin.com/in/navaneethm32',
        url: 'https://www.linkedin.com/in/navaneethm32',
      },
      {
        label: 'GitHub',
        value: 'github.com/NavaneethMaruthi',
        url: 'https://github.com/NavaneethMaruthi',
      },
    ],
  },
};