const translations = {
  en: {
    title: "Mahmoud Najmeh | Data Engineer & Data Analyst",
    ops: {
      brand: "DATA ENGINEER & DATA ANALYST",
      status: "Available for opportunities",
      nav: {
        profile: "Profile",
        lab: "Data Lab",
        projects: "Projects",
        connect: "Connect",
      },
      hero: {
        kicker: "DATA ENGINEER & DATA ANALYST",
        portfolio: "PORTFOLIO / 2026",
        statement: "I design the infrastructure behind decisions.",
        capabilities: "Batch. Streaming. Analytics. Production.",
      },
      lab: {
        eyebrow: "LIVE ENGINEERING VIEW",
        title: "Data Intelligence Lab",
        intro:
          "A visual snapshot of how I think about data systems: throughput, reliability, latency, data quality, and the movement of information from source to decision.",
        live: "LIVE",
        throughput: {
          label: "PIPELINE THROUGHPUT",
          title: "Streaming events",
          current: "CURRENT RATE",
          events: "events / min",
          peak: "PEAK",
          backpressure: "BACKPRESSURE",
          healthy: "healthy",
        },
        quality: {
          label: "QUALITY GATES",
          title: "Validation coverage",
          pass_rate: "PASS RATE",
          schema: "Schema checks",
          nulls: "Null constraints",
          freshness: "Freshness SLA",
        },
        latency: {
          label: "PROCESSING LATENCY",
          title: "P95 by layer",
          ingest: "Ingest",
          transform: "Transform",
          quality: "Quality",
          serve: "Serve",
          sla: "All stages inside SLA",
        },
        lineage: {
          label: "DATA LINEAGE",
          title: "From source to decision",
          nodes: "6 ACTIVE NODES",
          source: "SOURCE",
          apis: "APIs",
          json_cdc: "JSON · CDC",
          stream: "STREAM",
          kafka: "Kafka",
          events: "Events",
          compute: "COMPUTE",
          spark: "Spark",
          transform: "Transform",
          storage: "STORAGE",
          delta: "Delta",
          medallion: "Medallion",
          quality: "QUALITY",
          soda: "Soda",
          validate: "Validate",
          consume: "CONSUME",
          bi_ml: "BI / ML",
          decisions: "Decisions",
        },
      },
    },
    name: {
      first: "Mahmoud",
      last: "Najmeh",
    },
    languages: {
      en: "English",
      de: "German",
      pl: "Polish",
      fr: "French",
      tr: "Turkish",
      ar: "Arabic",
      ru: "Russian",
      he: "Hebrew",
    },
    nav: {
      about: "About",
      projects: "Projects",
      services: "Services",
      contact: "Contact",
    },
    weather: {
      loading: "Loading weather...",
      unknown: "Unknown",
      unknown_location: "Unknown location",
      unavailable: "Weather unavailable",
    },
    cookie: {
      title: "We Use Cookies",
      message:
        'This website uses cookies to enhance your browsing experience and provide personalized content. By clicking "Accept," you consent to the use of cookies. You can learn more in our <a href="/privacy-policy.html">Privacy Policy</a>.',
      policy: "Privacy Policy",
      accept: "Accept",
      decline: "Decline",
    },
    architecture: {
      reference: "REFERENCE ARCHITECTURE",
      illustrative: "ILLUSTRATIVE — NOT LIVE TELEMETRY",
      ingest: {
        label: "01 / INGEST",
        title: "Kafka",
        description: "Event streams",
      },
      process: {
        label: "02 / PROCESS",
        title: "Spark",
        description: "Distributed compute",
      },
      store: {
        label: "03 / STORE",
        title: "Delta Lake",
        description: "Trusted data",
      },
      serve: {
        label: "04 / SERVE",
        title: "Analytics",
        description: "Decision layer",
      },
    },
    projects_intro:
      "Selected systems with architecture, implementation details, outcomes, and source code. The projects are the proof—not simulated dashboards.",
    explore: "Explore More",
    section: {
      about: "About Me",
      services: "Services & Pricing",
      projects: "Featured Projects",
      contact: "Get In Touch",
    },
    about: {
      description:
        "Data Engineer and Data Analyst with hands-on experience building ETL/ELT pipelines, batch and real-time data processing systems, scalable lakehouse architectures, and analytics-ready datasets using Python, SQL, Apache Spark, Kafka, Airflow, Delta Lake, and cloud technologies. Completed the 1,000-unit Data Engineer Python program at DCI and the Basisanwendung Datenanalyse (IHK) course with distinction in the competency assessment. Experienced in data quality, governance, statistical analysis, data preparation, database querying, AI-assisted analysis, and backend development with Java and Spring Boot.",
      education: "Education",
    },
    education: {
      java: {
        title: "Java Developer",
        details:
          "- Programming fundamentals, Agile methodologies<br>- Java: OOP, Streams, Concurrency, Maven, Gradle, Testing<br>- Databases: JDBC, Advanced SQL<br>- Frameworks: Spring Boot, Hibernate, Spring Security<br>- REST APIs and Cloud: AWS, GCP",
      },
      it_specialist: {
        title: "IT Specialist for Application Development",
        details:
          "- OOP with Java SE, C# (.NET), Python, JavaScript, PHP<br>- Web and database development, Linux systems<br>- IT project management, business processes<br>- Mathematics and MS Office for IT Processes<br>- Technical English, communication skills",
      },
      "data-engineering": {
        title: "Data Engineer Python",
        details:
          "- 1,000 teaching units at DCI Digital Career Institute<br>- Data Streams & Orchestration: Apache Airflow, schedules/retries, monitoring and alerting, Kafka, batch/stream processing, Apache Spark<br>- Data Lakes & Streaming Systems: lakehouses, Delta Lake, Apache Iceberg, schema evolution, partitioning, versioning, Databricks<br>- Data Quality, Governance & Monitoring: automated quality checks, validation rules, data governance, data lineage, monitoring, privacy and access concepts<br>- Machine Learning for Data Engineers: feature engineering, training data, ML pipelines, MLflow, model deployment and data-drift monitoring<br>- Key professional skills: self-development, creativity, innovation and work culture",
      },
      "data-analysis": {
        title: "Fundamentals of Data Analysis (IHK)",
        details:
          "- 50-hour IHK certificate course<br>- Successfully completed the competency assessment with distinction<br>- Fundamentals of data analysis and understanding data<br>- Data acquisition, preparation and use<br>- Introduction to statistical data analysis<br>- Embedding data analysis and data culture in organizations<br>- Data analysis techniques and tools<br>- AI-assisted analysis and database querying<br>- Practical data analysis module",
      },

      toggle: "Show Details",
      toggleHide: "Hide Details",
    },

    skills: {
      title: "Technical Skills",
      languages: "Languages",
      frameworks: "Frameworks",
      tools: "Tools & Platforms",
      ai: "AI & Machine Learning",
      "data-analytics": "Data Analytics",
      "data-engineering": "Data Engineering",
    },

    tech: {
      java: "Java",
      python: "Python",
      csharp: "C#",
      javascript: "JavaScript",
      sql: "SQL",
      spring: "Spring Boot",
      swiftui: "SwiftUI",
      jetpack: "Jetpack Compose",
      firebase: "Firebase",
      integration: "Integration Tests",
      mockito: "Mockito",
      react: "React",
      rest_api: "REST API",
      ai: "AI",
      nlp: "NLP",
      django: "Django",
      role_auth: "Role-based Auth",
      pdf_export: "PDF Export",
      ui_validation: "UI Validation",
      tensorflow: "TensorFlow",
      computer_vision: "Computer Vision",
      html5: "HTML5",
      css: "CSS",
      postgresql: "PostgreSQL",
      database: "Database",
      canvas: "Canvas",
      frontend: "Frontend",
      dotnet: ".NET",
      aws: "AWS",
      gcp: "GCP",
      docker: "Docker",
      git: "Git",
      mysql: "MySQL",
      ml: "Machine Learning",
      cv: "Computer Vision",
      "python-ai": "Python AI Libraries",
      machine_learning: "Machine Learning",
      swift: "Swift",
      mlnet: "ML.NET",
      wpf: "WPF",
      hibernate: "Hibernate",
      websocket: "WebSocket",
      spark: "Apache Spark",
      airflow: "Apache Airflow",
      kafka: "Apache Kafka",
      mlflow: "MLflow",
      dbt: "dbt",
      "great-expectations": "Great Expectations",
      "delta-lake": "Delta Lake",

      avro: "Avro",
      schema_registry: "Schema Registry",
      docker_compose: "Docker Compose",
      rich_ui: "Rich UI",
      stateful_processing: "Stateful Processing",
      real_time_streaming: "Real-time Streaming",
      pytest: "Pytest",

      dagster: "Dagster",
      pandas: "Pandas",
      sqlalchemy: "SQLAlchemy",
      python: "Python",
      etl: "ETL",
      data_pipeline: "Data Pipeline",
    },

    title: {
      ai: "AI & ML",
      "java-backend": "JAVA DEVELOPER",
      "full-stack": "FULL-STACK DEVELOPER",
      "data-analytics": "DATA ANALYTICS",
      "data-engineering": "DATA ENGINEERING",
    },

    services: {
      subtitle:
        "Professional development services tailored to your business needs",
      note: "<strong>Note:</strong> All prices are estimates. Final pricing depends on project scope and requirements. Contact me for a personalized quote tailored to your specific needs.",
      cta: "Get Started",

      backend: {
        title: "Backend Development",
        price: "€2,500+",
        features: [
          "Spring Boot REST API development",
          "Database design & optimization",
          "Authentication & security implementation",
          "Microservices architecture",
          "API documentation & testing",
          "Deployment to cloud platforms",
        ],
      },

      fullstack: {
        title: "Full-Stack Development",
        price: "€4,000+",
        features: [
          "Complete web application development",
          "Spring Boot backend + React frontend",
          "Responsive UI/UX design",
          "Database integration",
          "User authentication system",
          "Admin dashboard",
        ],
      },

      api: {
        title: "API Development",
        price: "€1,800+",
        features: [
          "Custom REST API development",
          "Database integration (PostgreSQL/MySQL)",
          "JWT authentication",
          "API documentation with Swagger/OpenAPI",
          "Performance optimization",
          "Deployment ready",
        ],
      },

      website: {
        title: "Business Website Package",
        price: "€1,500-€3,000",
        features: [
          "Professional portfolio website",
          "Contact form with email notifications",
          "Mobile responsive design",
          "Basic SEO optimization",
          "Content management system",
          "Social media integration",
        ],
      },

      ai: {
        title: "AI Integration",
        price: "€3,500+",
        features: [
          "Text processing/summarization APIs",
          "Image analysis with TensorFlow",
          "Chatbot integration",
          "Machine learning model deployment",
          "Data visualization dashboards",
          "Custom AI solutions",
        ],
      },
      "data-engineering": {
        title: "Data Engineering",
        price: "€4,500+",
        features: [
          "ETL/ELT pipeline development with Python",
          "Apache Spark & Airflow workflow orchestration",
          "Cloud data platforms (AWS Glue, BigQuery)",
          "MLflow experiment tracking & model registry",
          "Data quality with Great Expectations",
          "Lakehouse architecture (Delta Lake, Iceberg)",
        ],
      },

      maintenance: {
        title: "Maintenance & Support",
        price: "€500/month",
        features: [
          "Regular software updates",
          "Bug fixes and troubleshooting",
          "Performance monitoring",
          "Security patches",
          "Database maintenance",
          "24/7 emergency support",
        ],
      },
    },
    project: {
      impact: "Impact:",
      missing: {
        title: "Missing Person Alert System FullStack",
        description:
          "Police tool developed with Spring Boot, SwiftUI & Jetpack Compose featuring Firebase push notifications, geolocation tracking, and admin panel.",
        duration: "6 Months",
        impact:
          "Enhanced public safety through rapid missing person alerts, reduced police response time by 40%, and improved community engagement in safety initiatives.",
      },
      banking: {
        title: "Banking System FullStack",
        description:
          "Fullstack banking application with email/IP tracking, multi-currency support, transaction processing, and comprehensive testing with Mockito.",
        duration: "6 Months",
        impact:
          "Streamlined financial operations with secure multi-currency transactions, reduced fraudulent activities by 60% through advanced IP tracking, and improved customer satisfaction with real-time transaction processing.",
      },
      ai_text: {
        title: "AI Text Summarizer FullStack",
        description:
          "Multilingual text summarization application powered by Spring Boot REST API with advanced NLP capabilities.",
        duration: "2 Months",
        impact:
          "Increased content consumption efficiency by 70%, supported 15+ languages for global accessibility, and reduced reading time for research and educational materials by automating summarization.",
      },
      student: {
        title: "Student Portal FullStack",
        description:
          "Comprehensive educational platform featuring role-based access control, grading system, PDF export functionality, and online testing.",
        duration: "4 Months",
        impact:
          "Improved educational outcomes for 500+ students, reduced administrative workload by 45% through automated grading and reporting, and enhanced parent-teacher communication with real-time progress tracking.",
      },
      face_analysis: {
        title: "AI Face Analysis",
        description:
          "Image classification system built with Django and TensorFlow, featuring automated processing and custom GUI interface.",
        duration: "4 Months",
        impact:
          "Achieved 95% accuracy in facial recognition tasks, enabled automated security and authentication systems, and provided valuable insights for psychological and behavioral analysis through facial expression recognition.",
      },
      medical_diagnosis: {
        title: "Medical Diagnosis System",
        description:
          "A machine learning-based desktop application built with .NET and ML.NET that predicts potential diseases from user-provided symptoms. Features include natural language symptom input, disease prediction with confidence score, and a WPF-based user-friendly interface.",
        duration: "2 Months",
        impact:
          "Assisted in preliminary diagnosis for 1,000+ users with 88% accuracy, reduced unnecessary hospital visits by 35% through reliable symptom assessment, and empowered individuals with accessible healthcare information for better decision-making.",
      },
      dagster_etl: {
        title: "Dagster ETL Project",
        description:
          "ETL pipeline built with Dagster, Docker, and PostgreSQL demonstrating modern data engineering practices with asset-based orchestration, data quality validation, and automated scheduling.",
        duration: "3 Months",
        impact:
          "Implemented a production-ready ETL pipeline with Dagster orchestration, containerized with Docker for consistent deployments, and integrated with PostgreSQL for reliable data storage. Features automated data validation, asset lineage tracking, and scheduled job execution for reproducible data workflows.",
      },
      cybersecurity_threat: {
        title: "Global Cybersecurity Threat Intelligence Platform",
        description:
          "Production-style data engineering platform that collects, validates, processes, models, searches, and visualizes global vulnerability, exploit, and security advisory intelligence.",
        duration: "Data Engineering & AI Platform",
        impact:
          "Unifies streaming and batch threat data through Kafka, Spark, dbt, and PostgreSQL; delivers Metabase analytics, Qdrant-backed RAG with Grok or Ollama, MLflow tracking, and Prometheus/Grafana observability.",
      },
      fraud_platform: {
        title: "Fraud Detection Platform (Kafka, Spark, Delta Lake, MLflow)",
        description:
          "Real-time fraud detection platform combining Kafka streaming, Spark Structured Streaming, Delta Lake, Random Forest machine learning, and hybrid rule-based risk scoring.",
        duration: "Data Engineering Project",
        impact:
          "Delivers sub-second detection, combines deterministic rules with ML probability scoring, stores alert history in Delta Lake, and provides auditable, fault-tolerant processing with live monitoring.",
      },
      berlin_estate: {
        title: "Berlin Estate ETL Pipeline",
        description:
          "Production-grade event-driven ETL pipeline that consumes Berlin property data from Kafka, orchestrates processing with Airflow, validates quality with Soda Core, and loads curated data into PostgreSQL.",
        duration: "Data Engineering Project",
        impact:
          "Supports batch and streaming ingestion, automated data-quality checks, reusable transformations, PostgreSQL loading, clean CSV exports, and generated quality reports.",
      },
      manufacturing_analytics: {
        title: "Manufacturing Analytics Platform",
        description:
          "Spark-based manufacturing analytics platform for factory telemetry, real-time anomaly detection, Delta Lake versioning, predictive-maintenance clustering, and AI-assisted analysis.",
        duration: "Analytics Engineering Project",
        impact:
          "Processes IoT sensor data through a modular analytics pipeline, detects anomalies in streaming workloads, evaluates machine risk with MLlib, and produces executive and quality outputs.",
      },
      project_management: {
        title: "ProjectFlow - Project Management Platform",
        description:
          "Full-stack project management platform with Spring AI, Kafka and Spring Batch analytics, WebSocket notifications and chat, OAuth2, team collaboration, and task tracking.",
        duration: "Full-Stack Engineering Project",
        impact:
          "Combines real-time collaboration, AI-assisted project workflows, event-driven activity processing, daily analytics, secure role-based access, and centralized project, task, team, and calendar management.",
      },
      bakehouse_dashboard: {
        title: "Bakehouse Analytics Dashboard",
        description:
          "Databricks analytics solution using Delta Live Tables and a medallion architecture to process sales and review data and power an interactive AI/BI dashboard.",
        duration: "Analytics Dashboard Project",
        impact:
          "Automates Bronze, Silver, and Gold transformations, enforces data-quality expectations, classifies customer sentiment, and exposes product and city performance insights.",
      },
      fraud_detection: {
        title: "Fraud Detection System (Kafka)",
        description:
          "Real-time fraud detection system built with Apache Kafka featuring dual-format messaging (Avro + JSON), stateful stream processing, and a rich terminal-based monitoring UI.",
        duration: "3 Months",
        impact:
          "Achieved sub-second fraud detection latency with a 5-tier rules engine, reduced false positives through dynamic user profiling, and ensured full audit trail compliance using automated JSONL logging with daily rotation.",
      },
      view: "View Project",
    },
    contact: {
      info: "Contact Information",
      location: "Berlin, Germany",
      video: "Video About Me",
      phone: "+49 163 9769764",
      pitch:
        "Building a data platform, modernizing pipelines, planning analytics, or hiring a data engineer or data analyst? Send the context, constraints, and desired outcome. I respond with a clear next step.",
      response_label: "RESPONSE WINDOW",
      response_time: "Usually within 24–48 hours",
      response_location:
        "Berlin · CET/CEST · Open to data engineering and data analytics opportunities",
    },
    form: {
      name: "Your Name",
      email: "Your Email",
      subject: "Subject",
      message: "Your Message",
      submit: "Send Message",
    },
    footer: {
      copyright: "© 2026 Mahmoud Najmeh. All rights reserved.",
    },
    thank_you: {
      title: "Thank You",
      heading: "Thank You!",
      message:
        "Your message has been sent successfully. I'll get back to you soon.",
      back: "Back to Home",
    },
    validation: {
      validEmail: "Valid email address",
      invalidEmail: "Please enter a valid email address",
      disposableEmail: "Please use a permanent email address",
      domainNotExist: "Email domain does not exist",
      emailTooLong: "Email address is too long",
      useMajorProvider:
        "Please use a major email provider like Gmail, Outlook, or Yahoo",
    },
    // weather: {
    //     loading: "Loading weather...",
    //     unavailable: "Weather unavailable",
    //     unknown: "Unknown",
    //     unknown_location: "Unknown location",
    //     demo: "Live Demo",
    //     fallback: "Showing Berlin weather"
    // }
  },
  de: {
    title: "Mahmoud Najmeh | Data Engineer & Datenanalyst",
    ops: {
      brand: "DATA ENGINEER & DATENANALYST",
      status: "Offen für neue Möglichkeiten",
      nav: {
        profile: "Profil",
        lab: "Data Lab",
        projects: "Projekte",
        connect: "Kontakt",
      },
      hero: {
        kicker: "DATA ENGINEER & DATENANALYST",
        portfolio: "PORTFOLIO / 2026",
        statement: "Ich entwickle die Infrastruktur hinter Entscheidungen.",
        capabilities: "Batch. Streaming. Analytics. Produktion.",
      },
      lab: {
        eyebrow: "LIVE-ENGINEERING-ANSICHT",
        title: "Data Intelligence Lab",
        intro:
          "Eine visuelle Momentaufnahme meiner Sicht auf Datensysteme: Durchsatz, Zuverlässigkeit, Latenz, Datenqualität und der Informationsfluss von der Quelle bis zur Entscheidung.",
        live: "LIVE",
        throughput: {
          label: "PIPELINE-DURCHSATZ",
          title: "Streaming-Ereignisse",
          current: "AKTUELLE RATE",
          events: "Ereignisse / Min.",
          peak: "SPITZENWERT",
          backpressure: "RÜCKSTAU",
          healthy: "stabil",
        },
        quality: {
          label: "QUALITÄTSPRÜFUNGEN",
          title: "Validierungsabdeckung",
          pass_rate: "ERFOLGSRATE",
          schema: "Schemaprüfungen",
          nulls: "Nullwert-Regeln",
          freshness: "Aktualitäts-SLA",
        },
        latency: {
          label: "VERARBEITUNGSLATENZ",
          title: "P95 je Schicht",
          ingest: "Aufnahme",
          transform: "Transformation",
          quality: "Qualität",
          serve: "Bereitstellung",
          sla: "Alle Stufen innerhalb des SLA",
        },
        lineage: {
          label: "DATENHERKUNFT",
          title: "Von der Quelle zur Entscheidung",
          nodes: "6 AKTIVE KNOTEN",
          source: "QUELLE",
          apis: "APIs",
          json_cdc: "JSON · CDC",
          stream: "STREAM",
          kafka: "Kafka",
          events: "Ereignisse",
          compute: "VERARBEITUNG",
          spark: "Spark",
          transform: "Transformation",
          storage: "SPEICHER",
          delta: "Delta",
          medallion: "Medallion",
          quality: "QUALITÄT",
          soda: "Soda",
          validate: "Validierung",
          consume: "NUTZUNG",
          bi_ml: "BI / ML",
          decisions: "Entscheidungen",
        },
      },
    },
    name: {
      first: "Mahmoud",
      last: "Najmeh",
    },
    languages: {
      en: "Englisch",
      de: "Deutsch",
      pl: "Polnisch",
      fr: "Französisch",
      tr: "Türkisch",
      ar: "Arabisch",
      ru: "Russisch",
      he: "Hebräisch",
    },
    nav: {
      about: "Über mich",
      projects: "Projekte",
      services: "Leistungen",
      contact: "Kontakt",
    },
    weather: {
      loading: "Wetter wird geladen...",
      unknown: "Unbekannt",
      unknown_location: "Unbekannter Standort",
      unavailable: "Wetter nicht verfügbar",
    },
    cookie: {
      title: "Wir verwenden Cookies",
      message:
        'Diese Website verwendet Cookies, um Ihr Browserlebnis zu verbessern und personalisierte Inhalte bereitzustellen. Mit einem Klick auf „Akzeptieren“ stimmen Sie der Verwendung von Cookies zu. Weitere Informationen finden Sie in unserer <a href="/privacy-policy.html">Datenschutzerklärung</a>.',
      policy: "Datenschutzerklärung",
      accept: "Akzeptieren",
      decline: "Ablehnen",
    },
    architecture: {
      reference: "REFERENZARCHITEKTUR",
      illustrative: "ILLUSTRATIV — KEINE LIVE-TELEMETRIE",
      ingest: {
        label: "01 / AUFNAHME",
        title: "Kafka",
        description: "Ereignisströme",
      },
      process: {
        label: "02 / VERARBEITUNG",
        title: "Spark",
        description: "Verteilte Verarbeitung",
      },
      store: {
        label: "03 / SPEICHERUNG",
        title: "Delta Lake",
        description: "Vertrauenswürdige Daten",
      },
      serve: {
        label: "04 / BEREITSTELLUNG",
        title: "Analytics",
        description: "Entscheidungsebene",
      },
    },
    projects_intro:
      "Ausgewählte Systeme mit Architektur, Implementierungsdetails, Ergebnissen und Quellcode. Die Projekte sind der Beweis — keine simulierten Dashboards.",
    explore: "Mehr entdecken",
    section: {
      about: "Über mich",
      services: "Dienste & Preise",
      projects: "Ausgewählte Projekte",
      contact: "Kontakt aufnehmen",
    },
    about: {
      description:
        "Data Engineer und Datenanalyst mit praktischer Erfahrung im Aufbau von ETL/ELT-Pipelines, Batch- und Echtzeit-Datenverarbeitung, skalierbaren Lakehouse-Architekturen und analysebereiten Datensätzen mit Python, SQL, Apache Spark, Kafka, Airflow, Delta Lake und Cloud-Technologien. Abgeschlossen wurden das 1.000-UE-Programm Data Engineer Python bei DCI sowie die Basisanwendung Datenanalyse (IHK) mit Auszeichnung in der Kompetenzüberprüfung. Erfahrung in Datenqualität, Governance, statistischer Datenanalyse, Datenaufbereitung, Datenbankabfragen, KI-gestützter Analyse sowie Backend-Entwicklung mit Java und Spring Boot.",
      education: "Ausbildung",
    },

    education: {
      java: {
        title: "Java-Entwickler",
        details:
          "- Programmiergrundlagen, agile Methoden<br>- Java: OOP, Streams, Concurrency, Maven, Gradle, Testing<br>- Datenbanken: JDBC, fortgeschrittenes SQL<br>- Frameworks: Spring Boot, Hibernate, Spring Security<br>- REST APIs und Cloud: AWS, GCP",
      },
      it_specialist: {
        title: "Fachinformatiker für Anwendungsentwicklung",
        details:
          "- OOP mit Java SE, C# (.NET), Python, JavaScript, PHP<br>- Web- und Datenbankentwicklung, Linux-Systeme<br>- IT-Projektmanagement, Geschäftsprozesse<br>- Mathematik und MS Office für IT-Prozesse<br>- Technisches Englisch, Kommunikationsfähigkeiten",
      },
      "data-engineering": {
        title: "Dateningenieur mit Python",
        details:
          "- 1.000 Unterrichtseinheiten beim DCI Digital Career Institute<br>- Datenströme und -steuerung: Apache Airflow, Zeitpläne/Retry-Logik, Monitoring und Alerting, Kafka, Batch-/Streaming-Verarbeitung, Apache Spark<br>- Data Lakes und Streaming-Systeme: Lakehouses, Delta Lake, Apache Iceberg, Schema-Entwicklung, Partitionierung, Versionierung, Databricks<br>- Datenqualität, Governance und Überwachung: automatisierte Qualitätsprüfungen, Validierungsregeln, Data Governance, Data Lineage, Monitoring, Datenschutz und Zugriffskonzepte<br>- Maschinelles Lernen für Data Engineers: Feature Engineering, Trainingsdaten, ML-Pipelines, MLflow, Modellbereitstellung und Überwachung von Data Drift<br>- Berufliche Schlüsselkompetenzen: Selbst- und Kompetenzentwicklung, Kreativität, Innovation und Arbeitskultur",
      },
      "data-analysis": {
        title: "Basisanwendung Datenanalyse (IHK)",
        details:
          "- IHK-Zertifikatslehrgang mit 50 Unterrichtsstunden<br>- Kompetenzüberprüfung erfolgreich und mit Auszeichnung abgeschlossen<br>- Grundlagen der Datenanalyse und Daten verstehen<br>- Datenbeschaffung, -aufbereitung und -nutzung<br>- Einführung in die statistische Datenanalyse<br>- Datenanalyse und Datenkultur im Unternehmen verankern<br>- Einführung in Techniken und Datenanalyse-Tools<br>- KI-gestützte Analyse und Abfragen von Datenbanken<br>- Praxismodul Datenanalyse",
      },

      toggle: "Details anzeigen",
      toggleHide: "Details ausblenden",
    },

    skills: {
      title: "Technische Fähigkeiten",
      languages: "Programmiersprachen",
      frameworks: "Frameworks",
      tools: "Tools & Plattformen",
      ai: "KI & Machine Learning",
      "data-analytics": "Datenanalyse",
      "data-engineering": "Data Engineering",
    },

    tech: {
      java: "Java",
      python: "Python",
      csharp: "C#",
      javascript: "JavaScript",
      sql: "SQL",
      spring: "Spring Boot",
      swiftui: "SwiftUI",
      jetpack: "Jetpack Compose",
      firebase: "Firebase",
      integration: "Integrationstests",
      mockito: "Mockito",
      react: "React",
      rest_api: "REST API",
      ai: "KI",
      nlp: "NLP",
      django: "Django",
      role_auth: "Rollenbasierte Autorisierung",
      pdf_export: "PDF-Export",
      ui_validation: "UI-Validierung",
      tensorflow: "TensorFlow",
      computer_vision: "Computer Vision",
      html5: "HTML5",
      css: "CSS",
      postgresql: "PostgreSQL",
      database: "Database",
      canvas: "Canvas",
      frontend: "Frontend",
      dotnet: ".NET",
      aws: "AWS",
      gcp: "GCP",
      docker: "Docker",
      git: "Git",
      mysql: "MySQL",
      ml: "Machine Learning",
      cv: "Computer Vision",
      "python-ai": "Python AI-Bibliotheken",
      machine_learning: "Maschinelles Lernen",
      swift: "Swift",
      mlnet: "ML.NET",
      wpf: "WPF",
      hibernate: "Hibernate",
      websocket: "WebSocket",
      spark: "Apache Spark",
      airflow: "Apache Airflow",
      kafka: "Apache Kafka",
      mlflow: "MLflow",
      dbt: "dbt",
      "great-expectations": "Great Expectations",
      "delta-lake": "Delta Lake",

      avro: "Avro",
      schema_registry: "Schema-Registry",
      docker_compose: "Docker Compose",
      rich_ui: "Rich UI",
      stateful_processing: "Zustandsbehaftete Verarbeitung",
      real_time_streaming: "Echtzeit-Streaming",
      pytest: "Pytest",

      dagster: "Dagster",
      pandas: "Pandas",
      sqlalchemy: "SQLAlchemy",
      etl: "ETL",
      data_pipeline: "Datenpipeline",
    },

    title: {
      ai: "KI & ML",
      "java-backend": "JAVA-ENTWICKLER",
      "full-stack": "FULL-STACK ENTWICKLER",
      "data-analytics": "DATENANALYSE",
      "data-engineering": "DATA ENGINEERING",
    },

    services: {
      subtitle:
        "Professionelle Entwicklungsdienste, angepasst an Ihre Geschäftsanforderungen",
      note: "<strong>Hinweis:</strong> Alle Preise sind Schätzungen. Die endgültigen Kosten hängen vom Projektumfang und den Anforderungen ab. Kontaktieren Sie mich für ein maßgeschneidertes Angebot, das auf Ihre spezifischen Bedürfnisse zugeschnitten ist.",
      cta: "Loslegen",

      backend: {
        title: "Backend-Entwicklung",
        price: "€2.500+",
        features: [
          "Entwicklung von Spring Boot REST APIs",
          "Datenbankdesign & -optimierung",
          "Authentifizierung & Sicherheitsumsetzung",
          "Microservices-Architektur",
          "API-Dokumentation & -Tests",
          "Bereitstellung auf Cloud-Plattformen",
        ],
      },

      fullstack: {
        title: "Full-Stack-Entwicklung",
        price: "€4.000+",
        features: [
          "Komplette Webapplikationsentwicklung",
          "Spring Boot Backend + React Frontend",
          "Responsive UI/UX-Design",
          "Datenbankintegration",
          "Benutzerauthentifizierungssystem",
          "Admin-Dashboard",
        ],
      },

      api: {
        title: "API-Entwicklung",
        price: "€1.800+",
        features: [
          "Benutzerdefinierte REST-API-Entwicklung",
          "Datenbankintegration (PostgreSQL/MySQL)",
          "JWT-Authentifizierung",
          "API-Dokumentation mit Swagger/OpenAPI",
          "Leistungsoptimierung",
          "Bereitstellungsfertig",
        ],
      },

      website: {
        title: "Business-Website-Paket",
        price: "€1.500-€3.000",
        features: [
          "Professionelle Portfolio-Website",
          "Kontaktformular mit E-Mail-Benachrichtigungen",
          "Mobil responsives Design",
          "Grundlegende SEO-Optimierung",
          "Content-Management-System",
          "Soziale Medien-Integration",
        ],
      },

      ai: {
        title: "KI-Integration",
        price: "€3.500+",
        features: [
          "Textverarbeitungs-/Zusammenfassungs-APIs",
          "Bildanalyse mit TensorFlow",
          "Chatbot-Integration",
          "Bereitstellung von Machine-Learning-Modellen",
          "Datenvisualisierungs-Dashboards",
          "Benutzerdefinierte KI-Lösungen",
        ],
      },
      "data-engineering": {
        title: "Data Engineering",
        price: "€4.500+",
        features: [
          "ETL/ELT-Pipeline-Entwicklung mit Python",
          "Apache Spark & Airflow Workflow-Orchestrierung",
          "Cloud-Datenplattformen (AWS Glue, BigQuery)",
          "MLflow Experiment-Tracking & Model Registry",
          "Datenqualität mit Great Expectations",
          "Lakehouse-Architektur (Delta Lake, Iceberg)",
        ],
      },

      maintenance: {
        title: "Wartung & Support",
        price: "€500/Monat",
        features: [
          "Regelmäßige Software-Updates",
          "Fehlerbehebung und Troubleshooting",
          "Leistungsüberwachung",
          "Sicherheitsupdates",
          "Datenbankwartung",
          "24/7 Notfallunterstützung",
        ],
      },
    },
    project: {
      impact: "Auswirkungen:",
      missing: {
        title: "Vermissten-Alarmsystem FullStack",
        description:
          "Polizeitool entwickelt mit Spring Boot, SwiftUI & Jetpack Compose mit Firebase-Push-Benachrichtigungen, Geolokalisierung und Admin-Panel.",
        duration: "6 Monate",
        impact:
          "Verbesserte öffentliche Sicherheit durch schnelle Vermisstenalarme, Reduzierung der Polizeireaktionszeit um 40 % und gesteigerte Gemeinschaftsbeteiligung an Sicherheitsinitiativen.",
      },
      banking: {
        title: "Bankensystem FullStack",
        description:
          "Full-Stack-Bankanwendung mit E-Mail/IP-Tracking, Unterstützung für mehrere Währungen, Transaktionsverarbeitung und umfassenden Tests mit Mockito.",
        duration: "6 Monate",
        impact:
          "Optimierte Finanzoperationen mit sicheren Multi-Währungs-Transaktionen, Reduzierung betrügerischer Aktivitäten um 60 % durch fortschrittliches IP-Tracking und verbesserte Kundenzufriedenheit durch Echtzeit-Transaktionsverarbeitung.",
      },
      ai_text: {
        title: "KI-Textzusammenfasser FullStack",
        description:
          "Mehrsprachige Textzusammenfassungsanwendung, unterstützt durch Spring Boot REST API mit fortschrittlichen NLP-Fähigkeiten.",
        duration: "2 Monate",
        impact:
          "Steigerung der Inhaltsnutzungseffizienz um 70 %, Unterstützung von 15+ Sprachen für globale Zugänglichkeit und Reduzierung der Lesezeit für Forschungs- und Bildungsmaterialien durch automatisierte Zusammenfassung.",
      },
      student: {
        title: "Studentenportal FullStack",
        description:
          "Umfassende Bildungsplattform mit rollenbasierter Zugriffskontrolle, Notensystem, PDF-Exportfunktion und Online-Tests.",
        duration: "4 Monate",
        impact:
          "Verbesserte Bildungsergebnisse für 500+ Schüler, Reduzierung des Verwaltungsaufwands um 45 % durch automatisierte Benotung und Berichterstattung sowie verbesserte Eltern-Lehrer-Kommunikation durch Echtzeit-Fortschrittsverfolgung.",
      },
      face_analysis: {
        title: "KI-Gesichtsanalyse",
        description:
          "Bildklassifikationssystem, entwickelt mit Django und TensorFlow, mit automatisierter Verarbeitung und benutzerdefiniertem GUI.",
        duration: "4 Monate",
        impact:
          "Erreichte 95 % Genauigkeit bei Gesichtserkennungsaufgaben, ermöglichte automatisierte Sicherheits- und Authentifizierungssysteme und lieferte wertvolle Einblicke für psychologische und verhaltensbezogene Analysen durch Gesichtsausdruckserkennung.",
      },
      medical_diagnosis: {
        title: "KI-Medizinisches Diagnosesystem",
        description:
          "Eine auf maschinellem Lernen basierende Desktop-Anwendung, entwickelt mit .NET und ML.NET, die potenzielle Krankheiten aus benutzerdefinierten Symptomen vorhersagt. Funktionen umfassen Eingabe von Symptomen in natürlicher Sprache, Krankheitsvorhersage mit Konfidenzwert und eine benutzerfreundliche WPF-basierte Oberfläche.",
        duration: "2 Monate",
        impact:
          "Unterstützung bei der vorläufigen Diagnose für 1.000+ Benutzer mit 88 % Genauigkeit, Reduzierung unnötiger Krankenhausbesuche um 35 % durch zuverlässige Symptombewertung und Stärkung der Einzelpersonen mit zugänglichen Gesundheitsinformationen für bessere Entscheidungsfindung.",
      },
      dagster_etl: {
        title: "Dagster ETL Projekt",
        description:
          "ETL-Pipeline, entwickelt mit Dagster, Docker und PostgreSQL, die moderne Data-Engineering-Praktiken demonstriert, einschließlich asset-basierter Orchestrierung, Datenqualitätsvalidierung und automatisierter Planung.",
        duration: "3 Monate",
        impact:
          "Implementierung einer produktionsreifen ETL-Pipeline mit Dagster-Orchestrierung, containerisiert mit Docker für konsistente Deployments und integriert mit PostgreSQL für zuverlässige Datenspeicherung. Enthält automatisierte Datenvalidierung, Asset-Lineage-Tracking und geplante Jobausführung für reproduzierbare Daten-Workflows.",
      },
      cybersecurity_threat: {
        title: "Globale Cybersecurity-Threat-Intelligence-Plattform",
        description:
          "Produktionsnahe Data-Engineering-Plattform zur Erfassung, Validierung, Verarbeitung, Modellierung, Suche und Visualisierung globaler Schwachstellen-, Exploit- und Sicherheitswarnungsdaten.",
        duration: "Data-Engineering- & KI-Plattform",
        impact:
          "Vereint Streaming- und Batch-Bedrohungsdaten mit Kafka, Spark, dbt und PostgreSQL und liefert Metabase-Analysen, Qdrant-basiertes RAG mit Grok oder Ollama, MLflow-Tracking sowie Prometheus/Grafana-Monitoring.",
      },
      fraud_platform: {
        title: "Betrugserkennungsplattform (Kafka, Spark, Delta Lake, MLflow)",
        description:
          "Echtzeit-Plattform zur Betrugserkennung mit Kafka-Streaming, Spark Structured Streaming, Delta Lake, Random-Forest-Machine-Learning und hybrider regelbasierter Risikobewertung.",
        duration: "Data-Engineering-Projekt",
        impact:
          "Ermöglicht Erkennung mit Subsekunden-Latenz, kombiniert deterministische Regeln mit ML-Wahrscheinlichkeiten, speichert Warnhistorien in Delta Lake und bietet auditierbare, fehlertolerante Verarbeitung mit Live-Monitoring.",
      },
      berlin_estate: {
        title: "Berlin Estate ETL-Pipeline",
        description:
          "Produktionsreife ereignisgesteuerte ETL-Pipeline, die Berliner Immobiliendaten aus Kafka verarbeitet, Abläufe mit Airflow orchestriert, Datenqualität mit Soda Core prüft und kuratierte Daten in PostgreSQL lädt.",
        duration: "Data-Engineering-Projekt",
        impact:
          "Unterstützt Batch- und Streaming-Ingestion, automatisierte Qualitätsprüfungen, wiederverwendbare Transformationen, PostgreSQL-Loading, bereinigte CSV-Exporte und Qualitätsberichte.",
      },
      manufacturing_analytics: {
        title: "Manufacturing Analytics Platform",
        description:
          "Spark-basierte Analyseplattform für Fabriktelemetrie, Echtzeit-Anomalieerkennung, Delta-Lake-Versionierung, Predictive-Maintenance-Clustering und KI-gestützte Analysen.",
        duration: "Analytics-Engineering-Projekt",
        impact:
          "Verarbeitet IoT-Sensordaten durch eine modulare Analytics-Pipeline, erkennt Anomalien in Streaming-Workloads, bewertet Maschinenrisiken mit MLlib und erzeugt Management- und Qualitätsausgaben.",
      },
      project_management: {
        title: "ProjectFlow – Projektmanagement-Plattform",
        description:
          "Full-Stack-Projektmanagement-Plattform mit Spring AI, Kafka- und Spring-Batch-Analysen, WebSocket-Benachrichtigungen und Chat, OAuth2, Teamzusammenarbeit und Aufgabenverwaltung.",
        duration: "Full-Stack-Engineering-Projekt",
        impact:
          "Vereint Echtzeit-Zusammenarbeit, KI-gestützte Projektabläufe, ereignisgesteuerte Aktivitätsverarbeitung, tägliche Analysen, sicheren rollenbasierten Zugriff sowie eine zentrale Verwaltung von Projekten, Aufgaben, Teams und Kalendern.",
      },
      bakehouse_dashboard: {
        title: "Bakehouse Analytics Dashboard",
        description:
          "Databricks-Analyselösung mit Delta Live Tables und Medallion-Architektur zur Verarbeitung von Verkaufs- und Bewertungsdaten für ein interaktives AI/BI-Dashboard.",
        duration: "Analytics-Dashboard-Projekt",
        impact:
          "Automatisiert Bronze-, Silver- und Gold-Transformationen, erzwingt Datenqualitätsregeln, klassifiziert Kundenstimmungen und stellt Produkt- sowie Stadt-Performance bereit.",
      },
      fraud_detection: {
        title: "Betrugserkennungssystem (Kafka)",
        description:
          "Echtzeit-Betrugserkennungssystem auf Basis von Apache Kafka mit Dual-Format-Nachrichten (Avro + JSON), zustandsbehafteter Stream-Verarbeitung und einer umfangreichen Terminal-basierten Monitoring-Oberfläche.",
        duration: "3 Monate",
        impact:
          "Erreichte Betrugserkennung mit Latenz im Subsekundenbereich durch eine 5-stufige Regel-Engine, reduzierte False Positives durch dynamisches Nutzerprofiling und gewährleistete vollständige Audit-Trail-Compliance durch automatisiertes JSONL-Logging mit täglicher Rotation.",
      },
      view: "Projekt ansehen",
    },
    contact: {
      info: "Kontaktinformationen",
      location: "Berlin, Deutschland",
      video: "Video über mich",
      phone: "+49 163 9769764",
      pitch:
        "Sie bauen eine Datenplattform, modernisieren Pipelines oder suchen einen Data Engineer? Senden Sie mir den Kontext, die Rahmenbedingungen und das gewünschte Ergebnis. Ich antworte mit einem klaren nächsten Schritt.",
      response_label: "ANTWORTZEIT",
      response_time: "In der Regel innerhalb von 24–48 Stunden",
      response_location:
        "Berlin · MEZ/MESZ · Offen für Positionen im Data Engineering",
    },
    form: {
      name: "Ihr Name",
      email: "Ihre E-Mail",
      subject: "Betreff",
      message: "Ihre Nachricht",
      submit: "Nachricht senden",
    },
    footer: {
      copyright: "© 2026 Mahmoud Najmeh. Alle Rechte vorbehalten.",
    },
    thank_you: {
      title: "Dankeschön",
      heading: "Vielen Dank!",
      message:
        "Ihre Nachricht wurde erfolgreich gesendet. Ich melde mich bald bei Ihnen.",
      back: "Zurück zur Startseite",
    },
    validation: {
      validEmail: "Gültige E-Mail-Adresse",
      invalidEmail: "Bitte geben Sie eine gültige E-Mail-Adresse ein",
      disposableEmail: "Bitte verwenden Sie eine permanente E-Mail-Adresse",
      domainNotExist: "E-Mail-Domain existiert nicht",
      emailTooLong: "E-Mail-Adresse ist zu lang",
      useMajorProvider:
        "Bitte verwenden Sie einen großen E-Mail-Anbieter wie Gmail, Outlook oder Yahoo",
    },
    // weather: {
    //     loading: "Wetter wird geladen...",
    //     unavailable: "Wetter nicht verfügbar",
    //     unknown: "Unbekannt",
    //     unknown_location: "Unbekannter Ort",
    //     demo: "Live Demo",
    //     fallback: "Zeige Berlin Wetter"
    // }
  },
  pl: {
    title: "Mahmoud Najmeh | Inżynier Danych i Analityk Danych",
    ops: {
      brand: "INŻYNIER DANYCH & ANALITYK DANYCH",
      status: "Otwarty na nowe możliwości",
      nav: {
        profile: "Profil",
        lab: "Laboratorium danych",
        projects: "Projekty",
        connect: "Kontakt",
      },
      hero: {
        kicker: "INŻYNIER DANYCH & ANALITYK DANYCH",
        portfolio: "PORTFOLIO / 2026",
        statement: "Projektuję infrastrukturę stojącą za decyzjami.",
        capabilities: "Batch. Streaming. Analityka. Produkcja.",
      },
      lab: {
        eyebrow: "PODGLĄD INŻYNIERII NA ŻYWO",
        title: "Laboratorium analityki danych",
        intro:
          "Wizualny obraz mojego podejścia do systemów danych: przepustowość, niezawodność, opóźnienia, jakość danych i przepływ informacji od źródła do decyzji.",
        live: "NA ŻYWO",
        throughput: {
          label: "PRZEPUSTOWOŚĆ PIPELINE’U",
          title: "Zdarzenia strumieniowe",
          current: "BIEŻĄCE TEMPO",
          events: "zdarzeń / min",
          peak: "SZCZYT",
          backpressure: "BACKPRESSURE",
          healthy: "stabilnie",
        },
        quality: {
          label: "BRAMKI JAKOŚCI",
          title: "Pokrycie walidacji",
          pass_rate: "WSPÓŁCZYNNIK ZALICZEŃ",
          schema: "Kontrole schematu",
          nulls: "Ograniczenia null",
          freshness: "SLA świeżości",
        },
        latency: {
          label: "OPÓŹNIENIE PRZETWARZANIA",
          title: "P95 według warstwy",
          ingest: "Ingest",
          transform: "Transformacja",
          quality: "Jakość",
          serve: "Udostępnianie",
          sla: "Wszystkie etapy w granicach SLA",
        },
        lineage: {
          label: "POCHODZENIE DANYCH",
          title: "Od źródła do decyzji",
          nodes: "6 AKTYWNYCH WĘZŁÓW",
          source: "ŹRÓDŁO",
          apis: "API",
          json_cdc: "JSON · CDC",
          stream: "STRUMIEŃ",
          kafka: "Kafka",
          events: "Zdarzenia",
          compute: "OBLICZENIA",
          spark: "Spark",
          transform: "Transformacja",
          storage: "MAGAZYN",
          delta: "Delta",
          medallion: "Medallion",
          quality: "JAKOŚĆ",
          soda: "Soda",
          validate: "Walidacja",
          consume: "ODBIORCY",
          bi_ml: "BI / ML",
          decisions: "Decyzje",
        },
      },
    },
    name: {
      first: "Mahmoud",
      last: "Najmeh",
    },
    languages: {
      en: "angielski",
      de: "niemiecki",
      pl: "polski",
      fr: "francuski",
      tr: "turecki",
      ar: "arabski",
      ru: "rosyjski",
      he: "hebrajski",
    },
    nav: {
      about: "O mnie",
      projects: "Projekty",
      services: "Usługi",
      contact: "Kontakt",
    },
    weather: {
      loading: "Ładowanie pogody...",
      unknown: "Nieznane",
      unknown_location: "Nieznana lokalizacja",
      unavailable: "Pogoda niedostępna",
    },
    cookie: {
      title: "Używamy plików cookie",
      message:
        'Ta witryna używa plików cookie, aby poprawić komfort przeglądania i dostarczać spersonalizowane treści. Klikając „Akceptuj”, wyrażasz zgodę na ich używanie. Więcej informacji znajdziesz w naszej <a href="/privacy-policy.html">Polityce prywatności</a>.',
      policy: "Polityka prywatności",
      accept: "Akceptuj",
      decline: "Odrzuć",
    },
    architecture: {
      reference: "ARCHITEKTURA REFERENCYJNA",
      illustrative: "SCHEMAT POGLĄDOWY — NIE TELEMETRIA NA ŻYWO",
      ingest: {
        label: "01 / POZYSKIWANIE",
        title: "Kafka",
        description: "Strumienie zdarzeń",
      },
      process: {
        label: "02 / PRZETWARZANIE",
        title: "Spark",
        description: "Przetwarzanie rozproszone",
      },
      store: {
        label: "03 / PRZECHOWYWANIE",
        title: "Delta Lake",
        description: "Wiarygodne dane",
      },
      serve: {
        label: "04 / UDOSTĘPNIANIE",
        title: "Analityka",
        description: "Warstwa decyzyjna",
      },
    },
    projects_intro:
      "Wybrane systemy z architekturą, szczegółami implementacji, rezultatami i kodem źródłowym. Projekty są dowodem — nie symulowanymi pulpitami.",
    explore: "Odkryj więcej",
    section: {
      about: "O mnie",
      services: "Usługi i Ceny",
      projects: "Wybrane projekty",
      contact: "Skontaktuj się",
    },
    about: {
      description:
        "Inżynier danych i analityk danych z praktycznym doświadczeniem w budowaniu potoków ETL/ELT, przetwarzaniu wsadowym i w czasie rzeczywistym, skalowalnych architekturach lakehouse oraz przygotowywaniu danych do analiz z użyciem Python, SQL, Apache Spark, Kafka, Airflow, Delta Lake i technologii chmurowych. Ukończył program Data Engineer Python w DCI obejmujący 1000 jednostek dydaktycznych oraz kurs Basisanwendung Datenanalyse (IHK) z wyróżnieniem w ocenie kompetencji. Doświadczenie w jakości danych, governance, analizie statystycznej, przygotowaniu danych, zapytaniach do baz danych, analizie wspieranej przez AI oraz backendzie Java i Spring Boot.",
      education: "Wykształcenie",
    },

    education: {
      java: {
        title: "Programista Java",
        details:
          "- Podstawy programowania, metodologie Agile<br>- Java: OOP, Strumienie, Współbieżność, Maven, Gradle, Testowanie<br>- Bazy danych: JDBC, Zaawansowany SQL<br>- Frameworki: Spring Boot, Hibernate, Spring Security<br>- API REST i Chmura: AWS, GCP",
      },
      it_specialist: {
        title: "Specjalista IT ds. Rozwoju Aplikacji",
        details:
          "- OOP z Java SE, C# (.NET), Python, JavaScript, PHP<br>- Rozwój aplikacji webowych i baz danych, systemy Linux<br>- Zarządzanie projektami IT, procesy biznesowe<br>- Matematyka i MS Office w procesach IT<br>- Angielski techniczny, umiejętności komunikacyjne",
      },
      "data-engineering": {
        title: "Inżynier danych (Python)",
        details:
          "- 1000 jednostek dydaktycznych w DCI Digital Career Institute<br>- Strumienie danych i orkiestracja: Apache Airflow, harmonogramy/ponowienia, monitoring i alerty, Kafka, przetwarzanie wsadowe i strumieniowe, Apache Spark<br>- Data Lakes i systemy streamingowe: lakehouse, Delta Lake, Apache Iceberg, ewolucja schematu, partycjonowanie, wersjonowanie, Databricks<br>- Jakość danych, governance i monitoring: automatyczne kontrole jakości, reguły walidacji, data governance, data lineage, monitoring, prywatność i kontrola dostępu<br>- Machine Learning dla Data Engineerów: feature engineering, dane treningowe, pipeline ML, MLflow, wdrażanie modeli i monitoring data drift<br>- Kluczowe kompetencje zawodowe: rozwój własny, kreatywność, innowacyjność i kultura pracy",
      },
      "data-analysis": {
        title: "Podstawy analizy danych (IHK)",
        details:
          "- 50-godzinny kurs certyfikacyjny IHK<br>- Ocena kompetencji ukończona z wyróżnieniem<br>- Podstawy analizy danych i rozumienie danych<br>- Pozyskiwanie, przygotowanie i wykorzystanie danych<br>- Wprowadzenie do statystycznej analizy danych<br>- Wdrażanie analizy danych i kultury danych w organizacji<br>- Techniki i narzędzia analizy danych<br>- Analiza wspierana przez AI i zapytania do baz danych<br>- Praktyczny moduł analizy danych",
      },

      toggle: "Pokaż szczegóły",
      toggleHide: "Ukryj szczegóły",
    },

    skills: {
      title: "Umiejętności techniczne",
      languages: "Języki programowania",
      frameworks: "Frameworki",
      tools: "Narzędzia i platformy",
      ai: "AI i uczenie maszynowe",
      "data-analytics": "Analityka danych",
      "data-engineering": "Inżynieria Danych",
    },

    tech: {
      java: "Java",
      python: "Python",
      csharp: "C#",
      javascript: "JavaScript",
      sql: "SQL",
      spring: "Spring Boot",
      swiftui: "SwiftUI",
      jetpack: "Jetpack Compose",
      firebase: "Firebase",
      integration: "Testy integracyjne",
      mockito: "Mockito",
      react: "React",
      rest_api: "API REST",
      ai: "SI",
      nlp: "Przetwarzanie języka naturalnego",
      django: "Django",
      role_auth: "Autoryzacja oparta na rolach",
      pdf_export: "Eksport PDF",
      ui_validation: "Walidacja interfejsu użytkownika",
      tensorflow: "TensorFlow",
      computer_vision: "Wizja komputerowa",
      html5: "HTML5",
      css: "CSS",
      postgresql: "PostgreSQL",
      database: "Baza danych",
      canvas: "Canvas",
      frontend: "Frontend",
      dotnet: ".NET",
      aws: "AWS",
      gcp: "GCP",
      docker: "Docker",
      git: "Git",
      mysql: "MySQL",
      ml: "Uczenie Maszynowe",
      cv: "Wizja komputerowa",
      "python-ai": "Biblioteki AI Pythona",
      machine_learning: "Uczenie Maszynowe",
      swift: "Swift",
      mlnet: "ML.NET",
      wpf: "WPF",
      hibernate: "Hibernate",
      websocket: "WebSocket",
      spark: "Apache Spark",
      airflow: "Apache Airflow",
      kafka: "Apache Kafka",
      mlflow: "MLflow",
      dbt: "dbt",
      "great-expectations": "Great Expectations",
      "delta-lake": "Delta Lake",

      avro: "Avro",
      schema_registry: "Rejestr schematów",
      docker_compose: "Docker Compose",
      rich_ui: "Rich UI",
      stateful_processing: "Przetwarzanie stanowe",
      real_time_streaming: "Strumieniowanie w czasie rzeczywistym",
      pytest: "Pytest",

      dagster: "Dagster",
      pandas: "Pandas",
      sqlalchemy: "SQLAlchemy",
      etl: "ETL",
      data_pipeline: "Pipeline danych",
    },

    title: {
      ai: "AI & ML",
      "java-backend": "PROGRAMISTA JAVA",
      "full-stack": "PROGRAMISTA FULL-STACK",
      "data-analytics": "ANALITYKA DANYCH",
      "data-engineering": "INŻYNIERIA DANYCH",
    },

    services: {
      subtitle:
        "Profesjonalne usługi programistyczne dostosowane do potrzeb Twojej firmy",
      note: "<strong>Uwaga:</strong> Wszystkie ceny są szacunkowe. Ostateczna cena zależy od zakresu projektu i wymagań. Skontaktuj się ze mną, aby uzyskać spersonalizowaną ofertę dostosowaną do Twoich specyficznych potrzeb.",
      cta: "Zacznij",

      backend: {
        title: "Rozwój Backend",
        price: "€2 500+",
        features: [
          "Rozwój API REST Spring Boot",
          "Projektowanie i optymalizacja bazy danych",
          "Implementacja uwierzytelniania i bezpieczeństwa",
          "Architektura mikrousług",
          "Dokumentacja i testy API",
          "Wdrożenie na platformach chmurowych",
        ],
      },

      fullstack: {
        title: "Rozwój Full-Stack",
        price: "€4 000+",
        features: [
          "Kompletny rozwój aplikacji webowych",
          "Backend Spring Boot + frontend React",
          "Responsywny design UI/UX",
          "Integracja z bazą danych",
          "System uwierzytelniania użytkowników",
          "Panel administracyjny",
        ],
      },

      api: {
        title: "Rozwój API",
        price: "€1 800+",
        features: [
          "Niestandardowy rozwój API REST",
          "Integracja z bazą danych (PostgreSQL/MySQL)",
          "Uwierzytelnianie JWT",
          "Dokumentacja API z Swagger/OpenAPI",
          "Optymalizacja wydajności",
          "Gotowy do wdrożenia",
        ],
      },

      website: {
        title: "Pakiet strony biznesowej",
        price: "€1 500-€3 000",
        features: [
          "Profesjonalna strona portfolio",
          "Formularz kontaktowy z powiadomieniami e-mail",
          "Responsywny design mobilny",
          "Podstawowa optymalizacja SEO",
          "System zarządzania treścią",
          "Integracja z mediami społecznościowymi",
        ],
      },

      ai: {
        title: "Integracja AI",
        price: "€3 500+",
        features: [
          "API przetwarzania i podsumowywania tekstu",
          "Analiza obrazów z TensorFlow",
          "Integracja chatbotów",
          "Wdrożenie modeli uczenia maszynowego",
          "Pulpity wizualizacji danych",
          "Niestandardowe rozwiązania AI",
        ],
      },
      "data-engineering": {
        title: "Inżynieria Danych",
        price: "€4 500+",
        features: [
          "Tworzenie pipeline’ów ETL/ELT w Pythonie",
          "Orkiestracja workflow (Apache Spark & Airflow)",
          "Platformy danych w chmurze (AWS Glue, BigQuery)",
          "MLflow – śledzenie eksperymentów i rejestr modeli",
          "Jakość danych z Great Expectations",
          "Architektura Lakehouse (Delta Lake, Iceberg)",
        ],
      },

      maintenance: {
        title: "Utrzymanie i wsparcie",
        price: "€500/miesiąc",
        features: [
          "Regularne aktualizacje oprogramowania",
          "Naprawa błędów i rozwiązywanie problemów",
          "Monitorowanie wydajności",
          "Poprawki bezpieczeństwa",
          "Utrzymanie bazy danych",
          "Wsparcie awaryjne 24/7",
        ],
      },
    },
    project: {
      impact: "Wpływ:",
      missing: {
        title: "System Alarmowy dla Osób Zaginionych FullStack",
        description:
          "Narzędzie policyjne opracowane z użyciem Spring Boot, SwiftUI i Jetpack Compose, z powiadomieniami push Firebase, śledzeniem geolokalizacji i panelem administracyjnym.",
        duration: "6 miesięcy",
        impact:
          "Zwiększone bezpieczeństwo publiczne dzięki szybkim alarmom o osobach zaginionych, skrócenie czasu reakcji policji o 40% i poprawa zaangażowania społeczności w inicjatywy bezpieczeństwa.",
      },
      banking: {
        title: "System Bankowy FullStack",
        description:
          "Aplikacja bankowa full-stack z śledzeniem e-mail/IP, obsługą wielu walut, przetwarzaniem transakcji i kompleksowymi testami z użyciem Mockito.",
        duration: "6 miesięcy",
        impact:
          "Usprawnione operacje finansowe dzięki bezpiecznym transakcjom wielowalutowym, zmniejszenie oszustw o 60% dzięki zaawansowanemu śledzeniu IP oraz poprawa satysfakcji klientów dzięki przetwarzaniu transakcji w czasie rzeczywistym.",
      },
      ai_text: {
        title: "Podsumowywacz Tekstu AI FullStack",
        description:
          "Wielojęzyczna aplikacja do podsumowywania tekstu, oparta na API REST Spring Boot z zaawansowanymi możliwościami przetwarzania języka naturalnego.",
        duration: "2 miesiące",
        impact:
          "Zwiększenie efektywności konsumpcji treści o 70%, obsługa ponad 15 języków dla globalnej dostępności oraz skrócenie czasu czytania materiałów badawczych i edukacyjnych dzięki automatyzacji podsumowań.",
      },
      student: {
        title: "Portal Studencki FullStack",
        description:
          "Kompleksowa platforma edukacyjna z kontrolą dostępu opartą na rolach, systemem ocen, funkcją eksportu PDF i testami online.",
        duration: "4 miesiące",
        impact:
          "Poprawa wyników edukacyjnych dla ponad 500 uczniów, zmniejszenie obciążenia administracyjnego o 45% dzięki automatycznemu ocenianiu i raportowaniu oraz usprawnienie komunikacji rodzic-nauczyciel dzięki śledzeniu postępów w czasie rzeczywistym.",
      },
      face_analysis: {
        title: "Analiza Twarzy AI",
        description:
          "System klasyfikacji obrazów zbudowany z użyciem Django i TensorFlow, z automatycznym przetwarzaniem i niestandardowym interfejsem GUI.",
        duration: "4 miesiące",
        impact:
          "Osiągnięto 95% dokładność w zadaniach rozpoznawania twarzy, umożliwiono zautomatyzowane systemy bezpieczeństwa i uwierzytelniania oraz dostarczono cenne informacje do analiz psychologicznych i behawioralnych poprzez rozpoznawanie wyrazu twarzy.",
      },
      medical_diagnosis: {
        title: "System Diagnostyki Medycznej z AI",
        description:
          "Aplikacja desktopowa oparta na uczeniu maszynowym, zbudowana z użyciem .NET i ML.NET, przewidująca potencjalne choroby na podstawie objawów podanych przez użytkownika. Funkcje obejmują wprowadzanie objawów w języku naturalnym, przewidywanie chorób z poziomem pewności oraz przyjazny dla użytkownika interfejs oparty na WPF.",
        duration: "2 miesiące",
        impact:
          "Wsparcie wstępnej diagnozy dla ponad 1000 użytkowników z dokładnością 88%, zmniejszenie niepotrzebnych wizyt w szpitalu o 35% dzięki wiarygodnej ocenie objawów oraz umożliwienie dostępu do informacji zdrowotnych dla lepszego podejmowania decyzji.",
      },
      dagster_etl: {
        title: "Projekt Dagster ETL",
        description:
          "Pipeline ETL zbudowany przy użyciu Dagster, Docker i PostgreSQL, prezentujący nowoczesne praktyki data engineering, w tym orkiestrację opartą na zasobach, walidację jakości danych oraz automatyczne harmonogramowanie.",
        duration: "3 miesiące",
        impact:
          "Wdrożenie produkcyjnego pipeline’u ETL z orkiestracją Dagster, konteneryzacją w Docker dla spójnych wdrożeń oraz integracją z PostgreSQL dla niezawodnego przechowywania danych. Obejmuje automatyczną walidację danych, śledzenie zależności (data lineage) oraz harmonogramowane wykonywanie zadań dla powtarzalnych procesów danych.",
      },
      cybersecurity_threat: {
        title: "Globalna platforma analizy zagrożeń cyberbezpieczeństwa",
        description:
          "Produkcyjna platforma inżynierii danych do gromadzenia, walidacji, przetwarzania, modelowania, przeszukiwania i wizualizacji globalnych danych o podatnościach, exploitach i alertach bezpieczeństwa.",
        duration: "Platforma Data Engineering i AI",
        impact:
          "Łączy strumieniowe i wsadowe dane o zagrożeniach za pomocą Kafka, Spark, dbt i PostgreSQL oraz udostępnia analitykę Metabase, RAG oparty na Qdrant z Grok lub Ollama, śledzenie MLflow i obserwowalność Prometheus/Grafana.",
      },
      fraud_platform: {
        title:
          "Platforma wykrywania oszustw (Kafka, Spark, Delta Lake, MLflow)",
        description:
          "Platforma wykrywania oszustw w czasie rzeczywistym łącząca Kafka, Spark Structured Streaming, Delta Lake, model Random Forest i hybrydową ocenę ryzyka opartą na regułach.",
        duration: "Projekt Data Engineering",
        impact:
          "Zapewnia wykrywanie z opóźnieniem poniżej sekundy, łączy reguły z wynikiem ML, przechowuje historię alertów w Delta Lake i oferuje audytowalne, odporne na błędy przetwarzanie z monitoringiem na żywo.",
      },
      berlin_estate: {
        title: "Pipeline ETL dla nieruchomości w Berlinie",
        description:
          "Produkcyjny, sterowany zdarzeniami pipeline ETL pobierający dane nieruchomości z Kafka, orkiestrujący proces w Airflow, sprawdzający jakość w Soda Core i ładujący dane do PostgreSQL.",
        duration: "Projekt Data Engineering",
        impact:
          "Obsługuje tryb batch i streaming, automatyczne kontrole jakości, wielokrotnego użytku transformacje, zapis do PostgreSQL, czyste pliki CSV i raporty jakości.",
      },
      manufacturing_analytics: {
        title: "Platforma analityki produkcyjnej",
        description:
          "Platforma oparta na Spark do analizy telemetrii fabrycznej, wykrywania anomalii w czasie rzeczywistym, wersjonowania Delta Lake, klasteryzacji predykcyjnego utrzymania i analiz wspieranych przez AI.",
        duration: "Projekt Analytics Engineering",
        impact:
          "Przetwarza dane czujników IoT w modułowym pipeline, wykrywa anomalie w streamingu, ocenia ryzyko maszyn z MLlib i generuje wyniki wykonawcze oraz jakościowe.",
      },
      project_management: {
        title: "ProjectFlow – Platforma do zarządzania projektami",
        description:
          "Pełnostackowa platforma do zarządzania projektami z Spring AI, analityką Kafka i Spring Batch, powiadomieniami oraz czatem WebSocket, OAuth2, współpracą zespołową i śledzeniem zadań.",
        duration: "Projekt inżynierii Full-Stack",
        impact:
          "Łączy współpracę w czasie rzeczywistym, procesy wspierane przez AI, przetwarzanie zdarzeń aktywności, codzienną analitykę, bezpieczny dostęp oparty na rolach oraz scentralizowane zarządzanie projektami, zadaniami, zespołami i kalendarzem.",
      },
      bakehouse_dashboard: {
        title: "Dashboard analityczny Bakehouse",
        description:
          "Rozwiązanie analityczne Databricks z Delta Live Tables i architekturą medalionową do przetwarzania sprzedaży i opinii oraz zasilania interaktywnego dashboardu AI/BI.",
        duration: "Projekt dashboardu analitycznego",
        impact:
          "Automatyzuje warstwy Bronze, Silver i Gold, egzekwuje reguły jakości, klasyfikuje sentyment klientów oraz pokazuje wyniki produktów i miast.",
      },
      fraud_detection: {
        title: "System wykrywania oszustw (Kafka)",
        description:
          "System wykrywania oszustw w czasie rzeczywistym oparty na Apache Kafka, wykorzystujący komunikację w dwóch formatach (Avro + JSON), przetwarzanie strumieniowe ze stanem oraz zaawansowany interfejs monitorowania w terminalu.",
        duration: "3 miesiące",
        impact:
          "Osiągnięto wykrywanie oszustw z opóźnieniem poniżej jednej sekundy dzięki 5-poziomowemu silnikowi reguł, zmniejszono liczbę fałszywych alarmów poprzez dynamiczne profilowanie użytkowników oraz zapewniono pełną zgodność z audit trail dzięki automatycznemu logowaniu JSONL z codzienną rotacją.",
      },
      view: "Zobacz projekt",
    },
    contact: {
      info: "Informacje kontaktowe",
      location: "Berlin, Niemcy",
      video: "Wideo o mnie",
      phone: "+49 163 9769764",
      pitch:
        "Budujesz platformę danych, modernizujesz pipeline’y lub szukasz Data Engineera? Prześlij kontekst, ograniczenia i oczekiwany rezultat. Odpowiem z jasnym kolejnym krokiem.",
      response_label: "CZAS ODPOWIEDZI",
      response_time: "Zwykle w ciągu 24–48 godzin",
      response_location:
        "Berlin · CET/CEST · Otwarty na możliwości w obszarze Data Engineering",
    },
    form: {
      name: "Twoje imię",
      email: "Twój e-mail",
      subject: "Temat",
      message: "Twoja wiadomość",
      submit: "Wyślij wiadomość",
    },
    footer: {
      copyright: "© 2026 Mahmoud Najmeh. Wszelkie prawa zastrzeżone.",
    },
    thank_you: {
      title: "Dziękujemy",
      heading: "Dziękujemy!",
      message: "Twoja wiadomość została pomyślnie wysłana. Odezwę się wkrótce.",
      back: "Powrót do strony głównej",
    },
    validation: {
      validEmail: "Prawidłowy adres e-mail",
      invalidEmail: "Proszę podać prawidłowy adres e-mail",
      disposableEmail: "Proszę użyć stałego adresu e-mail",
      domainNotExist: "Domena e-mail nie istnieje",
      emailTooLong: "Adres e-mail jest zbyt długi",
      useMajorProvider:
        "Proszę użyć głównego dostawcy poczty e-mail, takiego jak Gmail, Outlook lub Yahoo",
    },
    // weather: {
    //     loading: "Ładowanie pogody...",
    //     unavailable: "Pogoda niedostępna",
    //     unknown: "Nieznane",
    //     unknown_location: "Nieznana lokalizacja",
    //     demo: "Demo na żywo",
    //     fallback: "Pokazuję pogodę w Berlinie"
    // }
  },
  fr: {
    title: "Mahmoud Najmeh | Ingénieur Data & Analyste de Données",
    ops: {
      brand: "INGÉNIEUR DATA & ANALYSTE DE DONNÉES",
      status: "Disponible pour de nouvelles opportunités",
      nav: {
        profile: "Profil",
        lab: "Data Lab",
        projects: "Projets",
        connect: "Contact",
      },
      hero: {
        kicker: "INGÉNIEUR DATA & ANALYSTE DE DONNÉES",
        portfolio: "PORTFOLIO / 2026",
        statement: "Je conçois l’infrastructure qui soutient les décisions.",
        capabilities: "Batch. Streaming. Analytique. Production.",
      },
      lab: {
        eyebrow: "VUE D’INGÉNIERIE EN DIRECT",
        title: "Laboratoire d’intelligence des données",
        intro:
          "Un aperçu visuel de ma façon de penser les systèmes de données : débit, fiabilité, latence, qualité et circulation de l’information de la source à la décision.",
        live: "EN DIRECT",
        throughput: {
          label: "DÉBIT DU PIPELINE",
          title: "Événements en streaming",
          current: "DÉBIT ACTUEL",
          events: "événements / min",
          peak: "PIC",
          backpressure: "CONTRE-PRESSION",
          healthy: "stable",
        },
        quality: {
          label: "CONTRÔLES QUALITÉ",
          title: "Couverture de validation",
          pass_rate: "TAUX DE RÉUSSITE",
          schema: "Contrôles de schéma",
          nulls: "Contraintes de nullité",
          freshness: "SLA de fraîcheur",
        },
        latency: {
          label: "LATENCE DE TRAITEMENT",
          title: "P95 par couche",
          ingest: "Ingestion",
          transform: "Transformation",
          quality: "Qualité",
          serve: "Service",
          sla: "Toutes les étapes respectent le SLA",
        },
        lineage: {
          label: "LIGNAGE DES DONNÉES",
          title: "De la source à la décision",
          nodes: "6 NŒUDS ACTIFS",
          source: "SOURCE",
          apis: "API",
          json_cdc: "JSON · CDC",
          stream: "FLUX",
          kafka: "Kafka",
          events: "Événements",
          compute: "CALCUL",
          spark: "Spark",
          transform: "Transformation",
          storage: "STOCKAGE",
          delta: "Delta",
          medallion: "Médaillon",
          quality: "QUALITÉ",
          soda: "Soda",
          validate: "Validation",
          consume: "CONSOMMATION",
          bi_ml: "BI / ML",
          decisions: "Décisions",
        },
      },
    },
    name: {
      first: "Mahmoud",
      last: "Najmeh",
    },
    languages: {
      en: "Anglais",
      de: "Allemand",
      pl: "Polonais",
      fr: "Français",
      tr: "Turc",
      ar: "Arabe",
      ru: "Russe",
      he: "Hébreu",
    },
    nav: {
      about: "À propos",
      projects: "Projets",
      services: "Services",
      contact: "Contact",
    },
    weather: {
      loading: "Chargement de la météo...",
      unknown: "Inconnu",
      unknown_location: "Lieu inconnu",
      unavailable: "Météo indisponible",
    },
    cookie: {
      title: "Nous utilisons des cookies",
      message:
        'Ce site utilise des cookies afin d’améliorer votre expérience de navigation et de proposer du contenu personnalisé. En cliquant sur « Accepter », vous consentez à leur utilisation. Consultez notre <a href="/privacy-policy.html">Politique de confidentialité</a> pour en savoir plus.',
      policy: "Politique de confidentialité",
      accept: "Accepter",
      decline: "Refuser",
    },
    architecture: {
      reference: "ARCHITECTURE DE RÉFÉRENCE",
      illustrative: "ILLUSTRATION — PAS DE TÉLÉMÉTRIE EN DIRECT",
      ingest: {
        label: "01 / INGESTION",
        title: "Kafka",
        description: "Flux d’événements",
      },
      process: {
        label: "02 / TRAITEMENT",
        title: "Spark",
        description: "Calcul distribué",
      },
      store: {
        label: "03 / STOCKAGE",
        title: "Delta Lake",
        description: "Données fiables",
      },
      serve: {
        label: "04 / EXPOSITION",
        title: "Analytique",
        description: "Couche décisionnelle",
      },
    },
    projects_intro:
      "Systèmes sélectionnés avec architecture, détails d’implémentation, résultats et code source. Les projets en sont la preuve — pas des tableaux de bord simulés.",
    explore: "Explorer davantage",
    section: {
      about: "À propos",
      services: "Services & Tarifs",
      projects: "Projets phares",
      contact: "Me contacter",
    },
    about: {
      description:
        "Ingénieur Data et analyste de données avec une expérience pratique dans la création de pipelines ETL/ELT, le traitement batch et temps réel, les architectures lakehouse évolutives et la préparation de données prêtes pour l’analyse avec Python, SQL, Apache Spark, Kafka, Airflow, Delta Lake et les technologies cloud. Formation Data Engineer Python de 1 000 unités suivie chez DCI et cours Basisanwendung Datenanalyse (IHK) validé avec distinction à l’évaluation des compétences. Expérience en qualité des données, gouvernance, analyse statistique, préparation des données, requêtes de bases de données, analyse assistée par IA et développement backend avec Java et Spring Boot.",
      education: "Éducation",
    },

    education: {
      java: {
        title: "Développeur Java",
        details:
          "- Fondamentaux de la programmation, méthodologies Agiles<br>- Java : POO, Streams, Concurrence, Maven, Gradle, Tests<br>- Bases de données : JDBC, SQL avancé<br>- Frameworks : Spring Boot, Hibernate, Spring Security<br>- API REST et Cloud : AWS, GCP",
      },
      it_specialist: {
        title: "Spécialiste IT en développement d'applications",
        details:
          "- POO avec Java SE, C# (.NET), Python, JavaScript, PHP<br>- Développement web et bases de données, systèmes Linux<br>- Gestion de projets IT, processus métier<br>- Mathématiques et MS Office pour les processus IT<br>- Anglais technique, compétences en communication",
      },
      "data-engineering": {
        title: "Ingénieur Data Python",
        details:
          "- 1 000 unités d’enseignement au DCI Digital Career Institute<br>- Flux de données et orchestration : Apache Airflow, planification/retries, monitoring et alertes, Kafka, traitement batch/streaming, Apache Spark<br>- Data Lakes et systèmes de streaming : lakehouses, Delta Lake, Apache Iceberg, évolution de schéma, partitionnement, versionnement, Databricks<br>- Qualité, gouvernance et monitoring des données : contrôles automatisés, règles de validation, gouvernance, data lineage, monitoring, protection et accès<br>- Machine Learning pour Data Engineers : feature engineering, données d’entraînement, pipelines ML, MLflow, déploiement de modèles et suivi du data drift<br>- Compétences professionnelles : développement personnel, créativité, innovation et culture de travail",
      },
      "data-analysis": {
        title: "Fondamentaux de l’analyse de données (IHK)",
        details:
          "- Cours certifiant IHK de 50 heures<br>- Évaluation des compétences réussie avec distinction<br>- Fondamentaux de l’analyse et compréhension des données<br>- Acquisition, préparation et utilisation des données<br>- Introduction à l’analyse statistique des données<br>- Ancrage de l’analyse et de la culture des données dans l’entreprise<br>- Techniques et outils d’analyse de données<br>- Analyse assistée par IA et requêtes de bases de données<br>- Module pratique d’analyse de données",
      },

      toggle: "Afficher les détails",
      toggleHide: "Masquer les détails",
    },

    skills: {
      title: "Compétences techniques",
      languages: "Langages",
      frameworks: "Frameworks",
      tools: "Outils & Plateformes",
      ai: "IA & Machine Learning",
      "data-analytics": "Analyse de données",
      "data-engineering": "Ingénierie des Données",
    },

    tech: {
      java: "Java",
      python: "Python",
      csharp: "C#",
      javascript: "JavaScript",
      sql: "SQL",
      spring: "Spring Boot",
      swiftui: "SwiftUI",
      jetpack: "Jetpack Compose",
      firebase: "Firebase",
      integration: "Tests d'intégration",
      mockito: "Mockito",
      react: "React",
      rest_api: "API REST",
      ai: "IA",
      nlp: "Traitement du langage naturel",
      django: "Django",
      role_auth: "Authentification basée sur les rôles",
      pdf_export: "Export PDF",
      ui_validation: "Validation d'interface utilisateur",
      tensorflow: "TensorFlow",
      computer_vision: "Vision par ordinateur",
      html5: "HTML5",
      css: "CSS",
      postgresql: "PostgreSQL",
      canvas: "Canvas",
      frontend: "Frontend",
      dotnet: ".NET",
      aws: "AWS",
      gcp: "GCP",
      docker: "Docker",
      git: "Git",
      database: "Base de données",
      mysql: "MySQL",
      ml: "Apprentissage automatique",
      cv: "Vision par ordinateur",
      "python-ai": "Bibliothèques IA Python",
      machine_learning: "Apprentissage automatique",
      swift: "Swift",
      mlnet: "ML.NET",
      wpf: "WPF",
      hibernate: "Hibernate",
      websocket: "WebSocket",
      spark: "Apache Spark",
      airflow: "Apache Airflow",
      kafka: "Apache Kafka",
      mlflow: "MLflow",
      dbt: "dbt",
      "great-expectations": "Great Expectations",
      "delta-lake": "Delta Lake",

      avro: "Avro",
      schema_registry: "Registre de schémas",
      docker_compose: "Docker Compose",
      rich_ui: "Interface riche",
      stateful_processing: "Traitement avec état",
      real_time_streaming: "Streaming en temps réel",
      pytest: "Pytest",

      dagster: "Dagster",
      pandas: "Pandas",
      sqlalchemy: "SQLAlchemy",
      etl: "ETL",
      data_pipeline: "Pipeline de données",
    },

    title: {
      ai: "IA & ML",
      "java-backend": "DÉVELOPPEUR JAVA",
      "full-stack": "DÉVELOPPEUR FULL-STACK",
      "data-analytics": "ANALYSE DE DONNÉES",
      "data-engineering": "INGÉNIERIE DES DONNÉES",
    },

    services: {
      subtitle:
        "Services de développement professionnels adaptés aux besoins de votre entreprise",
      note: "<strong>Remarque :</strong> Tous les prix sont des estimations. Le prix final dépend de la portée et des exigences du projet. Contactez-moi pour un devis personnalisé adapté à vos besoins spécifiques.",
      cta: "Commencer",

      backend: {
        title: "Développement Backend",
        price: "€2 500+",
        features: [
          "Développement d'API REST Spring Boot",
          "Conception et optimisation de bases de données",
          "Mise en œuvre d'authentification et de sécurité",
          "Architecture de microservices",
          "Documentation et tests d'API",
          "Déploiement sur des plateformes cloud",
        ],
      },

      fullstack: {
        title: "Développement Full-Stack",
        price: "€4 000+",
        features: [
          "Développement complet d'applications web",
          "Backend Spring Boot + frontend React",
          "Design UI/UX responsive",
          "Intégration de base de données",
          "Système d'authentification des utilisateurs",
          "Tableau de bord administrateur",
        ],
      },

      api: {
        title: "Développement d'API",
        price: "€1 800+",
        features: [
          "Développement d'API REST personnalisées",
          "Intégration de base de données (PostgreSQL/MySQL)",
          "Authentification JWT",
          "Documentation d'API avec Swagger/OpenAPI",
          "Optimisation des performances",
          "Prêt pour le déploiement",
        ],
      },

      website: {
        title: "Forfait site web professionnel",
        price: "€1 500-€3 000",
        features: [
          "Site portfolio professionnel",
          "Formulaire de contact avec notifications par email",
          "Design responsive mobile",
          "Optimisation SEO de base",
          "Système de gestion de contenu",
          "Intégration des réseaux sociaux",
        ],
      },

      ai: {
        title: "Intégration d'IA",
        price: "€3 500+",
        features: [
          "API de traitement et de résumé de texte",
          "Analyse d'images avec TensorFlow",
          "Intégration de chatbots",
          "Déploiement de modèles d'apprentissage automatique",
          "Tableaux de bord de visualisation de données",
          "Solutions IA personnalisées",
        ],
      },
      "data-engineering": {
        title: "Ingénierie des Données",
        price: "€4 500+",
        features: [
          "Création de pipelines ETL/ELT en Python",
          "Orchestration des workflows (Apache Spark & Airflow)",
          "Plateformes de données cloud (AWS Glue, BigQuery)",
          "MLflow – suivi des expériences et gestion des modèles",
          "Qualité des données avec Great Expectations",
          "Architecture Lakehouse (Delta Lake, Iceberg)",
        ],
      },

      maintenance: {
        title: "Maintenance et support",
        price: "€500/mois",
        features: [
          "Mises à jour logicielles régulières",
          "Corrections de bugs et dépannage",
          "Surveillance des performances",
          "Correctifs de sécurité",
          "Maintenance de la base de données",
          "Support d'urgence 24/7",
        ],
      },
    },
    project: {
      impact: "Impact:",
      missing: {
        title: "Système d'alerte pour personnes disparues FullStack",
        description:
          "Outil policier développé avec Spring Boot, SwiftUI et Jetpack Compose, incluant des notifications push Firebase, un suivi géolocalisé et un panneau d'administration.",
        duration: "6 mois",
        impact:
          "Amélioration de la sécurité publique grâce à des alertes rapides pour personnes disparues, réduction de 40 % du temps de réponse de la police et engagement communautaire accru dans les initiatives de sécurité.",
      },
      banking: {
        title: "Système bancaire FullStack",
        description:
          "Application bancaire full-stack avec suivi email/IP, prise en charge de plusieurs devises, traitement des transactions et tests complets avec Mockito.",
        duration: "6 mois",
        impact:
          "Opérations financières rationalisées avec des transactions multi-devises sécurisées, réduction de 60 % des activités frauduleuses grâce au suivi avancé des IP et amélioration de la satisfaction client grâce au traitement des transactions en temps réel.",
      },
      ai_text: {
        title: "Résumeur de texte IA FullStack",
        description:
          "Application de résumé de texte multilingue, alimentée par une API REST Spring Boot avec des capacités avancées de traitement du langage naturel.",
        duration: "2 mois",
        impact:
          "Augmentation de 70 % de l'efficacité de consommation de contenu, prise en charge de plus de 15 langues pour une accessibilité mondiale et réduction du temps de lecture des contenus de recherche et éducatifs grâce à la synthèse automatisée.",
      },
      student: {
        title: "Portail étudiant FullStack",
        description:
          "Plateforme éducative complète avec contrôle d'accès basé sur les rôles, système de notation, export PDF et tests en ligne.",
        duration: "4 mois",
        impact:
          "Amélioration des résultats éducatifs pour plus de 500 étudiants, réduction de 45 % de la charge administrative grâce à la notation et au reporting automatisés et amélioration de la communication parents-enseignants avec un suivi des progrès en temps réel.",
      },
      face_analysis: {
        title: "Analyse faciale IA",
        description:
          "Système de classification d'images construit avec Django et TensorFlow, avec traitement automatisé et interface graphique personnalisée.",
        duration: "4 mois",
        impact:
          "Atteint 95 % de précision en reconnaissance faciale, permis des systèmes de sécurité et d'authentification automatisés et fourni des insights précieux pour l'analyse psychologique et comportementale via la reconnaissance des expressions faciales.",
      },
      medical_diagnosis: {
        title: "Système de diagnostic médical IA",
        description:
          "Application desktop basée sur le machine learning, développée avec .NET et ML.NET, permettant de prédire des maladies potentielles à partir des symptômes fournis par l'utilisateur. Inclut la saisie en langage naturel, des prédictions avec score de confiance et une interface conviviale basée sur WPF.",
        duration: "2 mois",
        impact:
          "Aide au diagnostic préliminaire pour plus de 1 000 utilisateurs avec 88 % de précision, réduction de 35 % des visites hospitalières inutiles grâce à une évaluation fiable des symptômes et meilleure autonomie des utilisateurs grâce à un accès simplifié aux informations de santé.",
      },
      dagster_etl: {
        title: "Projet ETL avec Dagster",
        description:
          "Pipeline ETL construit avec Dagster, Docker et PostgreSQL, mettant en œuvre des pratiques modernes de data engineering, incluant l’orchestration basée sur les assets, la validation de la qualité des données et la planification automatisée.",
        duration: "3 mois",
        impact:
          "Déploiement d’un pipeline ETL prêt pour la production avec orchestration Dagster, conteneurisation via Docker pour des environnements cohérents et intégration PostgreSQL pour un stockage fiable. Inclut la validation automatique des données, le suivi des dépendances (data lineage) et l’exécution planifiée pour des flux de données reproductibles.",
      },
      cybersecurity_threat: {
        title: "Plateforme mondiale de renseignement sur les cybermenaces",
        description:
          "Plateforme d’ingénierie des données de niveau production qui collecte, valide, traite, modélise, recherche et visualise les vulnérabilités, exploits et avis de sécurité mondiaux.",
        duration: "Plateforme Data Engineering et IA",
        impact:
          "Unifie les données de menaces en streaming et par lots avec Kafka, Spark, dbt et PostgreSQL, puis fournit des analyses Metabase, un RAG Qdrant avec Grok ou Ollama, le suivi MLflow et l’observabilité Prometheus/Grafana.",
      },
      fraud_platform: {
        title:
          "Plateforme de détection de fraude (Kafka, Spark, Delta Lake, MLflow)",
        description:
          "Plateforme temps réel combinant Kafka, Spark Structured Streaming, Delta Lake, un modèle Random Forest et une notation hybride fondée sur des règles.",
        duration: "Projet Data Engineering",
        impact:
          "Fournit une détection en moins d’une seconde, combine règles déterministes et probabilité ML, conserve l’historique des alertes dans Delta Lake et assure un traitement auditable et tolérant aux pannes.",
      },
      berlin_estate: {
        title: "Pipeline ETL immobilier de Berlin",
        description:
          "Pipeline ETL événementiel de niveau production consommant les données immobilières depuis Kafka, orchestré avec Airflow, contrôlé par Soda Core et chargé dans PostgreSQL.",
        duration: "Projet Data Engineering",
        impact:
          "Prend en charge les flux batch et streaming, les contrôles qualité automatisés, les transformations réutilisables, le chargement PostgreSQL, les exports CSV propres et les rapports qualité.",
      },
      manufacturing_analytics: {
        title: "Plateforme d’analytique industrielle",
        description:
          "Plateforme Spark pour la télémétrie d’usine, la détection d’anomalies en temps réel, le versionnage Delta Lake, le clustering de maintenance prédictive et l’analyse assistée par IA.",
        duration: "Projet Analytics Engineering",
        impact:
          "Traite les données de capteurs IoT dans un pipeline modulaire, détecte les anomalies en streaming, évalue le risque machine avec MLlib et produit des sorties exécutives et qualité.",
      },
      project_management: {
        title: "ProjectFlow – Plateforme de gestion de projet",
        description:
          "Plateforme full-stack de gestion de projet avec Spring AI, analyses Kafka et Spring Batch, notifications et chat WebSocket, OAuth2, collaboration d’équipe et suivi des tâches.",
        duration: "Projet d’ingénierie Full-Stack",
        impact:
          "Réunit la collaboration en temps réel, des workflows assistés par l’IA, le traitement événementiel des activités, des analyses quotidiennes, un accès sécurisé par rôles et une gestion centralisée des projets, tâches, équipes et calendriers.",
      },
      bakehouse_dashboard: {
        title: "Tableau de bord analytique Bakehouse",
        description:
          "Solution Databricks utilisant Delta Live Tables et une architecture médaillon pour traiter les ventes et avis et alimenter un tableau de bord AI/BI interactif.",
        duration: "Projet de tableau de bord analytique",
        impact:
          "Automatise les couches Bronze, Silver et Gold, applique les règles de qualité, classe le sentiment client et expose les performances des produits et des villes.",
      },
      fraud_detection: {
        title: "Système de détection de fraude (Kafka)",
        description:
          "Système de détection de fraude en temps réel basé sur Apache Kafka, utilisant des messages en double format (Avro + JSON), un traitement de flux avec état et une interface de monitoring avancée en terminal.",
        duration: "3 mois",
        impact:
          "Détection de fraude avec une latence inférieure à une seconde grâce à un moteur de règles à 5 niveaux, réduction des faux positifs via le profilage dynamique des utilisateurs et conformité complète aux exigences d’audit grâce à un logging JSONL automatisé avec rotation quotidienne.",
      },
      view: "Voir le projet",
    },
    contact: {
      info: "Informations de contact",
      location: "Berlin, Allemagne",
      video: "Vidéo à propos de moi",
      phone: "+49 163 9769764",
      pitch:
        "Vous construisez une plateforme de données, modernisez des pipelines ou recrutez un Data Engineer ? Envoyez-moi le contexte, les contraintes et le résultat attendu. Je vous répondrai avec une prochaine étape claire.",
      response_label: "DÉLAI DE RÉPONSE",
      response_time: "Généralement sous 24 à 48 heures",
      response_location:
        "Berlin · CET/CEST · Ouvert aux opportunités en ingénierie des données",
    },
    form: {
      name: "Votre nom",
      email: "Votre email",
      subject: "Sujet",
      message: "Votre message",
      submit: "Envoyer le message",
    },
    footer: {
      copyright: "© 2026 Mahmoud Najmeh. Tous droits réservés.",
    },
    thank_you: {
      title: "Merci",
      heading: "Merci !",
      message:
        "Votre message a été envoyé avec succès. Je vous répondrai bientôt.",
      back: "Retour à l'accueil",
    },
    validation: {
      validEmail: "Adresse e-mail valide",
      invalidEmail: "Veuillez saisir une adresse e-mail valide",
      disposableEmail: "Veuillez utiliser une adresse e-mail permanente",
      domainNotExist: "Le domaine de messagerie n'existe pas",
      emailTooLong: "L'adresse e-mail est trop longue",
      useMajorProvider:
        "Veuillez utiliser un fournisseur de messagerie majeur comme Gmail, Outlook ou Yahoo",
    },
    // weather: {
    //     loading: "Chargement de la météo...",
    //     unavailable: "Météo indisponible",
    //     unknown: "Inconnu",
    //     unknown_location: "Lieu inconnu",
    //     demo: "Démo en direct",
    //     fallback: "Affichage de la météo de Berlin"
    // }
  },
  tr: {
    title: "Mahmoud Najmeh | Veri Mühendisi & Veri Analisti",
    ops: {
      brand: "VERİ MÜHENDİSİ & VERİ ANALİSTİ",
      status: "Yeni fırsatlara açığım",
      nav: {
        profile: "Profil",
        lab: "Veri Laboratuvarı",
        projects: "Projeler",
        connect: "İletişim",
      },
      hero: {
        kicker: "VERİ MÜHENDİSİ & VERİ ANALİSTİ",
        portfolio: "PORTFÖY / 2026",
        statement: "Kararların arkasındaki altyapıyı tasarlıyorum.",
        capabilities: "Toplu işlem. Akış. Analitik. Üretim.",
      },
      lab: {
        eyebrow: "CANLI MÜHENDİSLİK GÖRÜNÜMÜ",
        title: "Veri Zekâsı Laboratuvarı",
        intro:
          "Veri sistemlerine yaklaşımımın görsel özeti: iş hacmi, güvenilirlik, gecikme, veri kalitesi ve bilginin kaynaktan karara hareketi.",
        live: "CANLI",
        throughput: {
          label: "VERİ HATTI İŞ HACMİ",
          title: "Akış olayları",
          current: "GÜNCEL HIZ",
          events: "olay / dk",
          peak: "ZİRVE",
          backpressure: "GERİ BASINÇ",
          healthy: "sağlıklı",
        },
        quality: {
          label: "KALİTE KAPILARI",
          title: "Doğrulama kapsamı",
          pass_rate: "BAŞARI ORANI",
          schema: "Şema kontrolleri",
          nulls: "Null kısıtları",
          freshness: "Güncellik SLA’sı",
        },
        latency: {
          label: "İŞLEME GECİKMESİ",
          title: "Katmana göre P95",
          ingest: "Alım",
          transform: "Dönüşüm",
          quality: "Kalite",
          serve: "Sunum",
          sla: "Tüm aşamalar SLA içinde",
        },
        lineage: {
          label: "VERİ SOYU",
          title: "Kaynaktan karara",
          nodes: "6 AKTİF DÜĞÜM",
          source: "KAYNAK",
          apis: "API’ler",
          json_cdc: "JSON · CDC",
          stream: "AKIŞ",
          kafka: "Kafka",
          events: "Olaylar",
          compute: "HESAPLAMA",
          spark: "Spark",
          transform: "Dönüşüm",
          storage: "DEPOLAMA",
          delta: "Delta",
          medallion: "Medallion",
          quality: "KALİTE",
          soda: "Soda",
          validate: "Doğrulama",
          consume: "TÜKETİM",
          bi_ml: "BI / ML",
          decisions: "Kararlar",
        },
      },
    },
    name: {
      first: "Mahmoud",
      last: "Najmeh",
    },
    languages: {
      en: "İngilizce",
      de: "Almanca",
      pl: "Lehçe",
      fr: "Fransızca",
      tr: "Türkçe",
      ar: "Arapça",
      ru: "Rusça",
      he: "İbranice",
    },
    nav: {
      about: "Hakkımda",
      projects: "Projeler",
      services: "Hizmetler",
      contact: "İletişim",
    },
    weather: {
      loading: "Hava durumu yükleniyor...",
      unknown: "Bilinmiyor",
      unknown_location: "Bilinmeyen konum",
      unavailable: "Hava durumu kullanılamıyor",
    },
    cookie: {
      title: "Çerez Kullanıyoruz",
      message:
        'Bu web sitesi gezinme deneyiminizi geliştirmek ve kişiselleştirilmiş içerik sunmak için çerezler kullanır. “Kabul Et” seçeneğine tıklayarak çerez kullanımına izin vermiş olursunuz. Ayrıntılar için <a href="/privacy-policy.html">Gizlilik Politikamızı</a> inceleyebilirsiniz.',
      policy: "Gizlilik Politikası",
      accept: "Kabul Et",
      decline: "Reddet",
    },
    architecture: {
      reference: "REFERANS MİMARİSİ",
      illustrative: "GÖSTERİM AMAÇLIDIR — CANLI TELEMETRİ DEĞİLDİR",
      ingest: {
        label: "01 / VERİ ALIMI",
        title: "Kafka",
        description: "Olay akışları",
      },
      process: {
        label: "02 / İŞLEME",
        title: "Spark",
        description: "Dağıtık hesaplama",
      },
      store: {
        label: "03 / DEPOLAMA",
        title: "Delta Lake",
        description: "Güvenilir veri",
      },
      serve: {
        label: "04 / SUNUM",
        title: "Analitik",
        description: "Karar katmanı",
      },
    },
    projects_intro:
      "Mimari, uygulama ayrıntıları, sonuçlar ve kaynak koduyla seçilmiş sistemler. Kanıt projelerdir — simüle edilmiş panolar değil.",
    explore: "Daha fazlasını keşfet",
    section: {
      about: "Hakkımda",
      services: "Hizmetler ve Fiyatlar",
      projects: "Öne Çıkan Projeler",
      contact: "İletişime Geç",
    },
    about: {
      description:
        "Python, SQL, Apache Spark, Kafka, Airflow, Delta Lake ve bulut teknolojileriyle ETL/ELT hatları, toplu ve gerçek zamanlı veri işleme sistemleri, ölçeklenebilir lakehouse mimarileri ve analize hazır veri kümeleri geliştirme konusunda uygulamalı deneyime sahip Veri Mühendisi ve Veri Analisti. DCI’de 1.000 eğitim birimlik Data Engineer Python programını ve yetkinlik değerlendirmesinde üstün başarıyla Basisanwendung Datenanalyse (IHK) kursunu tamamladı. Veri kalitesi, yönetişim, istatistiksel analiz, veri hazırlama, veritabanı sorgulama, yapay zekâ destekli analiz ve Java/Spring Boot backend geliştirme deneyimine sahiptir.",
      education: "Eğitim",
    },

    education: {
      java: {
        title: "Java Geliştirici",
        details:
          "- Programlama temelleri, Çevik metodolojiler<br>- Java: OOP, Akışlar, Eşzamanlılık, Maven, Gradle, Test<br>- Veritabanları: JDBC, Gelişmiş SQL<br>- Çerçeveler: Spring Boot, Hibernate, Spring Security<br>- REST API'leri ve Bulut: AWS, GCP",
      },
      it_specialist: {
        title: "Uygulama Geliştirme için BT Uzmanı",
        details:
          "- Java SE, C# (.NET), Python, JavaScript, PHP ile OOP<br>- Web ve veritabanı geliştirme, Linux sistemleri<br>- BT proje yönetimi, iş süreçleri<br>- BT süreçleri için Matematik ve MS Office<br>- Teknik İngilizce, iletişim becerileri",
      },
      "data-engineering": {
        title: "Python Veri Mühendisi",
        details:
          "- DCI Digital Career Institute’ta 1.000 eğitim birimi<br>- Veri akışları ve orkestrasyon: Apache Airflow, zamanlama/yeniden deneme, izleme ve uyarılar, Kafka, toplu/akış işleme, Apache Spark<br>- Data Lake ve streaming sistemleri: lakehouse, Delta Lake, Apache Iceberg, şema evrimi, bölümleme, sürümleme, Databricks<br>- Veri kalitesi, yönetişim ve izleme: otomatik kalite kontrolleri, doğrulama kuralları, data governance, data lineage, izleme, gizlilik ve erişim kavramları<br>- Data Engineerlar için Machine Learning: feature engineering, eğitim verisi, ML pipeline’ları, MLflow, model dağıtımı ve data drift izleme<br>- Temel mesleki beceriler: kişisel gelişim, yaratıcılık, inovasyon ve çalışma kültürü",
      },
      "data-analysis": {
        title: "Veri Analizi Temelleri (IHK)",
        details:
          "- 50 saatlik IHK sertifika kursu<br>- Yetkinlik değerlendirmesi üstün başarıyla tamamlandı<br>- Veri analizinin temelleri ve veriyi anlama<br>- Veri edinme, hazırlama ve kullanma<br>- İstatistiksel veri analizine giriş<br>- Kurumlarda veri analizi ve veri kültürünün yerleştirilmesi<br>- Veri analizi teknikleri ve araçları<br>- Yapay zekâ destekli analiz ve veritabanı sorgulama<br>- Uygulamalı veri analizi modülü",
      },

      toggle: "Detayları Göster",
      toggleHide: "Detayları Gizle",
    },

    skills: {
      title: "Teknik Beceriler",
      languages: "Programlama Dilleri",
      frameworks: "Çerçeveler",
      tools: "Araçlar ve Platformlar",
      ai: "Yapay Zekâ & Makine Öğrenmesi",
      "data-analytics": "Veri Analitiği",
      "data-engineering": "Veri Mühendisliği",
    },

    tech: {
      java: "Java",
      python: "Python",
      csharp: "C#",
      javascript: "JavaScript",
      sql: "SQL",
      spring: "Spring Boot",
      swiftui: "SwiftUI",
      jetpack: "Jetpack Compose",
      firebase: "Firebase",
      integration: "Entegrasyon Testleri",
      mockito: "Mockito",
      react: "React",
      rest_api: "REST API",
      ai: "Yapay Zeka",
      nlp: "Doğal Dil İşleme",
      django: "Django",
      role_auth: "Rol Tabanlı Yetkilendirme",
      pdf_export: "PDF Dışa Aktarma",
      ui_validation: "Kullanıcı Arayüzü Doğrulama",
      tensorflow: "TensorFlow",
      computer_vision: "Bilgisayarlı Görü",
      html5: "HTML5",
      css: "CSS",
      postgresql: "PostgreSQL",
      mysql: "MySQL",
      canvas: "Canvas",
      frontend: "Ön Uç",
      dotnet: ".NET",
      aws: "AWS",
      gcp: "GCP",
      docker: "Docker",
      git: "Git",
      database: "Veritabanı",
      ml: "Makine Öğrenimi",
      cv: "Bilgisayarlı Görü",
      "python-ai": "Python AI Kütüphaneleri",
      machine_learning: "Makine Öğrenimi",
      swift: "Swift",
      mlnet: "ML.NET",
      wpf: "WPF",
      hibernate: "Hibernate",
      websocket: "WebSocket",
      spark: "Apache Spark",
      airflow: "Apache Airflow",
      kafka: "Apache Kafka",
      mlflow: "MLflow",
      dbt: "dbt",
      "great-expectations": "Great Expectations",
      "delta-lake": "Delta Lake",

      avro: "Avro",
      schema_registry: "Şema Kayıt Defteri",
      docker_compose: "Docker Compose",
      rich_ui: "Zengin Arayüz",
      stateful_processing: "Durum bilgili işleme",
      real_time_streaming: "Gerçek zamanlı akış",
      pytest: "Pytest",

      dagster: "Dagster",
      pandas: "Pandas",
      sqlalchemy: "SQLAlchemy",
      etl: "ETL",
      data_pipeline: "Veri Pipeline",
    },
    title: {
      ai: "YAPAY ZEKA & ML",
      "java-backend": "JAVA GELİŞTİRİCİ",
      "full-stack": "FULL-STACK GELİŞTİRİCİ",
      "data-analytics": "VERİ ANALİTİĞİ",
      "data-engineering": "VERİ MÜHENDİSLİĞİ",
    },

    services: {
      subtitle:
        "İş ihtiyaçlarınıza göre uyarlanmış profesyonel geliştirme hizmetleri",
      note: "<strong>Not:</strong> Tüm fiyatlar tahmini. Nihai fiyat, proje kapsamına ve gereksinimlere bağlıdır. Spesifik ihtiyaçlarınıza uygun kişiselleştirilmiş bir teklif için benimle iletişime geçin.",
      cta: "Başla",

      backend: {
        title: "Backend Geliştirme",
        price: "€2.500+",
        features: [
          "Spring Boot REST API geliştirme",
          "Veritabanı tasarımı ve optimizasyonu",
          "Kimlik doğrulama ve güvenlik uygulaması",
          "Mikro servis mimarisi",
          "API dokümantasyonu ve testleri",
          "Bulut platformlarına dağıtım",
        ],
      },

      fullstack: {
        title: "Full Stack Geliştirme",
        price: "€4.000+",
        features: [
          "Tam web uygulaması geliştirme",
          "Spring Boot backend + React frontend",
          "Duyarlı UI/UX tasarımı",
          "Veritabanı entegrasyonu",
          "Kullanıcı kimlik doğrulama sistemi",
          "Yönetici paneli",
        ],
      },

      api: {
        title: "API Geliştirme",
        price: "€1.800+",
        features: [
          "Özel REST API geliştirme",
          "Veritabanı entegrasyonu (PostgreSQL/MySQL)",
          "JWT kimlik doğrulama",
          "Swagger/OpenAPI ile API dokümantasyonu",
          "Performans optimizasyonu",
          "Dağıtım için hazır",
        ],
      },

      website: {
        title: "İş Web Sitesi Paketi",
        price: "€1.500-€3.000",
        features: [
          "Profesyonel portföy web sitesi",
          "E-posta bildirimleriyle iletişim formu",
          "Mobil duyarlı tasarım",
          "Temel SEO optimizasyonu",
          "İçerik yönetim sistemi",
          "Sosyal medya entegrasyonu",
        ],
      },

      ai: {
        title: "AI Entegrasyonu",
        price: "€3.500+",
        features: [
          "Metin işleme ve özetleme API'leri",
          "TensorFlow ile görüntü analizi",
          "Sohbet botu entegrasyonu",
          "Makine öğrenimi model dağıtımı",
          "Veri görselleştirme panoları",
          "Özel AI çözümleri",
        ],
      },
      "data-engineering": {
        title: "Veri Mühendisliği",
        price: "€4.500+",
        features: [
          "Python ile ETL/ELT veri pipeline'ları geliştirme",
          "Workflow orkestrasyonu (Apache Spark & Airflow)",
          "Bulut veri platformları (AWS Glue, BigQuery)",
          "MLflow ile deney takibi ve model yönetimi",
          "Great Expectations ile veri kalitesi",
          "Lakehouse mimarisi (Delta Lake, Iceberg)",
        ],
      },

      maintenance: {
        title: "Bakım ve Destek",
        price: "€500/ay",
        features: [
          "Düzenli yazılım güncellemeleri",
          "Hata düzeltmeleri ve sorun giderme",
          "Performans izleme",
          "Güvenlik yamaları",
          "Veritabanı bakımı",
          "24/7 acil destek",
        ],
      },
    },
    project: {
      impact: "Etki:",
      missing: {
        title: "Kayıp Kişi Uyarı Sistemi Full Stack",
        description:
          "Spring Boot, SwiftUI ve Jetpack Compose ile geliştirilen polis aracı, Firebase push bildirimleri, coğrafi konum takibi ve yönetici paneli içerir.",
        duration: "6 Ay",
        impact:
          "Hızlı kayıp kişi uyarılarıyla halk güvenliğinin artırılması, polis müdahale süresinin %40 azaltılması ve güvenlik girişimlerinde topluluk katılımının iyileştirilmesi.",
      },
      banking: {
        title: "Bankacılık Sistemi Full Stack",
        description:
          "E-posta/IP takibi, çoklu para birimi desteği, işlem işleme ve Mockito ile kapsamlı testler içeren full-stack bankacılık uygulaması.",
        duration: "6 Ay",
        impact:
          "Güvenli çok para birimli işlemlerle finansal operasyonların iyileştirilmesi, gelişmiş IP takibi sayesinde dolandırıcılık faaliyetlerinin %60 azaltılması ve gerçek zamanlı işlem işleme ile müşteri memnuniyetinin artırılması.",
      },
      ai_text: {
        title: "Yapay Zeka Metin Özetleyici Full Stack",
        description:
          "Spring Boot REST API ile desteklenen, gelişmiş doğal dil işleme yeteneklerine sahip çok dilli metin özetleme uygulaması.",
        duration: "2 Ay",
        impact:
          "İçerik tüketim verimliliğinin %70 artırılması, küresel erişilebilirlik için 15'ten fazla dil desteği ve otomatik özetleme sayesinde araştırma ve eğitim materyallerinin okuma süresinin kısaltılması.",
      },
      student: {
        title: "Öğrenci Portalı Full Stack",
        description:
          "Rol tabanlı erişim kontrolü, notlandırma sistemi, PDF dışa aktarma ve çevrimiçi testler içeren kapsamlı bir eğitim platformu.",
        duration: "4 Ay",
        impact:
          "500'den fazla öğrenci için eğitim sonuçlarının iyileştirilmesi, otomatik notlandırma ve raporlama ile idari iş yükünün %45 azaltılması ve gerçek zamanlı ilerleme takibi ile ebeveyn-öğretmen iletişiminin geliştirilmesi.",
      },
      face_analysis: {
        title: "Yapay Zeka Yüz Analizi",
        description:
          "Django ve TensorFlow ile geliştirilen, otomatik işleme ve özel GUI arayüzü içeren görüntü sınıflandırma sistemi.",
        duration: "4 Ay",
        impact:
          "Yüz tanıma görevlerinde %95 doğruluk elde edildi, otomatik güvenlik ve kimlik doğrulama sistemleri sağlandı ve yüz ifadesi tanıma ile psikolojik ve davranışsal analizler için değerli içgörüler sunuldu.",
      },
      medical_diagnosis: {
        title: "Yapay Zeka Tıbbi Teşhis Sistemi",
        description:
          "Kullanıcı tarafından girilen semptomlara göre potansiyel hastalıkları tahmin eden, .NET ve ML.NET ile geliştirilmiş makine öğrenimi tabanlı masaüstü uygulaması. Doğal dilde semptom girişi, güven skoru ile hastalık tahmini ve WPF tabanlı kullanıcı dostu arayüz içerir.",
        duration: "2 Ay",
        impact:
          "1000'den fazla kullanıcı için %88 doğrulukla ön teşhis desteği sağlandı, güvenilir semptom değerlendirmesi sayesinde gereksiz hastane ziyaretleri %35 azaltıldı ve bireylerin daha iyi karar vermesi için erişilebilir sağlık bilgileri sunuldu.",
      },
      dagster_etl: {
        title: "Dagster ETL Projesi",
        description:
          "Dagster, Docker ve PostgreSQL kullanılarak oluşturulmuş ETL pipeline’ı; modern veri mühendisliği uygulamalarını, asset tabanlı orkestrasyonu, veri kalite doğrulamasını ve otomatik zamanlamayı içerir.",
        duration: "3 Ay",
        impact:
          "Üretime hazır bir ETL pipeline’ı Dagster orkestrasyonu ile kuruldu, Docker ile tutarlı dağıtım ortamları sağlandı ve PostgreSQL ile güvenilir veri depolama entegre edildi. Otomatik veri doğrulama, veri bağımlılıklarının izlenmesi (data lineage) ve planlanmış görev yürütmeleri ile tekrarlanabilir veri süreçleri sağlandı.",
      },
      cybersecurity_threat: {
        title: "Küresel Siber Güvenlik Tehdit İstihbaratı Platformu",
        description:
          "Küresel güvenlik açıklarını, exploit verilerini ve güvenlik duyurularını toplayan, doğrulayan, işleyen, modelleyen, arayan ve görselleştiren üretim tarzı veri mühendisliği platformu.",
        duration: "Veri Mühendisliği ve Yapay Zekâ Platformu",
        impact:
          "Kafka, Spark, dbt ve PostgreSQL ile akış ve toplu tehdit verilerini birleştirir; Metabase analitiği, Grok veya Ollama destekli Qdrant RAG, MLflow takibi ve Prometheus/Grafana gözlemlenebilirliği sunar.",
      },
      fraud_platform: {
        title:
          "Dolandırıcılık Tespit Platformu (Kafka, Spark, Delta Lake, MLflow)",
        description:
          "Kafka akışı, Spark Structured Streaming, Delta Lake, Random Forest makine öğrenimi ve hibrit kural tabanlı risk puanlamasını birleştiren gerçek zamanlı platform.",
        duration: "Veri Mühendisliği Projesi",
        impact:
          "Saniyenin altında tespit sağlar, kuralları ML olasılık puanıyla birleştirir, uyarı geçmişini Delta Lake’te saklar ve canlı izlemeli, denetlenebilir, hataya dayanıklı işleme sunar.",
      },
      berlin_estate: {
        title: "Berlin Emlak ETL Pipeline",
        description:
          "Kafka’dan Berlin emlak verilerini tüketen, Airflow ile orkestre edilen, Soda Core ile kalite kontrolleri yapan ve veriyi PostgreSQL’e yükleyen üretim seviyesinde olay güdümlü ETL pipeline.",
        duration: "Veri Mühendisliği Projesi",
        impact:
          "Batch ve streaming alımını, otomatik kalite kontrollerini, yeniden kullanılabilir dönüşümleri, PostgreSQL yüklemeyi, temiz CSV çıktıları ve kalite raporlarını destekler.",
      },
      manufacturing_analytics: {
        title: "Üretim Analitiği Platformu",
        description:
          "Fabrika telemetrisi, gerçek zamanlı anomali tespiti, Delta Lake sürümleme, kestirimci bakım kümeleme ve AI destekli analiz için Spark tabanlı platform.",
        duration: "Analitik Mühendisliği Projesi",
        impact:
          "IoT sensör verilerini modüler bir pipeline içinde işler, streaming iş yüklerinde anomalileri tespit eder, MLlib ile makine riskini değerlendirir ve yönetici ile kalite çıktıları üretir.",
      },
      project_management: {
        title: "ProjectFlow – Proje Yönetim Platformu",
        description:
          "Spring AI, Kafka ve Spring Batch analitiği, WebSocket bildirimleri ve sohbeti, OAuth2, ekip iş birliği ve görev takibi içeren full-stack proje yönetim platformu.",
        duration: "Full-Stack Mühendislik Projesi",
        impact:
          "Gerçek zamanlı iş birliğini, yapay zekâ destekli proje iş akışlarını, olay odaklı etkinlik işlemeyi, günlük analitiği, güvenli rol tabanlı erişimi ve merkezi proje, görev, ekip ve takvim yönetimini bir araya getirir.",
      },
      bakehouse_dashboard: {
        title: "Bakehouse Analitik Dashboard",
        description:
          "Satış ve yorum verilerini işlemek ve etkileşimli AI/BI dashboard oluşturmak için Delta Live Tables ve medallion mimarisi kullanan Databricks çözümü.",
        duration: "Analitik Dashboard Projesi",
        impact:
          "Bronze, Silver ve Gold dönüşümlerini otomatikleştirir, veri kalite beklentilerini uygular, müşteri duygu analizini sınıflandırır ve ürün ile şehir performansını gösterir.",
      },
      fraud_detection: {
        title: "Dolandırıcılık Tespit Sistemi (Kafka)",
        description:
          "Apache Kafka tabanlı, çift formatlı mesajlaşma (Avro + JSON), durum bilgili akış işleme ve gelişmiş terminal tabanlı izleme arayüzü içeren gerçek zamanlı dolandırıcılık tespit sistemi.",
        duration: "3 Ay",
        impact:
          "5 katmanlı kural motoru sayesinde saniyenin altında gecikmeyle dolandırıcılık tespiti sağlandı, dinamik kullanıcı profilleme ile yanlış pozitifler azaltıldı ve günlük rotasyonlu otomatik JSONL loglama ile tam denetim izi uyumluluğu sağlandı.",
      },
      view: "Projeyi Görüntüle",
    },
    contact: {
      info: "İletişim Bilgileri",
      location: "Berlin, Almanya",
      video: "Hakkımda Video",
      phone: "+49 163 9769764",
      pitch:
        "Bir veri platforması mı kuruyorsunuz, veri hatlarını mı modernize ediyorsunuz veya bir Veri Mühendisi mi arıyorsunuz? Bağlamı, kısıtları ve hedeflenen sonucu paylaşın. Size net bir sonraki adımla dönüş yaparım.",
      response_label: "YANIT SÜRESİ",
      response_time: "Genellikle 24–48 saat içinde",
      response_location:
        "Berlin · CET/CEST · Veri mühendisliği fırsatlarına açığım",
    },
    form: {
      name: "Adınız",
      email: "E-postanız",
      subject: "Konu",
      message: "Mesajınız",
      submit: "Mesaj Gönder",
    },
    footer: {
      copyright: "© 2026 Mahmoud Najmeh. Tüm hakları saklıdır.",
    },
    thank_you: {
      title: "Teşekkürler",
      heading: "Teşekkürler!",
      message: "Mesajınız başarıyla gönderildi. Yakında size geri döneceğim.",
      back: "Ana Sayfaya Geri Dön",
    },
    validation: {
      validEmail: "Geçerli e-posta adresi",
      invalidEmail: "Lütfen geçerli bir e-posta adresi girin",
      disposableEmail: "Lütfen kalıcı bir e-posta adresi kullanın",
      domainNotExist: "E-posta alan adı mevcut değil",
      emailTooLong: "E-posta adresi çok uzun",
      useMajorProvider:
        "Lütfen Gmail, Outlook veya Yahoo gibi büyük bir e-posta sağlayıcısı kullanın",
    },
    // weather: {
    //     loading: "Hava durumu yükleniyor...",
    //     unavailable: "Hava durumu mevcut değil",
    //     unknown: "Bilinmeyen",
    //     unknown_location: "Bilinmeyen konum",
    //     demo: "Canlı Demo",
    //     fallback: "Berlin hava durumu gösteriliyor"
    // }
  },
  ru: {
    title: "Махмуд Наджмех | Инженерия данных & Full-Stack разработчик",
    ops: {
      brand: "ИНЖЕНЕР ДАННЫХ & АНАЛИТИК ДАННЫХ",
      status: "Открыт для новых возможностей",
      nav: {
        profile: "Профиль",
        lab: "Лаборатория данных",
        projects: "Проекты",
        connect: "Связаться",
      },
      hero: {
        kicker: "ИНЖЕНЕР ДАННЫХ & АНАЛИТИК ДАННЫХ",
        portfolio: "ПОРТФОЛИО / 2026",
        statement: "Я проектирую инфраструктуру, на которой строятся решения.",
        capabilities: "Пакетная обработка. Потоки. Аналитика. Продакшен.",
      },
      lab: {
        eyebrow: "ИНЖЕНЕРНЫЙ МОНИТОРИНГ",
        title: "Лаборатория аналитики данных",
        intro:
          "Визуальный обзор моего подхода к системам данных: пропускная способность, надёжность, задержка, качество данных и движение информации от источника к решению.",
        live: "ОНЛАЙН",
        throughput: {
          label: "ПРОПУСКНАЯ СПОСОБНОСТЬ",
          title: "Потоковые события",
          current: "ТЕКУЩАЯ СКОРОСТЬ",
          events: "событий / мин",
          peak: "ПИК",
          backpressure: "ОБРАТНОЕ ДАВЛЕНИЕ",
          healthy: "норма",
        },
        quality: {
          label: "КОНТРОЛЬ КАЧЕСТВА",
          title: "Покрытие проверками",
          pass_rate: "ДОЛЯ УСПЕШНЫХ",
          schema: "Проверки схемы",
          nulls: "Ограничения null",
          freshness: "SLA свежести",
        },
        latency: {
          label: "ЗАДЕРЖКА ОБРАБОТКИ",
          title: "P95 по слоям",
          ingest: "Загрузка",
          transform: "Преобразование",
          quality: "Качество",
          serve: "Выдача",
          sla: "Все этапы укладываются в SLA",
        },
        lineage: {
          label: "ЛИНЕЙНОСТЬ ДАННЫХ",
          title: "От источника к решению",
          nodes: "6 АКТИВНЫХ УЗЛОВ",
          source: "ИСТОЧНИК",
          apis: "API",
          json_cdc: "JSON · CDC",
          stream: "ПОТОК",
          kafka: "Kafka",
          events: "События",
          compute: "ВЫЧИСЛЕНИЯ",
          spark: "Spark",
          transform: "Преобразование",
          storage: "ХРАНЕНИЕ",
          delta: "Delta",
          medallion: "Medallion",
          quality: "КАЧЕСТВО",
          soda: "Soda",
          validate: "Проверка",
          consume: "ПОТРЕБЛЕНИЕ",
          bi_ml: "BI / ML",
          decisions: "Решения",
        },
      },
    },
    name: {
      first: "Махмуд",
      last: "Наджмех",
    },
    languages: {
      en: "Английский",
      de: "Немецкий",
      pl: "Польский",
      fr: "Французский",
      tr: "Турецкий",
      ar: "Арабский",
      ru: "Русский",
      he: "Иврит",
    },
    nav: {
      about: "Обо мне",
      projects: "Проекты",
      services: "Услуги",
      contact: "Контакты",
    },
    weather: {
      loading: "Загрузка погоды...",
      unknown: "Неизвестно",
      unknown_location: "Неизвестное местоположение",
      unavailable: "Погода недоступна",
    },
    cookie: {
      title: "Мы используем файлы cookie",
      message:
        'Этот сайт использует файлы cookie, чтобы улучшить просмотр и предоставлять персонализированный контент. Нажимая «Принять», вы соглашаетесь на их использование. Подробнее читайте в нашей <a href="/privacy-policy.html">Политике конфиденциальности</a>.',
      policy: "Политика конфиденциальности",
      accept: "Принять",
      decline: "Отклонить",
    },
    architecture: {
      reference: "ЭТАЛОННАЯ АРХИТЕКТУРА",
      illustrative: "ИЛЛЮСТРАЦИЯ — НЕ ТЕЛЕМЕТРИЯ В РЕАЛЬНОМ ВРЕМЕНИ",
      ingest: {
        label: "01 / СБОР",
        title: "Kafka",
        description: "Потоки событий",
      },
      process: {
        label: "02 / ОБРАБОТКА",
        title: "Spark",
        description: "Распределённые вычисления",
      },
      store: {
        label: "03 / ХРАНЕНИЕ",
        title: "Delta Lake",
        description: "Надёжные данные",
      },
      serve: {
        label: "04 / ПРЕДОСТАВЛЕНИЕ",
        title: "Аналитика",
        description: "Уровень принятия решений",
      },
    },
    projects_intro:
      "Избранные системы с архитектурой, деталями реализации, результатами и исходным кодом. Доказательство — сами проекты, а не имитационные панели.",
    explore: "Узнать больше",
    section: {
      about: "Обо мне",
      services: "Услуги и цены",
      projects: "Избранные проекты",
      contact: "Связаться",
    },
    about: {
      education: "Образование",
      description:
        "Data Engineer с практическим опытом разработки ETL/ELT-конвейеров, систем обработки данных в реальном времени и масштабируемых архитектур данных с использованием Python, Apache Spark, Kafka, Dagster, SQL и облачных технологий. Имеет сильный опыт backend-разработки на Java, Spring Boot, Python, Django и C# .NET, а также опыт проектирования REST API, приложений, ориентированных на данные, и готовых к эксплуатации программных решений.",
    },

    education: {
      java: {
        title: "Java-разработчик",
        details:
          "- Основы программирования, Agile-методологии<br>- Java: ООП, потоки, многопоточность, Maven, Gradle, тестирование<br>- Базы данных: JDBC, продвинутый SQL<br>- Фреймворки: Spring Boot, Hibernate, Spring Security<br>- REST API и облако: AWS, GCP",
      },
      it_specialist: {
        title: "IT-специалист по разработке приложений",
        details:
          "- ООП с Java SE, C# (.NET), Python, JavaScript, PHP<br>- Веб-разработка и базы данных, Linux-системы<br>- Управление IT-проектами, бизнес-процессы<br>- Математика и MS Office для IT-процессов<br>- Технический английский, коммуникативные навыки",
      },
      "data-engineering": {
        title: "Инженер данных на Python",
        details:
          "- 1000 учебных единиц в DCI Digital Career Institute<br>- Потоки данных и оркестрация: Apache Airflow, расписания/retries, мониторинг и оповещения, Kafka, пакетная/потоковая обработка, Apache Spark<br>- Data Lakes и потоковые системы: lakehouse, Delta Lake, Apache Iceberg, эволюция схем, партиционирование, версионирование, Databricks<br>- Качество данных, governance и мониторинг: автоматические проверки качества, правила валидации, data governance, data lineage, мониторинг, конфиденциальность и доступ<br>- Machine Learning для Data Engineers: feature engineering, подготовка обучающих данных, ML-пайплайны, MLflow, развертывание моделей и мониторинг data drift<br>- Ключевые профессиональные навыки: саморазвитие, креативность, инновации и культура работы",
      },
      "data-analysis": {
        title: "Основы анализа данных (IHK)",
        details:
          "- 50-часовой сертификационный курс IHK<br>- Проверка компетенций пройдена с отличием<br>- Основы анализа данных и понимание данных<br>- Получение, подготовка и использование данных<br>- Введение в статистический анализ данных<br>- Внедрение анализа данных и культуры данных в организации<br>- Техники и инструменты анализа данных<br>- Анализ с поддержкой ИИ и запросы к базам данных<br>- Практический модуль анализа данных",
      },

      toggle: "Показать детали",
      toggleHide: "Скрыть детали",
    },

    skills: {
      title: "Технические навыки",
      languages: "Языки программирования",
      frameworks: "Фреймворки",
      tools: "Инструменты и платформы",
      ai: "ИИ и машинное обучение",
      "data-analytics": "Аналитика данных",
      "data-engineering": "Инженерия данных",
    },

    tech: {
      java: "Java",
      python: "Python",
      csharp: "C#",
      javascript: "JavaScript",
      sql: "SQL",
      spring: "Spring Boot",
      swiftui: "SwiftUI",
      jetpack: "Jetpack Compose",
      firebase: "Firebase",
      integration: "Интеграционные тесты",
      mockito: "Mockito",
      react: "React",
      rest_api: "REST API",
      ai: "ИИ",
      nlp: "Обработка естественного языка",
      django: "Django",
      role_auth: "Ролевая авторизация",
      pdf_export: "Экспорт PDF",
      ui_validation: "Валидация интерфейса",
      tensorflow: "TensorFlow",
      computer_vision: "Компьютерное зрение",
      html5: "HTML5",
      css: "CSS",
      postgresql: "PostgreSQL",
      mysql: "MySQL",
      canvas: "Canvas",
      frontend: "Фронтенд",
      dotnet: ".NET",
      aws: "AWS",
      gcp: "GCP",
      docker: "Docker",
      git: "Git",
      database: "База данных",
      ml: "Машинное обучение",
      cv: "Компьютерное зрение",
      "python-ai": "Python AI библиотеки",
      machine_learning: "Машинное обучение",
      swift: "Swift",
      mlnet: "ML.NET",
      wpf: "WPF",
      hibernate: "Hibernate",
      websocket: "WebSocket",
      spark: "Apache Spark",
      airflow: "Apache Airflow",
      kafka: "Apache Kafka",
      mlflow: "MLflow",
      dbt: "dbt",
      "great-expectations": "Great Expectations",
      "delta-lake": "Delta Lake",

      avro: "Avro",
      schema_registry: "Реестр схем",
      docker_compose: "Docker Compose",
      rich_ui: "Rich UI",
      stateful_processing: "Обработка с состоянием",
      real_time_streaming: "Потоковая обработка в реальном времени",
      pytest: "Pytest",

      dagster: "Dagster",
      pandas: "Pandas",
      sqlalchemy: "SQLAlchemy",
      etl: "ETL",
      data_pipeline: "Пайплайн данных",
    },
    title: {
      ai: "ИИ & ML",
      "java-backend": "JAVA РАЗРАБОТЧИК",
      "full-stack": "FULL-STACK РАЗРАБОТЧИК",
      "data-analytics": "АНАЛИТИКА ДАННЫХ",
      "data-engineering": "ИНЖЕНЕРИЯ ДАННЫХ",
    },

    services: {
      subtitle:
        "Профессиональные услуги разработки, адаптированные под ваши бизнес-потребности",
      note: "<strong>Примечание:</strong> Все цены являются ориентировочными. Окончательная стоимость зависит от объема проекта и требований. Свяжитесь со мной для персонализированного предложения.",
      cta: "Начать",

      backend: {
        title: "Бэкенд-разработка",
        price: "€2 500+",
        features: [
          "Разработка REST API на Spring Boot",
          "Проектирование и оптимизация баз данных",
          "Реализация аутентификации и безопасности",
          "Микросервисная архитектура",
          "Документация и тестирование API",
          "Развертывание в облаке",
        ],
      },

      fullstack: {
        title: "Full-Stack разработка",
        price: "€4 000+",
        features: [
          "Полная разработка веб-приложений",
          "Spring Boot бэкенд + React фронтенд",
          "Адаптивный UI/UX дизайн",
          "Интеграция с базой данных",
          "Система аутентификации пользователей",
          "Административная панель",
        ],
      },

      api: {
        title: "Разработка API",
        price: "€1 800+",
        features: [
          "Кастомная разработка REST API",
          "Интеграция с базой данных (PostgreSQL/MySQL)",
          "JWT-аутентификация",
          "Документация API (Swagger/OpenAPI)",
          "Оптимизация производительности",
          "Готово к развертыванию",
        ],
      },

      website: {
        title: "Пакет бизнес-сайта",
        price: "€1 500–€3 000",
        features: [
          "Профессиональный сайт-портфолио",
          "Контактная форма с email-уведомлениями",
          "Мобильный адаптивный дизайн",
          "Базовая SEO-оптимизация",
          "Система управления контентом",
          "Интеграция с социальными сетями",
        ],
      },

      ai: {
        title: "Интеграция ИИ",
        price: "€3 500+",
        features: [
          "API для обработки и суммаризации текста",
          "Анализ изображений с TensorFlow",
          "Интеграция чат-ботов",
          "Развертывание ML-моделей",
          "Дашборды визуализации данных",
          "Кастомные ИИ-решения",
        ],
      },
      "data-engineering": {
        title: "Инженерия данных",
        price: "€4 500+",
        features: [
          "Разработка ETL/ELT пайплайнов на Python",
          "Оркестрация workflow (Apache Spark & Airflow)",
          "Облачные платформы данных (AWS Glue, BigQuery)",
          "Отслеживание экспериментов и управление моделями с MLflow",
          "Контроль качества данных с Great Expectations",
          "Архитектура Lakehouse (Delta Lake, Iceberg)",
        ],
      },

      maintenance: {
        title: "Обслуживание и поддержка",
        price: "€500/месяц",
        features: [
          "Регулярные обновления ПО",
          "Исправление ошибок и устранение неполадок",
          "Мониторинг производительности",
          "Безопасность и патчи",
          "Обслуживание базы данных",
          "Круглосуточная поддержка",
        ],
      },
    },
    project: {
      impact: "Влияние:",
      missing: {
        title: "Система оповещения о пропавших лицах FullStack",
        description:
          "Полицейский инструмент, разработанный с использованием Spring Boot, SwiftUI и Jetpack Compose, с push-уведомлениями Firebase, отслеживанием геолокации и админ-панелью.",
        duration: "6 месяцев",
        impact:
          "Улучшена общественная безопасность благодаря быстрым оповещениям о пропавших лицах, сокращено время реагирования полиции на 40% и улучшено вовлечение сообщества в инициативы безопасности.",
      },
      banking: {
        title: "Банковская система FullStack",
        description:
          "Полнофункциональное банковское приложение с отслеживанием email/IP, поддержкой мультивалютности, обработкой транзакций и комплексным тестированием с Mockito.",
        duration: "6 месяцев",
        impact:
          "Оптимизированы финансовые операции с безопасными мультивалютными транзакциями, снижены мошеннические действия на 60% благодаря продвинутому IP-отслеживанию и улучшена удовлетворенность клиентов за счет обработки транзакций в реальном времени.",
      },
      ai_text: {
        title: "ИИ суммаризатор текста FullStack",
        description:
          "Многоязычное приложение для суммаризации текста, работающее на Spring Boot REST API с продвинутыми возможностями обработки естественного языка.",
        duration: "2 месяца",
        impact:
          "Увеличена эффективность потребления контента на 70%, поддержка более 15 языков для глобальной доступности и сокращено время чтения исследовательских и образовательных материалов за счет автоматической суммаризации.",
      },
      student: {
        title: "Студенческий портал FullStack",
        description:
          "Комплексная образовательная платформа с ролевым контролем доступа, системой оценок, экспортом PDF и онлайн-тестированием.",
        duration: "4 месяца",
        impact:
          "Улучшены образовательные результаты для более чем 500 студентов, снижена административная нагрузка на 45% за счет автоматизированного оценивания и отчетности и улучшена коммуникация между родителями и преподавателями благодаря отслеживанию прогресса в реальном времени.",
      },
      face_analysis: {
        title: "ИИ анализ лиц",
        description:
          "Система классификации изображений, построенная на Django и TensorFlow, с автоматической обработкой и кастомным графическим интерфейсом.",
        duration: "4 месяца",
        impact:
          "Достигнута точность 95% в задачах распознавания лиц, внедрены автоматизированные системы безопасности и аутентификации, а также получены ценные инсайты для психологического и поведенческого анализа через распознавание выражений лица.",
      },
      medical_diagnosis: {
        title: "Медицинская диагностическая система с ИИ",
        description:
          "Десктопное приложение на основе машинного обучения, разработанное с использованием .NET и ML.NET, которое предсказывает возможные заболевания на основе симптомов, введенных пользователем. Включает ввод симптомов на естественном языке, прогнозирование с оценкой уверенности и удобный интерфейс на базе WPF.",
        duration: "2 месяца",
        impact:
          "Помощь в предварительной диагностике для более чем 1000 пользователей с точностью 88%, снижение ненужных визитов в больницу на 35% благодаря надежной оценке симптомов и расширение возможностей пользователей через доступ к медицинской информации для принятия лучших решений.",
      },
      dagster_etl: {
        title: "Проект ETL на Dagster",
        description:
          "ETL-пайплайн, построенный с использованием Dagster, Docker и PostgreSQL, демонстрирующий современные практики data engineering, включая оркестрацию на основе ассетов, валидацию качества данных и автоматическое планирование.",
        duration: "3 месяца",
        impact:
          "Развернут production-ready ETL-пайплайн с оркестрацией Dagster, контейнеризацией через Docker для стабильных окружений и интеграцией PostgreSQL для надежного хранения данных. Включает автоматическую валидацию данных, отслеживание зависимостей (data lineage) и планируемое выполнение задач для повторяемых процессов обработки данных.",
      },
      cybersecurity_threat: {
        title: "Глобальная платформа аналитики киберугроз",
        description:
          "Платформа инженерии данных производственного уровня для сбора, проверки, обработки, моделирования, поиска и визуализации глобальных данных об уязвимостях, эксплойтах и рекомендациях по безопасности.",
        duration: "Платформа Data Engineering и ИИ",
        impact:
          "Объединяет потоковые и пакетные данные об угрозах с помощью Kafka, Spark, dbt и PostgreSQL; предоставляет аналитику Metabase, RAG на Qdrant с Grok или Ollama, отслеживание MLflow и мониторинг Prometheus/Grafana.",
      },
      fraud_platform: {
        title:
          "Платформа обнаружения мошенничества (Kafka, Spark, Delta Lake, MLflow)",
        description:
          "Платформа реального времени, объединяющая Kafka, Spark Structured Streaming, Delta Lake, модель Random Forest и гибридную оценку риска на основе правил.",
        duration: "Проект по инженерии данных",
        impact:
          "Обеспечивает обнаружение менее чем за секунду, объединяет правила с ML-оценкой, хранит историю оповещений в Delta Lake и поддерживает аудируемую отказоустойчивую обработку с мониторингом.",
      },
      berlin_estate: {
        title: "ETL-пайплайн недвижимости Берлина",
        description:
          "Промышленный событийный ETL-пайплайн, который получает данные недвижимости из Kafka, оркестрируется Airflow, проверяет качество через Soda Core и загружает данные в PostgreSQL.",
        duration: "Проект по инженерии данных",
        impact:
          "Поддерживает пакетную и потоковую загрузку, автоматические проверки качества, повторно используемые преобразования, PostgreSQL, чистые CSV и отчеты качества.",
      },
      manufacturing_analytics: {
        title: "Платформа производственной аналитики",
        description:
          "Платформа на Spark для телеметрии фабрики, обнаружения аномалий в реальном времени, версионирования Delta Lake, кластеризации для предиктивного обслуживания и AI-аналитики.",
        duration: "Проект Analytics Engineering",
        impact:
          "Обрабатывает данные IoT-датчиков через модульный пайплайн, выявляет аномалии в потоках, оценивает риск оборудования с MLlib и создает управленческие и качественные отчеты.",
      },
      project_management: {
        title: "ProjectFlow — платформа управления проектами",
        description:
          "Full-stack платформа управления проектами со Spring AI, аналитикой Kafka и Spring Batch, уведомлениями и чатом через WebSocket, OAuth2, командной работой и отслеживанием задач.",
        duration: "Full-Stack инженерный проект",
        impact:
          "Объединяет совместную работу в реальном времени, процессы с поддержкой ИИ, событийную обработку активности, ежедневную аналитику, безопасный ролевой доступ и централизованное управление проектами, задачами, командами и календарём.",
      },
      bakehouse_dashboard: {
        title: "Аналитический дашборд Bakehouse",
        description:
          "Решение на Databricks с Delta Live Tables и медальонной архитектурой для обработки продаж и отзывов и построения интерактивного AI/BI-дашборда.",
        duration: "Проект аналитического дашборда",
        impact:
          "Автоматизирует слои Bronze, Silver и Gold, применяет проверки качества, классифицирует тональность отзывов и показывает эффективность продуктов и городов.",
      },
      fraud_detection: {
        title: "Система обнаружения мошенничества (Kafka)",
        description:
          "Система обнаружения мошенничества в реальном времени на базе Apache Kafka с поддержкой двух форматов сообщений (Avro + JSON), потоковой обработки с сохранением состояния и продвинутым терминальным интерфейсом мониторинга.",
        duration: "3 месяца",
        impact:
          "Обнаружение мошенничества с задержкой менее одной секунды благодаря 5-уровневому движку правил, снижение ложных срабатываний за счёт динамического профилирования пользователей и обеспечение полной соответствия требованиям аудита благодаря автоматическому логированию в формате JSONL с ежедневной ротацией.",
      },
      view: "Посмотреть проект",
    },
    contact: {
      info: "Контактная информация",
      location: "Берлин, Германия",
      video: "Видео обо мне",
      phone: "+49 163 9769764",
      pitch:
        "Создаёте платформу данных, модернизируете конвейеры или ищете инженера данных? Пришлите контекст, ограничения и желаемый результат. Я отвечу с чётким следующим шагом.",
      response_label: "ВРЕМЯ ОТВЕТА",
      response_time: "Обычно в течение 24–48 часов",
      response_location:
        "Берлин · CET/CEST · Открыт к возможностям в области инженерии данных",
    },
    form: {
      name: "Ваше имя",
      email: "Ваш email",
      subject: "Тема",
      message: "Ваше сообщение",
      submit: "Отправить сообщение",
    },
    footer: {
      copyright: "© 2026 Махмуд Наджмех. Все права защищены.",
    },
    thank_you: {
      title: "Спасибо",
      heading: "Спасибо!",
      message:
        "Ваше сообщение успешно отправлено. Я свяжусь с вами в ближайшее время.",
      back: "Вернуться на главную",
    },
    validation: {
      validEmail: "Действительный email адрес",
      invalidEmail: "Пожалуйста, введите действительный email адрес",
      disposableEmail: "Пожалуйста, используйте постоянный email адрес",
      domainNotExist: "Домен email не существует",
      emailTooLong: "Email адрес слишком длинный",
      useMajorProvider:
        "Пожалуйста, используйте крупного поставщика электронной почты, такого как Gmail, Outlook или Yahoo",
    },
    // weather: {
    //     loading: "Загрузка погоды...",
    //     unavailable: "Погода недоступна",
    //     unknown: "Неизвестно",
    //     unknown_location: "Неизвестное местоположение",
    //     demo: "Живая Демонстрация",
    //     fallback: "Показываю погоду в Берлине"
    // }
  },
  ar: {
    title: "محمود نجمة | هندسة البيانات & مطور فول ستاك",
    ops: {
      brand: "مهندس بيانات ومحلل بيانات",
      status: "متاح لفرص جديدة",
      nav: {
        profile: "الملف الشخصي",
        lab: "مختبر البيانات",
        projects: "المشاريع",
        connect: "تواصل",
      },
      hero: {
        kicker: "مهندس بيانات ومحلل بيانات",
        portfolio: "معرض الأعمال / 2026",
        statement: "أصمم البنية التحتية التي تقف خلف القرارات.",
        capabilities: "المعالجة الدفعية. التدفق. التحليلات. الإنتاج.",
      },
      lab: {
        eyebrow: "عرض هندسي مباشر",
        title: "مختبر ذكاء البيانات",
        intro:
          "لقطة مرئية لطريقتي في التفكير في أنظمة البيانات: الإنتاجية والموثوقية وزمن الاستجابة وجودة البيانات وانتقال المعلومات من المصدر إلى القرار.",
        live: "مباشر",
        throughput: {
          label: "إنتاجية خط البيانات",
          title: "أحداث متدفقة",
          current: "المعدل الحالي",
          events: "حدث / دقيقة",
          peak: "الذروة",
          backpressure: "الضغط العكسي",
          healthy: "سليم",
        },
        quality: {
          label: "بوابات الجودة",
          title: "تغطية التحقق",
          pass_rate: "معدل النجاح",
          schema: "فحوصات المخطط",
          nulls: "قيود القيم الفارغة",
          freshness: "اتفاقية حداثة البيانات",
        },
        latency: {
          label: "زمن المعالجة",
          title: "P95 حسب الطبقة",
          ingest: "الإدخال",
          transform: "التحويل",
          quality: "الجودة",
          serve: "التقديم",
          sla: "جميع المراحل ضمن اتفاقية الخدمة",
        },
        lineage: {
          label: "نَسَب البيانات",
          title: "من المصدر إلى القرار",
          nodes: "6 عُقد نشطة",
          source: "المصدر",
          apis: "واجهات API",
          json_cdc: "JSON · CDC",
          stream: "التدفق",
          kafka: "Kafka",
          events: "الأحداث",
          compute: "المعالجة",
          spark: "Spark",
          transform: "التحويل",
          storage: "التخزين",
          delta: "Delta",
          medallion: "Medallion",
          quality: "الجودة",
          soda: "Soda",
          validate: "التحقق",
          consume: "الاستهلاك",
          bi_ml: "BI / ML",
          decisions: "القرارات",
        },
      },
    },
    name: {
      first: "محمود",
      last: "نجمة",
    },
    languages: {
      en: "الإنجليزية",
      de: "الألمانية",
      pl: "البولندية",
      fr: "الفرنسية",
      tr: "التركية",
      ar: "العربية",
      ru: "الروسية",
      he: "العبرية",
    },
    nav: {
      about: "نبذة عني",
      projects: "المشاريع",
      services: "الخدمات",
      contact: "التواصل",
    },
    weather: {
      loading: "جارٍ تحميل الطقس...",
      unknown: "غير معروف",
      unknown_location: "موقع غير معروف",
      unavailable: "بيانات الطقس غير متاحة",
    },
    cookie: {
      title: "نستخدم ملفات تعريف الارتباط",
      message:
        'يستخدم هذا الموقع ملفات تعريف الارتباط لتحسين تجربة التصفح وتقديم محتوى مخصص. بالنقر على «قبول»، فإنك توافق على استخدامها. يمكنك معرفة المزيد في <a href="/privacy-policy.html">سياسة الخصوصية</a>.',
      policy: "سياسة الخصوصية",
      accept: "قبول",
      decline: "رفض",
    },
    architecture: {
      reference: "بنية مرجعية",
      illustrative: "رسم توضيحي — وليست بيانات قياس مباشرة",
      ingest: {
        label: "01 / الاستيعاب",
        title: "Kafka",
        description: "تدفّقات الأحداث",
      },
      process: {
        label: "02 / المعالجة",
        title: "Spark",
        description: "حوسبة موزّعة",
      },
      store: {
        label: "03 / التخزين",
        title: "Delta Lake",
        description: "بيانات موثوقة",
      },
      serve: {
        label: "04 / التقديم",
        title: "التحليلات",
        description: "طبقة اتخاذ القرار",
      },
    },
    projects_intro:
      "أنظمة مختارة مع البنية المعمارية وتفاصيل التنفيذ والنتائج والشيفرة المصدرية. المشاريع هي الدليل — وليست لوحات معلومات محاكية.",
    explore: "استكشف المزيد",
    section: {
      about: "عني",
      services: "الخدمات والأسعار",
      projects: "المشاريع المميزة",
      contact: "تواصل معي",
    },
    about: {
      description:
        "مهندس بيانات ومحلل بيانات مع خبرة عملية في بناء خطوط ETL/ELT، ومعالجة البيانات الدفعية والفورية، وهندسات Lakehouse القابلة للتوسع، وتجهيز بيانات جاهزة للتحليل باستخدام Python وSQL وApache Spark وKafka وAirflow وDelta Lake وتقنيات السحابة. أكمل برنامج Data Engineer Python لدى DCI بواقع 1000 وحدة تعليمية، ودورة Basisanwendung Datenanalyse (IHK) مع تميّز في اختبار الكفاءة. لديه خبرة في جودة البيانات والحوكمة والتحليل الإحصائي وتجهيز البيانات واستعلام قواعد البيانات والتحليل المدعوم بالذكاء الاصطناعي، إضافة إلى تطوير الـ Backend باستخدام Java وSpring Boot.",
      education: "التعليم",
    },
    education: {
      java: {
        title: "مبرمج جافا",
        details:
          "- أساسيات البرمجة، منهجيات Agile<br>- Java: البرمجة الكائنية OOP، التدفقات، التزامن، Maven، Gradle، الاختبارات<br>- قواعد البيانات: JDBC، SQL احترافي<br>- إطارات العمل: Spring Boot، Hibernate، Spring Security<br>- واجهات برمجة التطبيقات REST APIs والسحابة: AWS، GCP",
      },
      it_specialist: {
        title: "اخصائي تكنولوجيا المعلومات في مجال تطوير التطبيقات",
        details:
          "- البرمجة الكائنية OOP باستخدام Java SE، C# (.NET)، Python، JavaScript، PHP<br>- تطوير الويب وقواعد البيانات، أنظمة Linux<br>- إدارة مشاريع تقنية المعلومات، العمليات التجارية<br>- الرياضيات وMS Office لعمليات تقنية المعلومات<br>- الإنجليزية التقنية، مهارات التواصل",
      },
      "data-engineering": {
        title: "مهندس بيانات باستخدام بايثون",
        details:
          "- 1000 وحدة تعليمية في DCI Digital Career Institute<br>- تدفقات البيانات والتنسيق: Apache Airflow، الجداول وإعادة المحاولة، المراقبة والتنبيهات، Kafka، المعالجة الدفعية والمتدفقة، Apache Spark<br>- بحيرات البيانات وأنظمة التدفق: Lakehouse، Delta Lake، Apache Iceberg، تطور المخطط، التقسيم، الإصدارات، Databricks<br>- جودة البيانات والحوكمة والمراقبة: فحوص جودة آلية، قواعد التحقق، Data Governance، Data Lineage، المراقبة، حماية البيانات ومفاهيم الوصول<br>- التعلم الآلي لمهندسي البيانات: Feature Engineering، إعداد بيانات التدريب، ML Pipelines، MLflow، نشر النماذج ومراقبة Data Drift<br>- المهارات المهنية الأساسية: تطوير الذات والكفاءات، الإبداع، الابتكار وثقافة العمل",
      },
      "data-analysis": {
        title: "أساسيات تحليل البيانات (IHK)",
        details:
          "- دورة شهادة IHK بواقع 50 ساعة دراسية<br>- اجتياز اختبار الكفاءة بنجاح وبتميّز<br>- أساسيات تحليل البيانات وفهم البيانات<br>- جمع البيانات وتجهيزها واستخدامها<br>- مقدمة في التحليل الإحصائي للبيانات<br>- ترسيخ تحليل البيانات وثقافة البيانات في المؤسسات<br>- تقنيات وأدوات تحليل البيانات<br>- التحليل المدعوم بالذكاء الاصطناعي واستعلام قواعد البيانات<br>- وحدة تطبيقية في تحليل البيانات",
      },
      toggle: "إظهار التفاصيل",
      toggleHide: "إخفاء التفاصيل",
    },
    skills: {
      title: "المهارات التقنية",
      languages: "لغات البرمجة",
      frameworks: "إطارات العمل",
      tools: "الأدوات والمنصات",
      ai: "الذكاء الاصطناعي والتعلم الآلي",
      "data-analytics": "تحليل البيانات",
      "data-engineering": "هندسة البيانات",
    },
    tech: {
      java: "Java",
      python: "Python",
      csharp: "C#",
      javascript: "JavaScript",
      sql: "SQL",
      spring: "Spring Boot",
      swiftui: "SwiftUI",
      jetpack: "Jetpack Compose",
      firebase: "Firebase",
      integration: "اختبارات التكامل",
      mockito: "Mockito",
      react: "React",
      rest_api: "REST API",
      ai: "الذكاء الاصطناعي",
      nlp: "معالجة اللغة الطبيعية",
      django: "Django",
      role_auth: "التفويض القائم على الأدوار",
      pdf_export: "تصدير PDF",
      ui_validation: "التحقق من واجهة المستخدم",
      tensorflow: "TensorFlow",
      computer_vision: "الرؤية الحاسوبية",
      html5: "HTML5",
      css: "CSS",
      postgresql: "PostgreSQL",
      mysql: "MySQL",
      canvas: "Canvas",
      frontend: "الواجهة الأمامية",
      dotnet: ".NET",
      aws: "AWS",
      gcp: "GCP",
      docker: "Docker",
      git: "Git",
      database: "قاعدة البيانات",
      ml: "التعلم الآلي",
      cv: "الرؤية الحاسوبية",
      "python-ai": "مكتبات Python للذكاء الاصطناعي",
      machine_learning: "التعلم الآلي",
      swift: "Swift",
      mlnet: "ML.NET",
      wpf: "WPF",
      hibernate: "Hibernate",
      websocket: "WebSocket",
      spark: "Apache Spark",
      airflow: "Apache Airflow",
      kafka: "Apache Kafka",
      mlflow: "MLflow",
      "scikit-learn": "scikit-learn",
      "feature-store": "Feature Store",
      dbt: "dbt",
      "great-expectations": "Great Expectations",
      "delta-lake": "Delta Lake",
      avro: "Avro",
      schema_registry: "سجل المخططات",
      docker_compose: "Docker Compose",
      rich_ui: "واجهة غنية",
      stateful_processing: "معالجة بحالة",
      real_time_streaming: "بث في الوقت الحقيقي",
      pytest: "Pytest",
      dagster: "Dagster",
      pandas: "Pandas",
      sqlalchemy: "SQLAlchemy",
      etl: "ETL",
      data_pipeline: "خط أنابيب البيانات",
    },
    title: {
      ai: "مطور الذكاء الاصطناعي والتعلم الآلي",
      "java-backend": "مبرمج جافا",
      "full-stack": "مهندس برمجيات فول ستاك",
      "data-analytics": "تحليل البيانات",
      "data-engineering": "هندسة البيانات",
    },
    services: {
      subtitle: "خدمات تطوير احترافية مصممة خصيصًا لتلبية احتياجات عملك",
      note: "<strong>ملاحظة:</strong> جميع الأسعار تقديرية. تعتمد التسعيرة النهائية على نطاق المشروع والمتطلبات. تواصل معي للحصول على عرض سعر مخصص يتناسب مع احتياجاتك الخاصة.",
      cta: "ابدأ الآن",
      backend: {
        title: "تطوير الواجهة الخلفية",
        price: "€2,500+",
        features: [
          "تطوير REST API باستخدام Spring Boot",
          "تصميم قواعد البيانات وتحسينها",
          "تنفيذ التوثيق والأمان",
          "هيكلية الخدمات المصغرة",
          "توثيق واختبار واجهة برمجة التطبيقات",
          "النشر على منصات السحابة",
        ],
      },
      fullstack: {
        title: "تطوير كامل فول ستاك",
        price: "€4,000+",
        features: [
          "تطوير تطبيقات ويب كاملة",
          "واجهة خلفية Spring Boot + واجهة أمامية React",
          "تصميم واجهة مستخدم/تجربة مستخدم متجاوب",
          "تكامل قواعد البيانات",
          "نظام توثيق المستخدمين",
          "لوحة تحكم إدارية",
        ],
      },
      api: {
        title: "تطوير واجهة برمجة التطبيقات",
        price: "€1,800+",
        features: [
          "تطوير REST API مخصصة",
          "تكامل قواعد البيانات (PostgreSQL/MySQL)",
          "توثيق JWT",
          "توثيق API باستخدام Swagger/OpenAPI",
          "تحسين الأداء",
          "جاهز للنشر",
        ],
      },
      website: {
        title: "حزمة موقع ويب تجاري",
        price: "€1,500-€3,000",
        features: [
          "موقع ويب احترافي للمحفظة",
          "نموذج اتصال مع إشعارات البريد الإلكتروني",
          "تصميم متجاوب للأجهزة المحمولة",
          "تحسين أساسي لمحركات البحث",
          "نظام إدارة المحتوى",
          "تكامل الوسائط الاجتماعية",
        ],
      },
      ai: {
        title: "تكامل الذكاء الاصطناعي",
        price: "€3,500+",
        features: [
          "API لمعالجة وتلخيص النصوص",
          "تحليل الصور باستخدام TensorFlow",
          "تكامل روبوتات الدردشة",
          "نشر نماذج التعلم الآلي",
          "لوحات تصور البيانات",
          "حلول ذكاء اصطناعي مخصصة",
        ],
      },
      "data-engineering": {
        title: "هندسة البيانات",
        price: "€4,500+",
        features: [
          "تطوير خطوط بيانات ETL/ELT باستخدام Python",
          "تنسيق تدفقات العمل (Apache Spark & Airflow)",
          "منصات البيانات السحابية (AWS Glue، BigQuery)",
          "متابعة التجارب وإدارة النماذج باستخدام MLflow",
          "ضمان جودة البيانات باستخدام Great Expectations",
          "هندسة Lakehouse (Delta Lake, Iceberg)",
        ],
      },
      maintenance: {
        title: "الصيانة والدعم",
        price: "€500/شهر",
        features: [
          "تحديثات البرمجيات المنتظمة",
          "إصلاح الأخطاء واستكشاف المشكلات",
          "مراقبة الأداء",
          "تحديثات الأمان",
          "صيانة قواعد البيانات",
          "دعم طارئ على مدار الساعة",
        ],
      },
    },
    project: {
      impact: "التأثير:",
      missing: {
        title: "نظام تنبيه الأشخاص المفقودين فول ستاك",
        description:
          "أداة شرطة تم تطويرها باستخدام Spring Boot، SwiftUI، وJetpack Compose، مع إشعارات Firebase، تتبع الموقع الجغرافي، ولوحة تحكم إدارية.",
        duration: "6 أشهر",
        impact:
          "تحسين السلامة العامة من خلال تنبيهات المفقودين السريعة، تقليل وقت استجابة الشرطة بنسبة 40٪، وتحسين مشاركة المجتمع في مبادرات السلامة.",
      },
      banking: {
        title: "نظام مصرفي فول ستاك",
        description:
          "تطبيق مصرفي متكامل مع تتبع البريد الإلكتروني/عنوان IP، دعم العملات المتعددة، معالجة المعاملات، واختبارات شاملة باستخدام Mockito.",
        duration: "6 أشهر",
        impact:
          "تبسيط العمليات المالية من خلال معاملات متعددة العملات وآمنة، تقليل الأنشطة الاحتيالية بنسبة 60٪ بفضل تتبع IP المتقدم، وتحسين رضا العملاء عبر معالجة المعاملات في الوقت الفعلي.",
      },
      ai_text: {
        title: "ملخص نصوص بالذكاء الاصطناعي فول ستاك",
        description:
          "تطبيق متعدد اللغات لتلخيص النصوص، مدعوم بواجهة REST باستخدام Spring Boot مع قدرات متقدمة في معالجة اللغة الطبيعية.",
        duration: "شهرين",
        impact:
          "زيادة كفاءة استهلاك المحتوى بنسبة 70٪، دعم أكثر من 15 لغة للوصول العالمي، وتقليل وقت قراءة المواد البحثية والتعليمية عبر الأتمتة في التلخيص.",
      },
      student: {
        title: "بوابة طلابية فول ستاك",
        description:
          "منصة تعليمية متكاملة تتضمن التحكم في الوصول القائم على الأدوار، نظام الدرجات، تصدير PDF، واختبارات عبر الإنترنت.",
        duration: "4 أشهر",
        impact:
          "تحسين النتائج التعليمية لأكثر من 500 طالب، تقليل العبء الإداري بنسبة 45٪ عبر التقييم والتقارير الآلية، وتعزيز التواصل بين أولياء الأمور والمعلمين من خلال تتبع التقدم في الوقت الفعلي.",
      },
      face_analysis: {
        title: "تحليل الوجه بالذكاء الاصطناعي",
        description:
          "نظام تصنيف صور تم تطويره باستخدام Django وTensorFlow، مع معالجة تلقائية وواجهة رسومية مخصصة.",
        duration: "4 أشهر",
        impact:
          "تحقيق دقة 95٪ في التعرف على الوجوه، تمكين أنظمة الأمان والمصادقة الآلية، وتقديم رؤى قيمة للتحليل النفسي والسلوكي عبر تحليل تعابير الوجه.",
      },
      medical_diagnosis: {
        title: "نظام التشخيص الطبي بالذكاء الاصطناعي",
        description:
          "تطبيق سطح مكتب يعتمد على التعلم الآلي، تم تطويره باستخدام .NET وML.NET، للتنبؤ بالأمراض المحتملة بناءً على الأعراض التي يُدخلها المستخدم. يتضمن إدخال الأعراض بلغة طبيعية، تنبؤات مع درجة ثقة، وواجهة سهلة الاستخدام مبنية على WPF.",
        duration: "شهرين",
        impact:
          "دعم التشخيص الأولي لأكثر من 1000 مستخدم بدقة 88٪، تقليل الزيارات غير الضرورية للمستشفى بنسبة 35٪ عبر تقييم موثوق للأعراض، وتمكين الأفراد من الوصول إلى معلومات صحية لاتخاذ قرارات أفضل.",
      },
      dagster_etl: {
        title: "مشروع Dagster ETL",
        description:
          "خط أنابيب ETL تم بناؤه باستخدام Dagster وDocker وPostgreSQL، يعرض ممارسات حديثة في هندسة البيانات بما في ذلك التنسيق القائم على الأصول، التحقق من جودة البيانات، والجدولة التلقائية.",
        duration: "3 أشهر",
        impact:
          "تنفيذ خط ETL جاهز للإنتاج باستخدام Dagster للتنسيق، وDocker لبيئات نشر متسقة، وPostgreSQL لتخزين بيانات موثوق. يتضمن التحقق التلقائي من البيانات، تتبع تبعيات البيانات (data lineage)، وتنفيذ مهام مجدولة لعمليات بيانات قابلة للتكرار.",
      },
      cybersecurity_threat: {
        title: "منصة عالمية لاستخبارات تهديدات الأمن السيبراني",
        description:
          "منصة هندسة بيانات بمستوى إنتاجي تجمع بيانات الثغرات والاستغلالات والتنبيهات الأمنية العالمية وتتحقق منها وتعالجها وتنمذجها وتتيح البحث فيها وعرضها بصريًا.",
        duration: "منصة هندسة بيانات وذكاء اصطناعي",
        impact:
          "توحّد بيانات التهديدات المتدفقة والدفعية عبر Kafka وSpark وdbt وPostgreSQL، وتوفر تحليلات Metabase ونظام RAG مدعومًا بـ Qdrant مع Grok أو Ollama وتتبع MLflow ومراقبة Prometheus وGrafana.",
      },
      fraud_platform: {
        title: "منصة كشف الاحتيال (Kafka وSpark وDelta Lake وMLflow)",
        description:
          "منصة فورية تجمع بين تدفق Kafka وSpark Structured Streaming وDelta Lake ونموذج Random Forest وتقييم مخاطر هجين قائم على القواعد.",
        duration: "مشروع هندسة بيانات",
        impact:
          "توفر كشفًا بزمن أقل من ثانية، وتدمج القواعد مع احتمالية التعلم الآلي، وتحفظ سجل التنبيهات في Delta Lake، وتقدم معالجة قابلة للتدقيق ومتحملة للأعطال مع مراقبة مباشرة.",
      },
      berlin_estate: {
        title: "خط ETL لعقارات برلين",
        description:
          "خط ETL احترافي قائم على الأحداث يستهلك بيانات عقارات برلين من Kafka، وينظم المعالجة باستخدام Airflow، ويتحقق من الجودة عبر Soda Core، ويحمل البيانات المنسقة إلى PostgreSQL.",
        duration: "مشروع هندسة بيانات",
        impact:
          "يدعم الإدخال الدفعي والمتدفق، وفحوص الجودة الآلية، والتحويلات القابلة لإعادة الاستخدام، والتحميل إلى PostgreSQL، وتصدير CSV نظيف، وتقارير الجودة.",
      },
      manufacturing_analytics: {
        title: "منصة تحليلات التصنيع",
        description:
          "منصة مبنية على Spark لتحليل بيانات المصانع، وكشف الحالات الشاذة لحظيًا، وإصدارات Delta Lake، وتجميع الصيانة التنبؤية، والتحليل المدعوم بالذكاء الاصطناعي.",
        duration: "مشروع هندسة تحليلات",
        impact:
          "تعالج بيانات مستشعرات إنترنت الأشياء عبر خط تحليلي معياري، وتكشف الحالات الشاذة في التدفق، وتقيم مخاطر الآلات باستخدام MLlib، وتنتج مخرجات إدارية وجودية.",
      },
      project_management: {
        title: "ProjectFlow - منصة إدارة المشاريع",
        description:
          "منصة متكاملة لإدارة المشاريع تستخدم Spring AI وتحليلات Kafka وSpring Batch، مع إشعارات ودردشة فورية عبر WebSocket، وتسجيل دخول OAuth2، وتعاون الفرق، وتتبع المهام.",
        duration: "مشروع هندسة برمجيات متكامل",
        impact:
          "تجمع بين التعاون الفوري، وسير العمل المدعوم بالذكاء الاصطناعي، ومعالجة الأنشطة القائمة على الأحداث، والتحليلات اليومية، والوصول الآمن حسب الأدوار، والإدارة المركزية للمشاريع والمهام والفرق والتقويم.",
      },
      bakehouse_dashboard: {
        title: "لوحة تحليلات Bakehouse",
        description:
          "حل تحليلي على Databricks يستخدم Delta Live Tables وبنية الميدالية لمعالجة بيانات المبيعات والمراجعات وتشغيل لوحة AI/BI تفاعلية.",
        duration: "مشروع لوحة تحليلات",
        impact:
          "يؤتمت طبقات Bronze وSilver وGold، ويفرض توقعات جودة البيانات، ويصنف مشاعر العملاء، ويعرض أداء المنتجات والمدن.",
      },
      fraud_detection: {
        title: "نظام كشف الاحتيال (Kafka)",
        description:
          "نظام كشف احتيال يعمل في الوقت الحقيقي مبني على Apache Kafka، يدعم تنسيقي رسائل (Avro + JSON)، ومعالجة تدفقات بحالة (Stateful Processing)، وواجهة مراقبة متقدمة عبر الطرفية.",
        duration: "3 أشهر",
        impact:
          "تحقيق كشف احتيال بزمن استجابة أقل من ثانية باستخدام محرك قواعد مكوّن من 5 طبقات، تقليل الإنذارات الكاذبة عبر تحليل ديناميكي لملفات المستخدمين، وضمان التوافق الكامل مع متطلبات التدقيق من خلال تسجيل JSONL آلي مع تدوير يومي.",
      },
      view: "عرض المشروع",
    },
    contact: {
      info: "معلومات الاتصال",
      location: "برلين، ألمانيا",
      video: "فيديو عني",
      phone: "+49 163 9769764",
      pitch:
        "هل تبني منصة بيانات، أو تطوّر خطوط معالجة البيانات، أو تبحث عن مهندس بيانات؟ أرسل السياق والقيود والنتيجة المطلوبة، وسأرد عليك بخطوة تالية واضحة.",
      response_label: "مدة الرد",
      response_time: "عادةً خلال 24–48 ساعة",
      response_location: "برلين · CET/CEST · متاح لفرص هندسة البيانات",
    },
    form: {
      name: "اسمك",
      email: "بريدك الإلكتروني",
      subject: "الموضوع",
      message: "رسالتك",
      submit: "إرسال الرسالة",
    },
    footer: {
      copyright: "جميع الحقوق محفوظة محمود نجمة © 2026",
    },
    thank_you: {
      title: "شكرًا",
      heading: "شكرًا لك!",
      message: "تم إرسال رسالتك بنجاح. سأتواصل معك قريبًا.",
      back: "العودة إلى الصفحة الرئيسية",
    },
    validation: {
      validEmail: "عنوان بريد إلكتروني صالح",
      invalidEmail: "يرجى إدخال عنوان بريد إلكتروني صحيح",
      disposableEmail: "يرجى استخدام عنوان بريد إلكتروني دائم",
      domainNotExist: "نطاق البريد الإلكتروني غير موجود",
      emailTooLong: "عنوان البريد الإلكتروني طويل جدًا",
      useMajorProvider:
        "يرجى استخدام مزود بريد إلكتروني رئيسي مثل Gmail أو Outlook أو Yahoo",
    },
    // weather: {
    //     loading: "جاري تحميل الطقس...",
    //     unavailable: "الطقس غير متاح",
    //     unknown: "غير معروف",
    //     unknown_location: "موقع غير معروف",
    //     demo: "عرض حي",
    //     fallback: "عرض طقس برلين"
    // }
  },
  he: {
    title: "מחמוד נג'מה | הנדסת נתונים & מפתח Full-Stack",
    ops: {
      brand: "מהנדס נתונים ואנליסט נתונים",
      status: "זמין להזדמנויות חדשות",
      nav: {
        profile: "פרופיל",
        lab: "מעבדת נתונים",
        projects: "פרויקטים",
        connect: "יצירת קשר",
      },
      hero: {
        kicker: "מהנדס נתונים ואנליסט נתונים",
        portfolio: "תיק עבודות / 2026",
        statement: "אני מתכנן את התשתית שמאחורי ההחלטות.",
        capabilities: "אצווה. סטרימינג. אנליטיקה. ייצור.",
      },
      lab: {
        eyebrow: "תצוגת הנדסה חיה",
        title: "מעבדת בינת נתונים",
        intro:
          "תמונה חזותית של הדרך שבה אני חושב על מערכות נתונים: תפוקה, אמינות, השהיה, איכות נתונים ותנועת המידע מהמקור להחלטה.",
        live: "חי",
        throughput: {
          label: "תפוקת צינור הנתונים",
          title: "אירועי סטרימינג",
          current: "קצב נוכחי",
          events: "אירועים / דקה",
          peak: "שיא",
          backpressure: "לחץ חוזר",
          healthy: "תקין",
        },
        quality: {
          label: "שערי איכות",
          title: "כיסוי אימות",
          pass_rate: "שיעור הצלחה",
          schema: "בדיקות סכמה",
          nulls: "אילוצי null",
          freshness: "SLA רעננות",
        },
        latency: {
          label: "השהיית עיבוד",
          title: "P95 לפי שכבה",
          ingest: "קליטה",
          transform: "טרנספורמציה",
          quality: "איכות",
          serve: "הגשה",
          sla: "כל השלבים בתוך ה-SLA",
        },
        lineage: {
          label: "שושלת נתונים",
          title: "מהמקור להחלטה",
          nodes: "6 צמתים פעילים",
          source: "מקור",
          apis: "ממשקי API",
          json_cdc: "JSON · CDC",
          stream: "זרם",
          kafka: "Kafka",
          events: "אירועים",
          compute: "חישוב",
          spark: "Spark",
          transform: "טרנספורמציה",
          storage: "אחסון",
          delta: "Delta",
          medallion: "Medallion",
          quality: "איכות",
          soda: "Soda",
          validate: "אימות",
          consume: "צריכה",
          bi_ml: "BI / ML",
          decisions: "החלטות",
        },
      },
    },
    name: {
      first: "מחמוד",
      last: "נג'מה",
    },
    languages: {
      en: "אנגלית",
      de: "גרמנית",
      pl: "פולנית",
      fr: "צרפתית",
      tr: "טורקית",
      ar: "ערבית",
      ru: "רוסית",
      he: "עברית",
    },
    nav: {
      about: "אודות",
      projects: "פרויקטים",
      services: "שירותים",
      contact: "יצירת קשר",
    },
    weather: {
      loading: "מזג האוויר נטען...",
      unknown: "לא ידוע",
      unknown_location: "מיקום לא ידוע",
      unavailable: "מזג האוויר אינו זמין",
    },
    cookie: {
      title: "אנו משתמשים בקובצי Cookie",
      message:
        'אתר זה משתמש בקובצי Cookie כדי לשפר את חוויית הגלישה ולהציג תוכן מותאם אישית. בלחיצה על „אישור” הנך מסכים לשימוש בהם. מידע נוסף זמין ב<a href="/privacy-policy.html">מדיניות הפרטיות</a>.',
      policy: "מדיניות פרטיות",
      accept: "אישור",
      decline: "דחייה",
    },
    architecture: {
      reference: "ארכיטקטורת ייחוס",
      illustrative: "המחשה בלבד — לא טלמטריה בזמן אמת",
      ingest: {
        label: "01 / קליטה",
        title: "Kafka",
        description: "זרמי אירועים",
      },
      process: {
        label: "02 / עיבוד",
        title: "Spark",
        description: "חישוב מבוזר",
      },
      store: {
        label: "03 / אחסון",
        title: "Delta Lake",
        description: "נתונים מהימנים",
      },
      serve: {
        label: "04 / הגשה",
        title: "אנליטיקה",
        description: "שכבת קבלת החלטות",
      },
    },
    projects_intro:
      "מערכות נבחרות עם ארכיטקטורה, פרטי מימוש, תוצאות וקוד מקור. הפרויקטים הם ההוכחה — לא לוחות מחוונים מדומים.",
    explore: "גלו עוד",
    section: {
      about: "אודות",
      services: "שירותים ומחירים",
      projects: "פרויקטים נבחרים",
      contact: "צור קשר",
    },
    about: {
      description:
        "מהנדס נתונים ואנליסט נתונים עם ניסיון מעשי בבניית תהליכי ETL/ELT, עיבוד אצווה ובזמן אמת, ארכיטקטורות Lakehouse ניתנות להרחבה והכנת נתונים לניתוח באמצעות Python, SQL, Apache Spark, Kafka, Airflow, Delta Lake וטכנולוגיות ענן. השלים את תוכנית Data Engineer Python של DCI בהיקף 1,000 יחידות לימוד ואת הקורס Basisanwendung Datenanalyse (IHK) בהצטיינות במבחן הכשירות. בעל ניסיון באיכות נתונים, ממשל נתונים, ניתוח סטטיסטי, הכנת נתונים, שאילתות מסדי נתונים, ניתוח בסיוע AI ופיתוח Backend עם Java ו-Spring Boot.",
      education: "השכלה",
    },
    education: {
      java: {
        title: "מפתח Java",
        details:
          "- יסודות תכנות, מתודולוגיות Agile<br>- Java: OOP, Streams, Concurrency, Maven, Gradle, Testing<br>- מסדי נתונים: JDBC, SQL מתקדם<br>- Frameworks: Spring Boot, Hibernate, Spring Security<br>- REST APIs ו-Cloud: AWS, GCP",
      },
      it_specialist: {
        title: "מומחה IT לפיתוח אפליקציות",
        details:
          "- OOP עם Java SE, C# (.NET), Python, JavaScript, PHP<br>- פיתוח web ומסדי נתונים, מערכות Linux<br>- ניהול פרויקטי IT, תהליכים עסקיים<br>- מתמטיקה ו-MS Office לתהליכי IT<br>- אנגלית טכנית, כישורי תקשורת",
      },
      "data-engineering": {
        title: "מהנדס נתונים ב-Python",
        details:
          "- 1,000 יחידות לימוד ב-DCI Digital Career Institute<br>- זרמי נתונים ותזמור: Apache Airflow, תזמון/retries, ניטור והתראות, Kafka, עיבוד אצווה וזרימה, Apache Spark<br>- Data Lakes ומערכות streaming: lakehouse, Delta Lake, Apache Iceberg, התפתחות סכמות, חלוקה למחיצות, ניהול גרסאות, Databricks<br>- איכות נתונים, ממשל וניטור: בדיקות איכות אוטומטיות, כללי ולידציה, Data Governance, Data Lineage, ניטור, פרטיות והרשאות גישה<br>- Machine Learning ל-Data Engineers: feature engineering, הכנת נתוני אימון, ML pipelines, MLflow, פריסת מודלים וניטור data drift<br>- מיומנויות מקצועיות: פיתוח עצמי, יצירתיות, חדשנות ותרבות עבודה",
      },
      "data-analysis": {
        title: "יסודות ניתוח נתונים (IHK)",
        details:
          "- קורס תעודה של IHK בהיקף 50 שעות<br>- מבחן הכשירות הושלם בהצלחה ובהצטיינות<br>- יסודות ניתוח נתונים והבנת נתונים<br>- איסוף, הכנה ושימוש בנתונים<br>- מבוא לניתוח נתונים סטטיסטי<br>- הטמעת ניתוח נתונים ותרבות נתונים בארגון<br>- טכניקות וכלים לניתוח נתונים<br>- ניתוח בסיוע AI ושאילתות מסדי נתונים<br>- מודול מעשי לניתוח נתונים",
      },
      toggle: "הצג פרטים",
      toggleHide: "הסתר פרטים",
    },
    skills: {
      title: "כישורים טכניים",
      languages: "שפות תכנות",
      frameworks: "Frameworks",
      tools: "כלים ופלטפורמות",
      ai: "AI ולמידת מכונה",
      "data-analytics": "ניתוח נתונים",
      "data-engineering": "Data Engineering",
    },
    tech: {
      database: "מסד נתונים",
      java: "Java",
      python: "Python",
      csharp: "C#",
      javascript: "JavaScript",
      sql: "SQL",
      spring: "Spring Boot",
      swiftui: "SwiftUI",
      jetpack: "Jetpack Compose",
      firebase: "Firebase",
      integration: "בדיקות אינטגרציה",
      mockito: "Mockito",
      react: "React",
      rest_api: "REST API",
      ai: "בינה מלאכותית",
      nlp: "עיבוד שפה טבעית",
      django: "Django",
      role_auth: "אימות מבוסס תפקידים",
      pdf_export: "ייצוא PDF",
      ui_validation: "אימות ממשק משתמש",
      tensorflow: "TensorFlow",
      computer_vision: "ראייה ממוחשבת",
      html5: "HTML5",
      css: "CSS",
      postgresql: "PostgreSQL",
      mysql: "MySQL",
      canvas: "Canvas",
      frontend: "Frontend",
      dotnet: ".NET",
      aws: "AWS",
      gcp: "GCP",
      docker: "Docker",
      git: "Git",
      ml: "למידת מכונה",
      cv: "ראייה ממוחשבת",
      "python-ai": "ספריות Python ל-AI",
      machine_learning: "למידת מכונה",
      swift: "Swift",
      mlnet: "ML.NET",
      wpf: "WPF",
      hibernate: "Hibernate",
      websocket: "WebSocket",
      spark: "Apache Spark",
      airflow: "Apache Airflow",
      kafka: "Apache Kafka",
      mlflow: "MLflow",
      dbt: "dbt",
      "great-expectations": "Great Expectations",
      "delta-lake": "Delta Lake",

      avro: "Avro",
      schema_registry: "רישום סכמות",
      docker_compose: "Docker Compose",
      rich_ui: "ממשק עשיר",
      stateful_processing: "עיבוד מבוסס מצב",
      real_time_streaming: "סטרימינג בזמן אמת",
      pytest: "Pytest",

      dagster: "Dagster",
      pandas: "Pandas",
      sqlalchemy: "SQLAlchemy",
      etl: "ETL",
      data_pipeline: "צינור נתונים",
    },
    title: {
      ai: "מפתח בינה מלאכותית ולמידת מכונה",
      "java-backend": "מפתח JAVA",
      "full-stack": "מפתח FULL-STACK",
      "data-analytics": "ניתוח נתונים",
      "data-engineering": "Data Engineering",
    },
    services: {
      subtitle: "שירותי פיתוח מקצועיים המותאמים לצרכי העסק שלך",
      note: "<strong>הערה:</strong> כל המחירים הם הערכות. המחיר הסופי תלוי בהיקף הפרויקט ובדרישות. צור איתי קשר להצעת מחיר מותאמת אישית שתתאים לצרכים הספציפיים שלך.",
      cta: "התחל עכשיו",
      backend: {
        title: "פיתוח Backend",
        price: "€2,500+",
        features: [
          "פיתוח REST API עם Spring Boot",
          "עיצוב ואופטימיזציה של מסדי נתונים",
          "יישום אימות ואבטחה",
          "ארכיטקטורת microservices",
          "תיעוד ובדיקות API",
          "פריסה לפלטפורמות cloud",
        ],
      },
      fullstack: {
        title: "פיתוח Full-Stack",
        price: "€4,000+",
        features: [
          "פיתוח אפליקציות web מלאות",
          "Backend Spring Boot + frontend React",
          "עיצוב UI/UX רספונסיבי",
          "אינטגרציה עם מסד נתונים",
          "מערכת אימות משתמשים",
          "לוח בקרה מנהלים",
        ],
      },
      api: {
        title: "פיתוח API",
        price: "€1,800+",
        features: [
          "פיתוח REST API מותאם אישית",
          "אינטגרציה עם מסד נתונים (PostgreSQL/MySQL)",
          "אימות JWT",
          "תיעוד API עם Swagger/OpenAPI",
          "אופטימיזציית ביצועים",
          "מוכן לפריסה",
        ],
      },
      website: {
        title: "חבילת אתר עסקי",
        price: "€1,500-€3,000",
        features: [
          "אתר תיק עבודות מקצועי",
          "טופס יצירת קשר עם התראות אימייל",
          "עיצוב רספונסיבי לנייד",
          "אופטימיזציית SEO בסיסית",
          "מערכת ניהול תוכן",
          "אינטגרציה עם מדיה חברתית",
        ],
      },
      ai: {
        title: "אינטגרציית AI",
        price: "€3,500+",
        features: [
          "APIs לעיבוד/סיכום טקסט",
          "ניתוח תמונות עם TensorFlow",
          "אינטגרציית צ'אטבוטים",
          "פריסת מודלי למידת מכונה",
          "לוחות מחוונים להצגת נתונים",
          "פתרונות AI מותאמים אישית",
        ],
      },
      "data-engineering": {
        title: "Data Engineering",
        price: "€4,500+",
        features: [
          "פיתוח ETL/ELT pipelines עם Python",
          "ניהול זרימות עבודה (Apache Spark & Airflow)",
          "פלטפורמות נתונים בענן (AWS Glue, BigQuery)",
          "מעקב מודלים וניהול ניסויים עם MLflow",
          "בקרת איכות נתונים עם Great Expectations",
          "Data Lakehouse Engineering (Delta Lake, Iceberg)",
        ],
      },
      maintenance: {
        title: "תחזוקה ותמיכה",
        price: "€500/חודש",
        features: [
          "עדכוני תוכנה סדירים",
          "תיקון באגים ופתרון תקלות",
          "ניטור ביצועים",
          "עדכוני אבטחה",
          "תחזוקת מסד נתונים",
          "תמיכה דחופה 24/7",
        ],
      },
    },
    project: {
      cybersecurity_threat: {
        title: "פלטפורמה גלובלית למודיעין איומי סייבר",
        description:
          "פלטפורמת הנדסת נתונים ברמת ייצור שאוספת, מאמתת, מעבדת, ממדלת, מחפשת וממחישה מידע גלובלי על חולשות, ניצולים והתראות אבטחה.",
        duration: "פלטפורמת הנדסת נתונים ובינה מלאכותית",
        impact:
          "מאחדת נתוני איומים זורמים ואצוות באמצעות Kafka, Spark, dbt ו-PostgreSQL, ומספקת ניתוחי Metabase, ‏RAG מבוסס Qdrant עם Grok או Ollama, מעקב MLflow וניטור Prometheus/Grafana.",
      },
      fraud_platform: {
        title: "פלטפורמת זיהוי הונאות בזמן אמת",
        description:
          "פלטפורמת נתונים מקצה לקצה לזיהוי הונאות באמצעות Kafka, Spark Structured Streaming, Delta Lake ו-MLflow.",
        impact:
          "מאפשרת עיבוד אירועים בזמן אמת, יצירת מאפיינים אמינים ומעקב מלא אחר ניסויי למידת המכונה.",
        duration: "פרויקט הנדסת נתונים",
      },
      berlin_estate: {
        title: "צינור נתונים לנדל״ן בברלין",
        description:
          "צינור ETL מתוזמר באמצעות Airflow ו-Kafka, עם בדיקות איכות נתונים ב-Soda Core ואחסון ב-PostgreSQL.",
        impact:
          "מספק קליטת נתונים אוטומטית, בדיקות איכות עקביות ונתונים נקיים לניתוח שוק הנדל״ן.",
        duration: "פרויקט הנדסת נתונים",
      },
      manufacturing_analytics: {
        title: "פלטפורמת אנליטיקה לייצור",
        description:
          "פלטפורמת Spark ו-Delta Lake לעיבוד נתוני ייצור באצווה ובזרימה, כולל MLlib ועוזר אנליטי מבוסס AI.",
        impact:
          "משפרת את הנראות התפעולית, מזהה דפוסים בתהליכי הייצור ותומכת בהחלטות מבוססות נתונים.",
        duration: "פרויקט הנדסת נתונים",
      },
      project_management: {
        title: "פלטפורמת ניהול פרויקטים",
        description:
          "מערכת Full-Stack עם Spring Boot, React, Kafka, Spring Batch, WebSocket, OAuth2 ו-MySQL.",
        impact:
          "מרכזת תכנון, שיתוף פעולה ועדכונים בזמן אמת בארכיטקטורה מודולרית ומוכנה לייצור.",
        duration: "פרויקט Full-Stack",
      },
      bakehouse_dashboard: {
        title: "לוח אנליטיקה למאפייה",
        description:
          "פתרון Databricks המשתמש ב-Delta Live Tables ובארכיטקטורת Medallion לעיבוד נתוני מכירות וביקורות.",
        impact:
          "מספק מדדי ביצוע אמינים ולוח AI/BI אינטראקטיבי לקבלת החלטות עסקיות מהירה יותר.",
        duration: "פרויקט אנליטיקה",
      },
      impact: "השפעה:",
      missing: {
        title: "מערכת התראות לאנשים נעדרים Full Stack",
        description:
          "כלי משטרתי שפותח באמצעות Spring Boot, ‏SwiftUI ו-Jetpack Compose, כולל התראות Firebase, מעקב מיקום ופאנל ניהול.",
        duration: "6 חודשים",
        impact:
          "שיפור הבטיחות הציבורית באמצעות התראות מהירות על נעדרים, קיצור זמן התגובה של המשטרה ב-40% והגברת מעורבות הקהילה ביוזמות בטיחות.",
      },
      banking: {
        title: "מערכת בנקאית Full Stack",
        description:
          "אפליקציה בנקאית מלאה עם מעקב אימייל/IP, תמיכה בריבוי מטבעות, עיבוד טרנזקציות ובדיקות מקיפות עם Mockito.",
        duration: "6 חודשים",
        impact:
          "ייעול פעולות פיננסיות עם טרנזקציות מרובות מטבעות מאובטחות, הפחתת הונאות ב-60% באמצעות מעקב IP מתקדם ושיפור שביעות רצון הלקוחות באמצעות עיבוד בזמן אמת.",
      },
      ai_text: {
        title: "מסכם טקסטים ב-AI Full Stack",
        description:
          "אפליקציה רב-לשונית לסיכום טקסטים, מבוססת REST API של Spring Boot עם יכולות מתקדמות של עיבוד שפה טבעית.",
        duration: "חודשיים",
        impact:
          "הגדלת יעילות צריכת תוכן ב-70%, תמיכה ביותר מ-15 שפות ונגישות גלובלית, וקיצור זמן קריאה באמצעות סיכום אוטומטי.",
      },
      student: {
        title: "פורטל סטודנטים Full Stack",
        description:
          "פלטפורמה חינוכית מלאה עם בקרת גישה מבוססת תפקידים, מערכת ציונים, ייצוא PDF ומבחנים מקוונים.",
        duration: "4 חודשים",
        impact:
          "שיפור הישגים לימודיים עבור מעל 500 סטודנטים, הפחתת עומס אדמיניסטרטיבי ב-45% ושיפור התקשורת בין הורים למורים עם מעקב בזמן אמת.",
      },
      face_analysis: {
        title: "ניתוח פנים באמצעות AI",
        description:
          "מערכת סיווג תמונות שפותחה עם Django ו-TensorFlow, כולל עיבוד אוטומטי וממשק גרפי מותאם.",
        duration: "4 חודשים",
        impact:
          "דיוק של 95% בזיהוי פנים, אפשרות למערכות אבטחה ואימות אוטומטיות ומתן תובנות לניתוח פסיכולוגי והתנהגותי.",
      },
      medical_diagnosis: {
        title: "מערכת אבחון רפואי מבוססת AI",
        description:
          "אפליקציית דסקטופ מבוססת למידת מכונה עם .NET ו-ML.NET, המנבאת מחלות על בסיס סימפטומים. כוללת קלט בשפה טבעית, חיזוי עם רמת ביטחון וממשק WPF ידידותי.",
        duration: "חודשיים",
        impact:
          "סיוע באבחון ראשוני עבור מעל 1000 משתמשים בדיוק של 88%, הפחתת ביקורים מיותרים בבתי חולים ב-35% והנגשת מידע רפואי לקבלת החלטות טובות יותר.",
      },
      dagster_etl: {
        title: "פרויקט ETL עם Dagster",
        description:
          "Pipeline ETL שנבנה עם Dagster, ‏Docker ו-PostgreSQL, כולל אורקסטרציה מבוססת assets, בדיקות איכות נתונים ותזמון אוטומטי.",
        duration: "3 חודשים",
        impact:
          "הטמעת pipeline מוכן לייצור עם Dagster, שימוש ב-Docker לפריסה עקבית ושילוב PostgreSQL לאחסון אמין. כולל בדיקות נתונים אוטומטיות, מעקב תלות נתונים (data lineage) והרצות מתוזמנות.",
      },
      fraud_detection: {
        title: "מערכת זיהוי הונאות (Kafka)",
        description:
          "מערכת זיהוי הונאות בזמן אמת המבוססת על Apache Kafka, עם תמיכה בהודעות בשני פורמטים (Avro + JSON), עיבוד זרמים מצבי (Stateful Processing) וממשק ניטור מתקדם מבוסס טרמינל.",
        duration: "3 חודשים",
        impact:
          "השגת זיהוי הונאות עם זמן השהיה של פחות משנייה באמצעות מנוע חוקים בן 5 שכבות, הפחתת התראות שווא באמצעות פרופילינג דינמי של משתמשים, והבטחת תאימות מלאה לדרישות ביקורת באמצעות לוגים אוטומטיים בפורמט JSONL עם רוטציה יומית.",
      },
      view: "צפה בפרויקט",
    },

    contact: {
      info: "פרטי יצירת קשר",
      location: "ברלין, גרמניה",
      video: "סרטון עליי",
      phone: "+49 163 9769764",
      pitch:
        "בונים פלטפורמת נתונים, משדרגים צינורות נתונים או מחפשים מהנדס נתונים? שלחו את ההקשר, המגבלות והתוצאה הרצויה, ואחזור אליכם עם צעד הבא ברור.",
      response_label: "זמן תגובה",
      response_time: "בדרך כלל תוך 24–48 שעות",
      response_location: "ברלין · CET/CEST · פתוח להזדמנויות בהנדסת נתונים",
    },

    form: {
      name: "השם שלך",
      email: "האימייל שלך",
      subject: "נושא",
      message: "ההודעה שלך",
      submit: "שלח הודעה",
    },

    footer: {
      copyright: "כל הזכויות שמורות מחמוד נג'מה © 2026",
    },

    thank_you: {
      title: "תודה",
      heading: "תודה לך!",
      message: "ההודעה נשלחה בהצלחה. אחזור אליך בקרוב.",
      back: "חזרה לדף הבית",
    },

    validation: {
      validEmail: "כתובת אימייל תקינה",
      invalidEmail: "אנא הזן כתובת אימייל נכונה",
      disposableEmail: "אנא השתמש באימייל קבוע",
      domainNotExist: "דומיין האימייל לא קיים",
      emailTooLong: "כתובת האימייל ארוכה מדי",
      useMajorProvider: "אנא השתמש ב-Gmail, Outlook או Yahoo",
    },
    // weather: {
    // loading: "טוען מזג אוויר...",
    // unavailable: "מזג אוויר לא זמין",
    // unknown: "לא ידוע",
    // unknown_location: "מיקום לא ידוע",
    // demo: "הדגמה חיה",
    // fallback: "מציג מזג אוויר בברלין"
    // }
  },
};

