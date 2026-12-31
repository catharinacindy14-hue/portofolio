/* =====================================================
   EDIT FILE INI SAJA. Ganti semua teks [dalam kurung siku]
   dengan datamu. Hapus item yang tidak kamu punya.
   Link yang dikosongkan ("") otomatis tidak ditampilkan.
   ===================================================== */
const CONFIG = {
  name: "Catharina Cindy Setiawati",
  roles: ["Aspiring Data Engineer", "Data Enthusiast",
    "Data Analytics Enthusiast",
    "Business Intelligence Enthusiast",
    "Informatics Student"
  ],
  intro: "I have an interest in Data Engineering and data processing, with practical experience using Python, SQL, ETL, and data pipelines. I enjoy transforming data into structured, valuable information through the use of technology.",
  about: [
    "Hello! I am Catharina Cindy Setiawati, an Informatics student at Atma Jaya University Yogyakarta with a keen interest in Data Engineering, Data Analytics, and Business Intelligence.",
    "I am fascinated by the processes of collecting, cleaning, processing, and managing data to transform it into valuable information that supports decision-making. I have practical experience using Python for data cleaning, working with SQL and NoSQL for database management, and implementing ETL concepts and data pipelines.",
    "Furthermore, I utilize tools such as PowerBI, Tableau, Google Looker Studio, and Streamlit for data visualization and interpretation. My passion for the data field has continued to grow through various academic projects and my experience serving as a Teaching Assistant for a Database course.",
    "I am a disciplined, responsible, and adaptive individual who enjoys learning new things. I am always open to challenges and opportunities to further develop my skills and collaborate on creating data-driven solutions."
  ],
  photo: "remove.png",            
  cv: "CV ATS.pdf",               

  /* ====== TEMPAT LINK SOSIAL MEDIA ====== */
  email: "catharinacindy14@gmail.com",
  socials: [
    { label: "GitHub",    icon: "github",    url: "https://github.com/catharinacindy14-hue" },
    { label: "LinkedIn",  icon: "linkedin",  url: "https://www.linkedin.com/in/catharina-cindy-setiawati-34539b299/" },
    { label: "Instagram", icon: "instagram", url: "https://www.instagram.com/catharinacindyy" },
  ],

  /* ====== PENGALAMAN AKADEMIK ====== */
  academic: [
    { title: "Teaching Assistant - Database", place: "Universitas Atma Jaya Yogyakarta", logo: "logo/uajy.png", period: "September 2026 – December 2026",
      points: ["Teaching, assessing, and supporting IT students in understanding databases", "Designing and developing learning modules, practical assignments, pre-tests, homework, post-tests, and assessments",
        "Lead live sessions on querying SQL, NoSQL, and Cypher databases."
      ] 
    },
    { title: "Top 10 Selected Teams", place: "TALKS Season 2 UAJY", logo: "logo/talks.png", period: "May 2026 – November 2026",
      points: ["An academic program organized by the UAJY Master’s Program in Informatics in collaboration with the TICELS Research Group.",
        "Seminars and interactive discussions for sharing research experiences, developing research ideas, and enhancing academic writing skills.",
        "Fostering a culture of research, collaboration, and knowledge development within the academic environment."
      ] 
    }
  ],

  /* ====== PENGALAMAN ORGANISASI ====== */
  organizations: [
    { title: "Events Division Member", place: "Musyawarah Nasional VII APTIKOM", logo: "logo/aptikom.webp", period: "2026",
      points: ["Managed the overall event activities, from the preparation stage to the execution on the event day.",
        "Took responsibility for overseeing each event session, ensuring activities ran smoothly from beginning to end.",
        "Coordinated with committee members and other divisions to ensure the successful execution of the entire event."
      ] },

    { title: "Division Coordinator", place: "Akademik dan Pretasi HIMAFORKA 2025/2026", logo: "logo/hima.png", period: "[2025] – [2026]",
      points: ["Led and took full responsibility for the division's overall operations and work programs throughout the one-year term.", 
        "Supervised, guided, and coordinated division members to ensure responsibilities and tasks were carried out effectively.",
        "Oversaw the planning and execution of every divisional work program, ensuring each initiative was implemented successfully.",
        "Made strategic decisions and took initiative in addressing challenges to ensure the division operated effectively."
      ] },

    { title: "Secretariat Division Coordinator", place: "Workshop Internal", logo: "logo/workshop-forensic.png", period: "2025",
      points: ["Led and took full responsibility for all secretariat division operations, ensuring every administrative task was properly managed.",
        "Supervised and coordinated division members, ensuring all assigned responsibilities and job descriptions were carried out effectively.",
        "Oversaw all secretariat preparations, administrative needs, and documentation throughout the event preparation and execution stages.",
        "Managed post-event administrative responsibilities and ensured all secretariat tasks were properly completed after the event."
      ] },

    { title: "Event Chairman", place: "Informatics Talk IFEST#13", logo: "logo/ifest.png", period: "2025",
      points: ["Led the entire event development process, from initial planning and concept development to execution and post-event completion.",
        "Developed the event theme and concept, including identifying and selecting suitable speakers aligned with the event objectives.",
        "Directed and coordinated all divisions, ensuring each team member fulfilled their responsibilities and work assignments effectively.",
        "Oversaw the entire event preparation and execution, ensuring all activities were carried out according to the established plans.",
        "Made key decisions, managed challenges, and took full responsibility for the event's overall outcomes and success."
      ] },

    { title: "Event Chairman", place: "Himalearn UTS 2025/2026", logo: "logo/himalearn.png", period: "2025",
      points: ["Led the entire program development process, from initial planning and preparation to successful execution.",
        "Identified and selected suitable tutors for two cohorts within the Informatics study program, ensuring alignment with their academic needs.",
        "Coordinated all preparations and activities to ensure collaborative study sessions ran effectively and met their objectives.",
        "Took full responsibility for the program's overall implementation, addressing challenges and ensuring its successful completion."
      ] },
    
    { title: "Events Division Coordinator", place: "Pengabdian pada Masyarakat", logo: "logo/pengabdian.png", period: "2024",
      points: ["Led the overall event planning process, from developing the initial concept and determining the event theme to finalizing the event structure.",
        "Coordinated all event preparations and ensured every activity was properly organized before implementation.",
        "Oversaw the entire event execution, ensuring all sessions and activities ran smoothly according to the established plan.",
        "Took full responsibility for the event from its initial development through execution and final completion."
      ] },
    
    { title: "Member", place: "Akademik dan Pretasi HIMAFORKA 2024/2025", logo: "logo/himaforka.png", period: "[2024] - [2025]",
      points: ["Took responsibility for assigned divisional work programs and ensured all tasks were completed effectively.",
        "Actively contributed to the planning and execution of division activities in accordance with assigned responsibilities.",
        "Collaborated with fellow division members to support the successful implementation of each work program."
      ] }
  ],

  /* ====== TECHNICAL SKILLS ======*/
  skillGroups: [
    { title: "Programming Languages",  icon: "code",     level: 80, items: ["Python", "SQL", "NoSQL", "Cypher", "Java"] },
    { title: "Databases",              icon: "database", level: 70, items: ["MySQL", "MongoDB", "Oracle", "GraphDB"] },
    { title: "Frameworks & Libraries", icon: "layers",   level: 60, items: ["Pandas", "NumPy", "Matplotlib"] },
    { title: "Core Competencies",      icon: "brain",    level: 50, items: ["Data Cleansing", "Data Modeling", "Query Writing", "ETL Pipelines (belajar)"] },
    { title: "Tools",                  icon: "wrench",   level: 90, items: ["GitHub", "Google Colab", "Visual Studio Code", "Excel", "SQL Server Management Studio", "Visual Studio", "Tableau", "PowerBI", "Google Looker Studio"] }
  ],

  /* ====== SOFT SKILLS (bagian terpisah dari skill teknologi) ====== */
  softSkills: ["Communication", "Teamwork", "Time Management", "Fast Learner", "Problem Solving"],

  /* ====== SERTIFIKAT ====== */
  certificates: [
    { title: "Excel Associate Microsoft 365 Apps", issuer: "Microsoft", year: "July 2025",
      url: "https://www.certiport.com/portal/Pages/PrintTranscriptInfo.aspx?action=Cert&id=499&cvid=RJrh5Z4YWFchpc7Kt48wzg==" },
    { title: "HackerRank SQL Advanced", issuer: "HackerRank", year: "January 2026",
      url: "https://www.hackerrank.com/certificates/83f59b626093" },
    { title: "Programming with Python", issuer: "HackerRank", year: "February 2026",
      url: "https://www.hackerrank.com/certificates/d81d2c3ed3d4" },
    { title: "Programming with Java", issuer: "HackerRank", year: "February 2026",
      url: "https://www.hackerrank.com/certificates/0f848f2f3d94" },
    { title: "Azure Data Fundamentals", issuer: "Microsoft", year: "March 2026",
      url: "https://learn.microsoft.com/en-us/users/catharinacindysetiawati-4317/credentials/cbcd0ae871406ad0?ref=https%3A%2F%2Fwww.linkedin.com%2F" }
  ],

  /* ====== PROYEK ======*/
  projects: [
    { title: "Students Final Grade Predictor", year: 2026, category: "Classification", tags: ["Python", "Machine Learning"],
      desc: "Developing a machine learning model to predict students' final grades based on their learning activities and behaviors, and identifying the factors that influence academic performance.",
      points: [
        "Selected as one of the Top 10 Best Paper Ideas.",
        "Developed an AI model to predict students' final grades based on log activities.",
        "Managed end-to-end pipeline.",
        "Helped lecturers and students evaluate performance."
      ],
      image: "talks.png",   
      link: "", repo: "https://github.com/gabschristopel/grade_prediction_project" 
    },
    { title: "Visualization and Analysis of Streaming Content Catalogs using the Netflix Movies and TV Shows Dataset", year: 2026, category: "Visualization", tags: ["Python", "Google Looker Studio", "Google Colab", "Pandas", "Matplotlib"],
      desc: "A Netflix catalog analysis dashboard, built using Python and Google Looker Studio, highlights the dominance of movies, a peak in title additions during 2019, and the United States' lead in the number of titles. The project includes data cleaning, user testing, and a critical evaluation of the visualizations.",
      points: [
        "Perform data cleaning and preprocessing to ensure the quality of the dataset before analysis.",
        "Exploring the Netflix dataset using Python and Pandas to uncover patterns and trends in content distribution.",
        "Creating interactive data visualizations to present information regarding content types, countries of production, and trends in the addition of titles.",
        "Designing dashboards and evaluating visualizations to make information easier for users to understand."
      ],
      image: "panel ringkasan.jpg",   
      link: "", repo: "https://github.com/catharinacindy14-hue/AnalyzingNetflixServices" 
    },
    { title: "End-to-End Data Governance Program: Telco Customer Churn", year: 2025, category: "Analysis", tags: ["Python", "Google Colab", "Pandas", "NumPy"],
      desc: "An end-to-end data governance program for a fictional telecommunications group, based on the Telco Customer Churn dataset: covering profiling, data quality remediation, DPIA, governance structure, and an AI-readiness roadmap.",
      points: [
        "Performing data profiling and evaluating the quality of the Telco Customer Churn dataset using Python.",
        "Designing Data Governance policies, data classification, security, privacy, DPIA, and the division of responsibilities for data management.",
        "Perform data cleaning and remediation, including correcting data types, standardizing formats, and pseudonymizing customer identities.",
        "Developing a data governance strategy through KPIs, risk analysis, regulatory compliance, and a three-year maturity improvement roadmap."
      ],
      image: "datgov.png",   
      link: "", repo: "https://github.com/catharinacindy14-hue/learngovernancingdata" 
    },
    { title: "Point of Sales Cafe", year: 2026, category: "Software", tags: ["Java", "Netbeans", "SQL"],
      desc: "A system for managing food and beverage sales transactions and raw material inventory in a cafe",
      points: [
        "Developed a Point of Sale (POS) application to manage cafe sales transactions, menu data, and raw material inventory.",
        "Implemented key features including menu management, product search and filtering, order processing, payment methods, and member discounts.",
        "Integrated transaction data management with a database to record sales details and support operational reporting.",
        "Developed the application using Java with NetBeans, implementing a structured system to support daily cafe operations."
      ],
      image: "pos cafe.png",   
      link: "", repo: "https://github.com/catharinacindy14-hue/POSCafe" 
    }
  ]
};
