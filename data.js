window.PORTFOLIO_DATA = {
  profile: {
    firstName: "Yamini",
    lastName: "Singh",
    fullName: "Yamini Singh",
    role: "AI / ML Engineer & GenAI Developer",
    shortBio:
      "M.Tech CSE candidate at Thapar Institute ('26) building multilingual retrieval systems, Document AI pipelines, and enterprise LLM agents. Published IGI Global co-author with hands-on R&D experience at STMicroelectronics and CSIR.",
    longBio: [
      "I am an AI/ML Engineer and GenAI Developer pursuing my M.Tech in Computer Science and Engineering at Thapar Institute of Engineering & Technology, Patiala (2026), after earning my B.Tech in CSE (Health Informatics) from VIT Bhopal (2024).",
      "Across internships at STMicroelectronics, CSIR Chandigarh, and Afame Technologies, I have shipped production-minded solutions spanning enterprise text-to-SQL agents, medical imaging deep learning, GANs, and real-time assistive IoT computer vision.",
      "I love turning research ideas into practical, measurable tools — from zero-LLM cross-lingual legal search across 11 Indian languages to two-stage OCR + Gemini metadata extraction pipelines."
    ],
    location: "Faridabad, India",
    phone: "+91 8383087822",
    email: "yamini.singh2208@gmail.com",
    photo: "assets/yamini-profile.jpg",
    resumeUrl: "assets/Yamini_Singh_Resume.pdf",
    socials: {
      linkedin: "https://www.linkedin.com/in/yaminisingh0603",
      github: "https://github.com/yamica0603",
      paper:
        "https://www.igi-global.com/chapter/ai-powered-assistive-solution-for-navigation-of-visually-impaired-persons/401738"
    },
    stats: [
      { value: "3", label: "Internships" },
      { value: "9", label: "AI & ML Projects" },
      { value: "1", label: "IGI Global Chapter" },
      { value: "2", label: "Innovation Awards" }
    ]
  },

  experience: [
    {
      id: "stmicro",
      role: "Project Trainee",
      company: "STMicroelectronics",
      period: "Jul '25 – Jul '26",
      badge: "Enterprise GenAI & Backend",
      highlights: [
        "Developed an enterprise-grade text-to-SQL analytics agent using LangChain and OpenAI GPT-3, enabling non-technical stakeholders to query complex HR databases in natural language.",
        "Supported internal HR Leave application maintenance using Java (LIOTHRO-X framework), JDBC, HTML, CSS, JavaScript, XML, and REST APIs while resolving security checkpoints on the People-Services eLeave platform.",
        "Assisted in data migration from legacy PeopleSoft systems to Oracle HCM Cloud, supporting data extraction, transformation, validation, and HDL file preparation."
      ],
      tags: ["LangChain", "OpenAI GPT-3", "Text-to-SQL", "Java", "REST APIs", "Oracle HCM", "JDBC"]
    },
    {
      id: "afame",
      role: "Machine Learning Engineer",
      company: "Afame Technologies",
      period: "Apr '24 – May '24",
      badge: "79% Test Accuracy",
      highlights: [
        "Developed a binary classification neural network in Keras to predict customer churn from usage and demographic data, achieving 79% test accuracy and evaluating with precision, recall, and F1-score.",
        "Used Pandas for data preprocessing and Matplotlib / Seaborn for exploratory visualization and feature insights."
      ],
      tags: ["Keras", "Neural Networks", "Pandas", "Matplotlib", "Seaborn", "Classification"]
    },
    {
      id: "csir",
      role: "ML Research Trainee",
      company: "Council of Scientific and Industrial Research (CSIR), Chandigarh",
      period: "Jul '23 – Dec '23",
      badge: "88% Knee OA • 2.8s LLM Bot",
      highlights: [
        "Conducted applied deep learning research in computer vision using PyTorch and TensorFlow for medical image analysis and synthetic image generation.",
        "Developed Generative Adversarial Networks (GANs) for synthetic image generation and optimized training routines to improve output quality.",
        "Built deep learning models for Knee Osteoarthritis prediction from X-ray imaging datasets, improving model performance to 88%.",
        "Built an LLM-based chatbot with 2.8-second response time alongside a PyTorch-powered core model for Knee OA X-ray prediction."
      ],
      tags: ["PyTorch", "TensorFlow", "GANs", "Computer Vision", "LLMs", "Medical Imaging"]
    }
  ],

  education: [
    {
      degree: "M.Tech, Computer Science and Engineering",
      institution: "Thapar Institute of Engineering & Technology, Patiala",
      year: "2026",
      focus: "Graduate research & applied AI/ML engineering"
    },
    {
      degree: "B.Tech, Computer Science and Engineering (Health Informatics)",
      institution: "Vellore Institute of Technology, Bhopal",
      year: "2024",
      focus: "Health informatics, computer vision & assistive IoT"
    }
  ],

  skills: [
    {
      category: "GenAI & Vector DBs",
      icon: "sparkles",
      level: "Core Focus",
      summary: "Agentic workflows, dense retrieval, and structured document extraction",
      items: ["LLMs", "RAG", "LangChain", "LangGraph", "DataStax Astra DB", "Prompt Engineering", "Document AI"]
    },
    {
      category: "AI & Machine Learning",
      icon: "brain",
      level: "Core Focus",
      summary: "Deep learning for vision, generative models, and transfer learning",
      items: [
        "Machine Learning",
        "Deep Learning",
        "PyTorch",
        "TensorFlow",
        "CNNs",
        "GANs",
        "Transformers",
        "Transfer Learning",
        "Model Optimization",
        "Neural Networks"
      ]
    },
    {
      category: "Languages & Backend",
      icon: "code",
      level: "Proficient",
      summary: "APIs, enterprise Java maintenance, SQL querying, and Python pipelines",
      items: ["Python", "SQL", "Java", "REST APIs", "JDBC", "Flask"]
    },
    {
      category: "Frameworks & Libraries",
      icon: "layers",
      level: "Proficient",
      summary: "Rapid prototyping, model training, and interactive AI web apps",
      items: ["Streamlit", "PyTorch", "TensorFlow", "Keras", "Scikit-Learn", "Pandas", "NumPy", "Matplotlib", "OpenCV"]
    },
    {
      category: "Data & Visualization",
      icon: "chart",
      level: "Applied",
      summary: "Cleaning, exploratory analysis, KPI dashboards, and evaluation",
      items: ["Data Cleaning", "EDA", "Power BI", "Matplotlib", "Seaborn", "Plotly"]
    },
    {
      category: "Tools & Platforms",
      icon: "wrench",
      level: "Applied",
      summary: "Version control, cloud deployment, and enterprise HR migration",
      items: ["GitHub", "Oracle HCM", "Hugging Face", "Streamlit Cloud", "Raspberry Pi"]
    }
  ],

  featuredProjects: [
    {
      id: "adhikaarai",
      title: "AdhikaarAI",
      subtitle: "Cross-Lingual Legal & Citizen Rights Navigator",
      tag: "BharatGen Embeddathon 2026 · IIT Bombay",
      category: "GenAI & Agents",
      previewType: "image",
      previewImage: "assets/adhikaarai-preview.jpg",
      metrics: ["92% Recall@1", "100% Recall@3", "0.953 MRR"],
      shortDescription:
        "Zero-LLM multilingual semantic retrieval across 11 Indian languages and Hinglish using 2048-dimensional BharatGen Param 2 embeddings over 450 legal records.",
      highlights: [
        "Designed and orchestrated a zero-LLM multilingual semantic retrieval system supporting Hindi, Tamil, Marathi, Bengali, Telugu, Gujarati, Kannada, Malayalam, Punjabi, Hinglish, and English.",
        "Implemented L2-normalized vector indexing and exact cosine similarity search over 450 statutory rules and court precedents, routing queries across 6 government authorities with out-of-scope filtering.",
        "Evaluated on a 50-query multilingual benchmark achieving 92% Recall@1, 100% Recall@3, and 0.953 MRR; deployed live on Streamlit Community Cloud."
      ],
      tech: ["Python", "NumPy", "Streamlit", "BharatGen Param 2 API", "Hugging Face"],
      links: {
        live: "https://adhikaarai.streamlit.app/",
        github: "https://github.com/yamica0603/AdhikarAI"
      }
    },
    {
      id: "rental-ai",
      title: "Rental Agreement Metadata Extraction",
      subtitle: "End-to-End Two-Stage Document AI Pipeline",
      tag: "Document AI · OCR + LLM",
      category: "GenAI & Agents",
      previewType: "doc-pipeline",
      metrics: ["PaddleOCR", "Gemini 2.5 Flash", "JSON / CSV Export"],
      shortDescription:
        "Modular Document AI web app extracting structured lease metadata from editable DOCX files and scanned images with batch prediction and recall-based evaluation.",
      highlights: [
        "Built a two-stage pipeline combining direct python-docx parsing and PaddleOCR for scanned images (PNG/JPG/JPEG) with Google Gemini 2.5 Flash structured extraction.",
        "Shipped a Streamlit dashboard supporting document upload, metadata visualization, JSON/CSV export, batch prediction, and normalized recall-based evaluation."
      ],
      tech: ["Python", "Streamlit", "PaddleOCR", "Gemini 2.5 Flash", "python-docx", "Pandas", "Prompt Engineering"],
      links: {
        github: "https://github.com/yamica0603/Rental_Agreement_Metadata_Extractor"
      }
    },
    {
      id: "smart-cane",
      title: "Smart Cane for the Blind",
      subtitle: "AI-Powered IoT Object Detection & Navigation",
      tag: "Published with IGI Global (2026)",
      category: "Computer Vision & Health",
      previewType: "vision-iot",
      metrics: ["86.2% Accuracy", "Raspberry Pi", "IGI Global Chapter"],
      shortDescription:
        "Hardware-software assistive cane combining OpenCV object detection, ultrasound distance sensing, and real-time audio feedback for visually impaired users.",
      highlights: [
        "Engineered an AI-powered IoT cane integrating OpenCV object detection, ultrasound sensors, voice navigation, and Raspberry Pi hardware achieving 86.2% accuracy.",
        "Co-authored the peer-reviewed book chapter 'AI Powered Assistive Solution for Navigation of Visually Impaired Persons', published by IGI Global Scientific Publishing (2026)."
      ],
      tech: ["OpenCV", "Python", "Object Detection", "Raspberry Pi", "Ultrasound Sensors"],
      links: {
        github:
          "https://github.com/yamica0603/Smart-cane-for-Blind-AI-Powered-Object-Detection-cane-for-the-Visually-Impaired",
        paper:
          "https://www.igi-global.com/chapter/ai-powered-assistive-solution-for-navigation-of-visually-impaired-persons/401738"
      }
    }
  ],

  moreProjects: [
    {
      id: "langgraph-research",
      title: "LangGraph Multi-Agent Research System",
      subtitle: "Autonomous AI Analyst Panel & Report Synthesizer",
      category: "GenAI & Agents",
      metrics: ["LangGraph", "Human-in-the-Loop", "Tavily Search"],
      shortDescription:
        "Multi-agent research assistant that spawns specialized AI analysts, pauses for human persona approval, runs parallel web interviews, and synthesizes cited Markdown reports.",
      highlights: [
        "Automatically generates a tailored panel of specialized AI analyst personas for any user-supplied research topic.",
        "Incorporates a human-in-the-loop pause to approve or revise analysts before launching parallel virtual interviews backed by Tavily search.",
        "Aggregates interview transcripts and sources into a structured, cited Markdown report."
      ],
      tech: ["LangGraph", "Python", "Tavily", "Multi-Agent Systems", "LLMs"],
      links: {
        github: "https://github.com/yamica0603/LangGraph-Autonomous-Multi-Agent-Research-System"
      }
    },
    {
      id: "knee-oa",
      title: "Knee Osteoarthritis Classification",
      subtitle: "5-Class Radiographic Severity Pipeline (Xception)",
      category: "Computer Vision & Health",
      metrics: ["5 Severity Classes", "Xception Transfer Learning"],
      shortDescription:
        "Deep learning pipeline classifying knee X-ray severity across five osteoarthritis stages using pretrained Xception, custom CNN layers, TensorFlow, and Keras.",
      highlights: [
        "Implements automated radiographic classification across five knee osteoarthritis severity grades.",
        "Combines ImageNet-pretrained Xception transfer learning with customized convolutional heads in TensorFlow and Keras."
      ],
      tech: ["TensorFlow", "Keras", "Xception", "Transfer Learning", "Medical Imaging"],
      links: {
        github: "https://github.com/yamica0603/Knee-OsteoArthritis-Model-Deployment-"
      }
    },
    {
      id: "rag-adventure",
      title: "Choose Your Own Adventure (RAG Game)",
      subtitle: "Interactive LLM Storytelling with Vector Memory",
      category: "GenAI & Agents",
      metrics: ["LangChain", "Astra DB", "RAG"],
      shortDescription:
        "Branching interactive story game powered by Python, LangChain, DataStax Astra DB vector retrieval, and LLMs for persistent narrative context.",
      highlights: [
        "Combines retrieval-augmented generation with DataStax Astra DB to preserve evolving story state and choices.",
        "Demonstrates end-to-end LangChain orchestration for creative conversational workflows."
      ],
      tech: ["Python", "LangChain", "DataStax Astra DB", "RAG", "LLMs"],
      links: {
        github: "https://github.com/yamica0603/Choose-your-own-adventure"
      }
    },
    {
      id: "churn-prediction",
      title: "Customer Churn Prediction",
      subtitle: "Neural Network Retention Classifier",
      category: "Data & ML",
      metrics: ["79% Test Accuracy", "Precision / Recall / F1"],
      shortDescription:
        "End-to-end ML workflow predicting subscription churn from usage behavior and demographics with preprocessing, Keras modeling, and diagnostic visualization.",
      highlights: [
        "Explored and preprocessed customer usage and demographic features in Pandas.",
        "Trained and evaluated a binary neural network classifier tracking precision, recall, F1-score, and test accuracy."
      ],
      tech: ["Python", "Keras", "Pandas", "Matplotlib", "Seaborn"],
      links: {
        github: "https://github.com/yamica0603/Customer_Churn_Prediction"
      }
    },
    {
      id: "ev-analysis",
      title: "Electric Vehicle Dataset Analysis",
      subtitle: "Washington EV Market EDA & Type Prediction",
      category: "Data & ML",
      metrics: ["1997–2024 Kaggle Data", "Interactive Plotly"],
      shortDescription:
        "Comprehensive exploratory data analysis of Washington EV registrations uncovering trends in electric range, MSRP, manufacturers, and predictive EV type modeling.",
      highlights: [
        "Cleaned and transformed multi-year EV records (1997–2024) covering range, make, model year, and base MSRP.",
        "Built clear visual stories using Matplotlib, Seaborn, and Plotly alongside vehicle-type classification models."
      ],
      tech: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly"],
      links: {
        github: "https://github.com/yamica0603/EV-Dataset-Analysis"
      }
    },
    {
      id: "chest-xray",
      title: "Chest X-Ray COVID-19 Detection",
      subtitle: "Medical Imaging Transfer Learning Notebook",
      category: "Computer Vision & Health",
      metrics: ["Transfer Learning", "COVID CXR Dataset"],
      shortDescription:
        "Transfer learning classification model trained on the Kaggle COVID CXR research dataset to distinguish COVID-positive chest radiographs.",
      highlights: [
        "Leveraged pretrained visual feature extractors to accelerate convergence on limited medical imaging data.",
        "Built and documented as an approachable research notebook for clinical AI exploration."
      ],
      tech: ["Python", "Transfer Learning", "Jupyter", "Medical Imaging"],
      links: {
        github: "https://github.com/yamica0603/Chest-X_Ray-detection-using-Transfer-Learning"
      }
    }
  ],

  publicationsAndAwards: [
    {
      type: "Publication",
      year: "2026",
      title: "AI Powered Assistive Solution for Navigation of Visually Impaired Persons",
      detail: "Co-authored book chapter published by IGI Global Scientific Publishing.",
      link: "https://www.igi-global.com/chapter/ai-powered-assistive-solution-for-navigation-of-visually-impaired-persons/401738",
      linkLabel: "Read Chapter"
    },
    {
      type: "Award",
      year: "Hackathon",
      title: "Finalist, Inter ST's Techweek Hackathon",
      detail: "Optimized SoC data transfer algorithms to reduce clock cycles and latency."
    },
    {
      type: "Award",
      year: "2022",
      title: "3rd Place, SIEMENS Healthineers ITTCP",
      detail: "Innovation Think Tank Certification Program winner."
    }
  ],

  certifications: [
    { title: "Claude AI Fluency: Framework & Foundations", issuer: "Anthropic", year: "2026" },
    { title: "Data Visualization and Management", issuer: "Coursera", year: "Verified" },
    { title: "KPMG Data Analytics Virtual Internship", issuer: "Forage", year: "Verified" },
    { title: "AWS Machine Learning Foundations", issuer: "Amazon Web Services", year: "2022" }
  ]
};