const cvSkillsTranslations = {
  en: {
    "data-analytics": "Data Analytics",
    "processing-streaming": "Processing & Streaming",
    orchestration: "Orchestration",
    "programming-backend": "Programming & Backend",
    "databases-cloud": "Databases & Cloud",
    "devops-quality": "DevOps & Quality",
    items: {
      "data-analysis-fundamentals": "Data analysis fundamentals",
      "data-preparation": "Data preparation",
      "statistical-analysis": "Statistical analysis",
      "database-querying": "Database querying",
      "ai-assisted-analysis": "AI-assisted analysis",
      "data-culture": "Data culture",
      "batch-streaming": "Batch and streaming pipelines",
      "data-modelling": "Data modelling",
      "data-lakes": "Data lakes",
      "lakehouse-architecture": "Lakehouse architecture",
      "data-quality": "Data quality",
      "scheduled-workflows": "Scheduled workflows",
      "pipeline-monitoring": "Pipeline monitoring",
      "advanced-sql": "Advanced SQL",
      "query-optimization": "Query optimization",
    },
  },
  de: {
    "data-analytics": "Datenanalyse",
    "processing-streaming": "Verarbeitung & Streaming",
    orchestration: "Orchestrierung",
    "programming-backend": "Programmierung & Backend",
    "databases-cloud": "Datenbanken & Cloud",
    "devops-quality": "DevOps & Qualität",
    items: {
      "data-analysis-fundamentals": "Grundlagen der Datenanalyse",
      "data-preparation": "Datenaufbereitung",
      "statistical-analysis": "Statistische Datenanalyse",
      "database-querying": "Datenbankabfragen",
      "ai-assisted-analysis": "KI-gestützte Analyse",
      "data-culture": "Datenkultur",
      "batch-streaming": "Batch- und Streaming-Pipelines",
      "data-modelling": "Datenmodellierung",
      "data-lakes": "Data Lakes",
      "lakehouse-architecture": "Lakehouse-Architektur",
      "data-quality": "Datenqualität",
      "scheduled-workflows": "Geplante Workflows",
      "pipeline-monitoring": "Pipeline-Überwachung",
      "advanced-sql": "Fortgeschrittenes SQL",
      "query-optimization": "Abfrageoptimierung",
    },
  },
  pl: {
    "data-analytics": "Analityka danych",
    "processing-streaming": "Przetwarzanie i streaming",
    orchestration: "Orkiestracja",
    "programming-backend": "Programowanie i backend",
    "databases-cloud": "Bazy danych i chmura",
    "devops-quality": "DevOps i jakość",
    items: {
      "data-analysis-fundamentals": "Podstawy analizy danych",
      "data-preparation": "Przygotowanie danych",
      "statistical-analysis": "Analiza statystyczna",
      "database-querying": "Zapytania do baz danych",
      "ai-assisted-analysis": "Analiza wspierana przez AI",
      "data-culture": "Kultura danych",
      "batch-streaming": "Potoki wsadowe i strumieniowe",
      "data-modelling": "Modelowanie danych",
      "data-lakes": "Jeziora danych",
      "lakehouse-architecture": "Architektura lakehouse",
      "data-quality": "Jakość danych",
      "scheduled-workflows": "Harmonogramowane przepływy pracy",
      "pipeline-monitoring": "Monitorowanie potoków",
      "advanced-sql": "Zaawansowany SQL",
      "query-optimization": "Optymalizacja zapytań",
    },
  },
  fr: {
    "data-analytics": "Analyse de données",
    "processing-streaming": "Traitement et streaming",
    orchestration: "Orchestration",
    "programming-backend": "Programmation et backend",
    "databases-cloud": "Bases de données et cloud",
    "devops-quality": "DevOps et qualité",
    items: {
      "data-analysis-fundamentals": "Fondamentaux de l’analyse de données",
      "data-preparation": "Préparation des données",
      "statistical-analysis": "Analyse statistique",
      "database-querying": "Requêtes de bases de données",
      "ai-assisted-analysis": "Analyse assistée par IA",
      "data-culture": "Culture des données",
      "batch-streaming": "Pipelines batch et streaming",
      "data-modelling": "Modélisation des données",
      "data-lakes": "Lacs de données",
      "lakehouse-architecture": "Architecture lakehouse",
      "data-quality": "Qualité des données",
      "scheduled-workflows": "Workflows planifiés",
      "pipeline-monitoring": "Surveillance des pipelines",
      "advanced-sql": "SQL avancé",
      "query-optimization": "Optimisation des requêtes",
    },
  },
  tr: {
    "data-analytics": "Veri Analitiği",
    "processing-streaming": "İşleme ve Akış",
    orchestration: "Orkestrasyon",
    "programming-backend": "Programlama ve Backend",
    "databases-cloud": "Veritabanları ve Bulut",
    "devops-quality": "DevOps ve Kalite",
    items: {
      "data-analysis-fundamentals": "Veri analizi temelleri",
      "data-preparation": "Veri hazırlama",
      "statistical-analysis": "İstatistiksel analiz",
      "database-querying": "Veritabanı sorgulama",
      "ai-assisted-analysis": "Yapay zekâ destekli analiz",
      "data-culture": "Veri kültürü",
      "batch-streaming": "Toplu ve akış veri hatları",
      "data-modelling": "Veri modelleme",
      "data-lakes": "Veri gölleri",
      "lakehouse-architecture": "Lakehouse mimarisi",
      "data-quality": "Veri kalitesi",
      "scheduled-workflows": "Zamanlanmış iş akışları",
      "pipeline-monitoring": "Veri hattı izleme",
      "advanced-sql": "İleri düzey SQL",
      "query-optimization": "Sorgu optimizasyonu",
    },
  },
  ru: {
    "data-analytics": "Аналитика данных",
    "processing-streaming": "Обработка и потоковые данные",
    orchestration: "Оркестрация",
    "programming-backend": "Программирование и бэкенд",
    "databases-cloud": "Базы данных и облако",
    "devops-quality": "DevOps и качество",
    items: {
      "data-analysis-fundamentals": "Основы анализа данных",
      "data-preparation": "Подготовка данных",
      "statistical-analysis": "Статистический анализ",
      "database-querying": "Запросы к базам данных",
      "ai-assisted-analysis": "Анализ с поддержкой ИИ",
      "data-culture": "Культура данных",
      "batch-streaming": "Пакетные и потоковые конвейеры",
      "data-modelling": "Моделирование данных",
      "data-lakes": "Озёра данных",
      "lakehouse-architecture": "Архитектура Lakehouse",
      "data-quality": "Качество данных",
      "scheduled-workflows": "Запланированные рабочие процессы",
      "pipeline-monitoring": "Мониторинг конвейеров",
      "advanced-sql": "Продвинутый SQL",
      "query-optimization": "Оптимизация запросов",
    },
  },
  ar: {
    "data-analytics": "تحليل البيانات",
    "processing-streaming": "المعالجة والتدفق",
    orchestration: "التنسيق",
    "programming-backend": "البرمجة والواجهة الخلفية",
    "databases-cloud": "قواعد البيانات والسحابة",
    "devops-quality": "DevOps والجودة",
    items: {
      "data-analysis-fundamentals": "أساسيات تحليل البيانات",
      "data-preparation": "تجهيز البيانات",
      "statistical-analysis": "التحليل الإحصائي",
      "database-querying": "استعلام قواعد البيانات",
      "ai-assisted-analysis": "التحليل المدعوم بالذكاء الاصطناعي",
      "data-culture": "ثقافة البيانات",
      "batch-streaming": "خطوط البيانات الدفعية والمتدفقة",
      "data-modelling": "نمذجة البيانات",
      "data-lakes": "بحيرات البيانات",
      "lakehouse-architecture": "معمارية Lakehouse",
      "data-quality": "جودة البيانات",
      "scheduled-workflows": "سير العمل المجدول",
      "pipeline-monitoring": "مراقبة خطوط البيانات",
      "advanced-sql": "SQL المتقدم",
      "query-optimization": "تحسين الاستعلامات",
    },
  },
  he: {
    "data-analytics": "ניתוח נתונים",
    "processing-streaming": "עיבוד והזרמה",
    orchestration: "תזמור",
    "programming-backend": "תכנות וצד שרת",
    "databases-cloud": "מסדי נתונים וענן",
    "devops-quality": "DevOps ואיכות",
    items: {
      "data-analysis-fundamentals": "יסודות ניתוח נתונים",
      "data-preparation": "הכנת נתונים",
      "statistical-analysis": "ניתוח סטטיסטי",
      "database-querying": "שאילתות מסדי נתונים",
      "ai-assisted-analysis": "ניתוח בסיוע AI",
      "data-culture": "תרבות נתונים",
      "batch-streaming": "צינורות אצווה והזרמה",
      "data-modelling": "מידול נתונים",
      "data-lakes": "אגמי נתונים",
      "lakehouse-architecture": "ארכיטקטורת Lakehouse",
      "data-quality": "איכות נתונים",
      "scheduled-workflows": "תהליכי עבודה מתוזמנים",
      "pipeline-monitoring": "ניטור צינורות נתונים",
      "advanced-sql": "SQL מתקדם",
      "query-optimization": "אופטימיזציית שאילתות",
    },
  },
};

Object.entries(cvSkillsTranslations).forEach(([lang, skillLabels]) => {
  Object.assign(translations[lang].skills, skillLabels);
});

const pageTitles = {
  en: "Mahmoud Najmeh | Data Engineer & Data Analyst",
  de: "Mahmoud Najmeh | Data Engineer & Datenanalyst",
  pl: "Mahmoud Najmeh | Inżynier Danych i Analityk Danych",
  fr: "Mahmoud Najmeh | Ingénieur Data & Analyste de Données",
  tr: "Mahmoud Najmeh | Veri Mühendisi & Veri Analisti",
  ru: "Махмуд Наджмех | Инженер данных и Аналитик данных",
  ar: "محمود نجمة | مهندس بيانات ومحلل بيانات",
  he: "מחמוד נג'מה | מהנדס נתונים ואנליסט נתונים",
};

/**
 * Applies a locale atomically across text, accessible labels, form state, and
 * document direction so partially translated UI states cannot be rendered.
 *
 * @param {string} lang
 */
function updateContent(lang) {
  if (!translations[lang]) {
    console.warn(`Invalid language: ${lang}. Defaulting to 'en'.`);
    lang = "en";
  }

  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.reset();
  }

  const validationMessage = document.getElementById("email-validation");
  if (validationMessage) {
    validationMessage.textContent = "";
    validationMessage.className = "validation-message";
  }

  const submitBtn = document.getElementById("submit-btn");
  if (submitBtn) {
    submitBtn.disabled = false;
  }

  console.log(`Updating content to language: ${lang}`);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.title = pageTitles[lang] || pageTitles.en;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");

    if (key.startsWith("weather.")) {
      console.warn(`Skipping missing weather translation: ${key}`);
      return;
    }

    const keys = key.split(".");
    let value = translations[lang];
    for (const k of keys) {
      if (!value || !value[k]) {
        console.warn(
          `Translation missing for key: ${key} in language: ${lang}`,
        );
        value = null;
        break;
      }
      value = value[k];
    }
    if (value) element.innerHTML = value;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.getAttribute("data-i18n-placeholder");
    const keys = key.split(".");
    let value = translations[lang];
    for (const k of keys) {
      if (!value || !value[k]) break;
      value = value[k];
    }
    if (value) element.placeholder = value;
  });

  document.querySelectorAll("[data-i18n-title]").forEach((element) => {
    const key = element.getAttribute("data-i18n-title");
    const keys = key.split(".");
    let value = translations[lang];
    for (const k of keys) {
      if (!value || !value[k]) break;
      value = value[k];
    }
    if (value) element.title = value;
  });

  document.querySelectorAll(".toggle-details").forEach((button) => {
    const details = button.nextElementSibling;
    const isHidden = details.style.display === "none" || !details.style.display;
    button.textContent = isHidden
      ? translations[lang].education.toggle
      : lang === "ar"
        ? "إخفاء التفاصيل"
        : lang === "pl"
          ? "Ukryj szczegóły"
          : lang === "fr"
            ? "Masquer les détails"
            : lang === "tr"
              ? "Detayları Gizle"
              : lang === "ru"
                ? "Скрыть детали"
                : lang === "he"
                  ? "הסתר פרטים"
                  : "Details ausblenden";
  });

  document.querySelectorAll(".section-indicator").forEach((indicator) => {
    const sectionId = indicator.getAttribute("data-section");
    indicator.querySelector("span").textContent =
      translations[lang].section[sectionId] || sectionId;
  });

  const languageSelect = document.getElementById("language-select");
  if (languageSelect && translations[lang]?.languages) {
    Array.from(languageSelect.options).forEach((option) => {
      const langCode = option.value;
      if (translations[lang].languages[langCode]) {
        option.textContent = translations[lang].languages[langCode];
      }
    });
  }
}

function getSupportedLanguage(browserLang) {
  const langMap = {
    en: "en",
    "en-US": "en",
    "en-GB": "en",
    de: "de",
    "de-DE": "de",
    "de-AT": "de",
    "de-CH": "de",
    "de-LI": "de",
    "de-LU": "de",
    "de-BE": "de",
    pl: "pl",
    "pl-PL": "pl",
    fr: "fr",
    "fr-FR": "fr",
    tr: "tr",
    "tr-TR": "tr",
    ar: "ar",
    "ar-SA": "ar",
    "ar-EG": "ar",
    ru: "ru",
    "ru-RU": "ru",
    he: "he",
    "he-IL": "he",
  };

  const primaryLang = browserLang.split("-")[0];
  const supportedLang = langMap[browserLang] || langMap[primaryLang] || "en";
  console.log(`Browser language: ${browserLang}, mapped to: ${supportedLang}`);
  return supportedLang;
}

async function getCountryCode() {
  if (
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1"
  ) {
    console.log("Local development - skipping geolocation");
    return null;
  }

  const services = [
    {
      url: "https://ipapi.co/json/",
      parser: (data) => data.country_code,
    },
    {
      url: "https://api.country.is/",
      parser: (data) => data.country,
    },
  ];

  for (const service of services) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);
      const response = await fetch(service.url, {
        method: "GET",
        headers: { Accept: "application/json" },
        referrerPolicy: "no-referrer",
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      const rawCountryCode = service.parser(data);
      const countryCode =
        typeof rawCountryCode === "string"
          ? rawCountryCode.trim().toUpperCase()
          : "";
      if (/^[A-Z]{2}$/.test(countryCode)) {
        console.log(
          `Geolocation API (${service.url}) returned country code: ${countryCode}`,
        );
        return countryCode;
      }
    } catch (error) {
      console.warn(`Geolocation service ${service.url} failed:`, error);
      continue;
    }
  }

  console.error("All geolocation services failed");
  return null;
}

function getLanguageFromCountry(countryCode) {
  const countryLangMap = {
    DE: "de",
    AT: "de",
    CH: "de",
    LI: "de",
    LU: "de",
    BE: "de",
    PL: "pl",
    FR: "fr",
    TR: "tr",
    RU: "ru",
    SA: "ar",
    EG: "ar",
    JO: "ar",
    LB: "ar",
    QA: "ar",
    AE: "ar",
    BH: "ar",
    KW: "ar",
    OM: "ar",
    YE: "ar",
    SY: "ar",
    IQ: "ar",
    PS: "ar",
    MA: "ar",
    DZ: "ar",
    TN: "ar",
    LY: "ar",
    SD: "ar",
    SO: "ar",
    IL: "he",
  };

  const lang = countryLangMap[countryCode] || "en";
  console.log(`Country code: ${countryCode}, mapped to language: ${lang}`);
  return lang;
}

function getCountryName(countryCode) {
  const countryNames = {
    DE: "Germany",
    AT: "Austria",
    CH: "Switzerland",
    LI: "Liechtenstein",
    LU: "Luxembourg",
    BE: "Belgium",
    PL: "Poland",
    FR: "France",
    TR: "Turkey",
    RU: "Russia",
    SA: "Saudi Arabia",
    EG: "Egypt",
    JO: "Jordan",
    LB: "Lebanon",
    QA: "Qatar",
    AE: "UAE",
    BH: "Bahrain",
    KW: "Kuwait",
    OM: "Oman",
    YE: "Yemen",
    SY: "Syria",
    IQ: "Iraq",
    PS: "Palestine",
    MA: "Morocco",
    DZ: "Algeria",
    TN: "Tunisia",
    LY: "Libya",
    SD: "Sudan",
    SO: "Somalia",
    IL: "Israel",
    GB: "United Kingdom",
    US: "United States",
    CA: "Canada",
    AU: "Australia",
    JP: "Japan",
    CN: "China",
    IN: "India",
    BR: "Brazil",
    MX: "Mexico",
    ES: "Spain",
    IT: "Italy",
    PT: "Portugal",
    NL: "Netherlands",
    SE: "Sweden",
    NO: "Norway",
    DK: "Denmark",
    FI: "Finland",
    IE: "Ireland",
    NZ: "New Zealand",
  };
  return countryNames[countryCode] || countryCode;
}

function getUrlParameter(name) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(name);
}

function showLanguageSuggestion(suggestedLang, currentLang, countryCode) {
  if (document.getElementById("lang-suggestion-popup")) return;

  const langNames = {
    en: "English",
    de: "German",
    pl: "Polish",
    fr: "French",
    tr: "Turkish",
    ru: "Russian",
    ar: "Arabic",
    he: "Hebrew",
  };

  const countryName = getCountryName(countryCode);
  const suggestedLanguageName = langNames[suggestedLang] || "English";
  const currentLanguageName = langNames[currentLang] || "English";

  const popup = document.createElement("div");
  popup.id = "lang-suggestion-popup";
  popup.innerHTML = `
        <div style="position: fixed; bottom: 20px; right: 20px; background: white; border-radius: 12px; 
                    box-shadow: 0 10px 40px rgba(0,0,0,0.2); padding: 20px; z-index: 10000; 
                    max-width: 350px; animation: slideIn 0.3s ease; font-family: system-ui, -apple-system, sans-serif;">
            <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
                <span style="font-size: 24px;">🌍</span>
                <h3 style="margin: 0; font-size: 18px; color: #1a202c;">Location Detected</h3>
            </div>
            <p style="margin: 0 0 16px 0; color: #4a5568; line-height: 1.5;">
                You're currently in ${countryName}. The local language is ${suggestedLanguageName}. 
                Would you like to switch to ${suggestedLanguageName}?
            </p>
            <div style="display: flex; gap: 12px; justify-content: flex-end;">
                <button id="lang-keep" style="padding: 8px 16px; background: #e2e8f0; border: none; 
                        border-radius: 6px; cursor: pointer; font-weight: 500; color: #1a202c;">
                    Keep ${currentLanguageName}
                </button>
                <button id="lang-switch" style="padding: 8px 16px; background: #4299e1; color: white; 
                        border: none; border-radius: 6px; cursor: pointer; font-weight: 500;">
                    Switch to ${suggestedLanguageName}
                </button>
            </div>
        </div>
        <style>
            @keyframes slideIn {
                from {
                    opacity: 0;
                    transform: translateX(100%);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
            @media (max-width: 640px) {
                #lang-suggestion-popup > div {
                    left: 20px;
                    right: 20px;
                    bottom: 20px;
                    max-width: none;
                }
            }
        </style>
    `;

  document.body.appendChild(popup);

  document.getElementById("lang-keep").onclick = async () => {
    localStorage.setItem("language_declined_" + suggestedLang, "true");
    localStorage.setItem("last_detected_country", countryCode);
    popup.remove();
  };

  document.getElementById("lang-switch").onclick = async () => {
    localStorage.setItem("language", suggestedLang);
    localStorage.setItem("last_detected_country", countryCode);
    localStorage.removeItem("language_declined_" + suggestedLang);

    updateContent(suggestedLang);

    const languageSelect = document.getElementById("language-select");
    if (languageSelect) languageSelect.value = suggestedLang;

    const newUrl = new URL(window.location);
    newUrl.searchParams.set("lang", suggestedLang);
    window.history.replaceState({}, "", newUrl);

    popup.remove();
  };
}

async function getCurrentLanguage() {
  const urlLang = getUrlParameter("lang");
  if (
    urlLang &&
    ["en", "de", "pl", "fr", "tr", "ar", "ru", "he"].includes(urlLang)
  ) {
    console.log(`Language from URL: ${urlLang}`);
    localStorage.setItem("language", urlLang);
    const countryCode = await getCountryCode();
    if (countryCode) localStorage.setItem("last_detected_country", countryCode);
    return urlLang;
  }

  const countryCode = await getCountryCode();
  console.log(`📍 Current country code: ${countryCode}`);

  let detectedLang = "en";
  if (countryCode) {
    detectedLang = getLanguageFromCountry(countryCode);
    console.log(`🗣️ Country ${countryCode} → Language: ${detectedLang}`);
  } else {
    detectedLang = getSupportedLanguage(
      navigator.language || navigator.userLanguage,
    );
    console.log(
      `🌐 Geolocation failed, using browser language: ${detectedLang}`,
    );
  }

  const storedLang = localStorage.getItem("language");
  const lastDetectedCountry = localStorage.getItem("last_detected_country");

  console.log(`💾 Saved preference: ${storedLang || "none"}`);
  console.log(`📍 Last detected country: ${lastDetectedCountry || "none"}`);

  if (!storedLang) {
    console.log(`✨ First visit - using detected language: ${detectedLang}`);
    localStorage.setItem("language", detectedLang);
    if (countryCode) localStorage.setItem("last_detected_country", countryCode);
    return detectedLang;
  }

  const declinedKey = `language_declined_${detectedLang}`;
  const userDeclined = localStorage.getItem(declinedKey) === "true";
  console.log(`🚫 User declined ${detectedLang}? ${userDeclined}`);

  if (
    countryCode &&
    lastDetectedCountry &&
    lastDetectedCountry !== countryCode &&
    !userDeclined &&
    storedLang !== detectedLang
  ) {
    console.log(`🔄 LOCATION CHANGED: ${lastDetectedCountry} → ${countryCode}`);
    console.log(`🔄 LANGUAGE CHANGE: ${storedLang} → ${detectedLang}`);
    window.pendingLanguageSuggestion = {
      suggestedLang: detectedLang,
      currentLang: storedLang,
      countryCode: countryCode,
    };
    return storedLang;
  }

  if (countryCode && lastDetectedCountry !== countryCode) {
    console.log(
      `📝 Updating stored country: ${lastDetectedCountry} → ${countryCode}`,
    );
    localStorage.setItem("last_detected_country", countryCode);
  }

  console.log(`✅ Using saved preference: ${storedLang}`);
  return storedLang;
}

function updateBackToHomeLinks(lang) {
  const backToHomeLinks = document.querySelectorAll(
    'a[href="index.html"], a[href*="index.html"]',
  );
  backToHomeLinks.forEach((link) => {
    if (link.getAttribute("id") !== "language-select") {
      link.href = `index.html?lang=${lang}`;
    }
  });
}

async function showLanguageNotification() {
  const urlLang = getUrlParameter("lang");
  const storedLang = localStorage.getItem("language");
  const detectedLang = await getCurrentLanguage();

  const langNames = {
    en: "English",
    de: "German",
    pl: "Polish",
    fr: "French",
    tr: "Turkish",
    ru: "Russian",
    ar: "Arabic",
    he: "Hebrew",
  };

  const isFirstVisit = !localStorage.getItem("has_interacted");
  if (!urlLang && !storedLang && isFirstVisit) {
    const notification = document.getElementById("language-notification");
    const notificationText = document.getElementById("lang-notification-text");

    const languageName = langNames[detectedLang] || "English";
    notificationText.textContent = `🌐 Website language set to ${languageName}. You can change it anytime.`;
    notification.style.display = "block";

    const closeBtn = document.getElementById("close-notification");
    if (closeBtn) {
      closeBtn.onclick = () => {
        notification.style.display = "none";
        localStorage.setItem("has_interacted", "true");
      };
    }

    setTimeout(() => {
      if (notification) notification.style.display = "none";
    }, 5000);
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  const languageSelect = document.getElementById("language-select");
  if (!languageSelect) {
    console.error("Language select element not found");
    return;
  }

  if (!localStorage.getItem("has_interacted")) {
    localStorage.setItem("has_interacted", "true");
  }

  const selectedLang = await getCurrentLanguage();

  console.log(`🎯 Setting language to: ${selectedLang}`);
  languageSelect.value = selectedLang;
  updateContent(selectedLang);

  updateBackToHomeLinks(selectedLang);

  if (window.pendingLanguageSuggestion) {
    setTimeout(() => {
      showLanguageSuggestion(
        window.pendingLanguageSuggestion.suggestedLang,
        window.pendingLanguageSuggestion.currentLang,
        window.pendingLanguageSuggestion.countryCode,
      );
      delete window.pendingLanguageSuggestion;
    }, 1000);
  } else {
    await showLanguageNotification();
  }

  languageSelect.addEventListener("change", async (e) => {
    const lang = e.target.value;
    if (["en", "de", "pl", "fr", "tr", "ar", "ru", "he"].includes(lang)) {
      const languageToggle = languageSelect.closest(".language-toggle");
      if (languageToggle) {
        languageToggle.classList.remove("is-switching");
        void languageToggle.offsetWidth;
        languageToggle.classList.add("is-switching");
        window.setTimeout(
          () => languageToggle.classList.remove("is-switching"),
          720,
        );
      }

      console.log(`🖱️ Manual language selection: ${lang}`);
      localStorage.setItem("language", lang);

      const languages = ["en", "de", "pl", "fr", "tr", "ru", "ar", "he"];
      languages.forEach((l) => {
        if (l !== lang) {
          localStorage.removeItem(`language_declined_${l}`);
        }
      });

      const countryCode = await getCountryCode();
      if (countryCode)
        localStorage.setItem("last_detected_country", countryCode);

      updateContent(lang);

      const newUrl = new URL(window.location);
      newUrl.searchParams.set("lang", lang);
      window.history.replaceState({}, "", newUrl);

      updateBackToHomeLinks(lang);

      const notification = document.getElementById("language-notification");
      if (notification) notification.style.display = "none";

      const popup = document.getElementById("lang-suggestion-popup");
      if (popup) popup.remove();
    } else {
      console.warn(`Invalid language selected: ${lang}`);
    }
  });
});
