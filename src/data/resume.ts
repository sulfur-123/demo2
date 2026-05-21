export type Skill = {
  name: string;
  proficiencyNote: string;
};

export type SkillCategory = {
  name: string;
  description: string;
  skills: Skill[];
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  highlights: string[];
};

export type Project = {
  name: string;
  description: string;
  technologies: string[];
};

export const profile = {
  name: "Gadam Munisricharan",
  title: "Machine Learning Engineer & Data Scientist",
  yearsOfExperience: 6,
  location: "Nalagandla, Hyderabad, 500016",
};

export const summary =
  "Machine Learning Engineer and Data Scientist with 6 years of experience building, training, and deploying machine learning models in real-world environments. Skilled in translating business problems into scalable ML and data science solutions. Proficient in supervised/unsupervised learning, feature engineering, model evaluation, deployment, and monitoring. Experienced in leveraging generative AI and agentic AI technologies to deliver innovative solutions. Adept at working in cross-functional teams and agile environments.";

export const contact = {
  email: "munisricharan@gmail.com",
  phone: "+91 9944583575",
  location: "Nalagandla, Hyderabad, 500016",
};

export const experience: Experience[] = [
  {
    role: "AI ML Engineer",
    company: "Fission Labs",
    period: "May 2025 – Present",
    highlights: [
      "Designed an AI-driven Product Carbon Footprint system to process diverse DOM formats and compute total carbon emissions for sustainability reporting.",
      "Developed ChemAdvisor, an intelligent document-processing solution that extracts chemical entities from PDFs and unstructured sources using NLP.",
      "Built robust data pipelines for unstructured documents with high accuracy in extraction, transformation, and downstream analysis.",
      "Deployed ML models and end-to-end pipelines on Azure Virtual Machines for scalable, secure production environments.",
      "Optimized model workflows to reduce processing time for large-scale document handling.",
      "Collaborated with cross-functional teams to integrate solutions for sustainability tracking and chemical compliance management.",
    ],
  },
  {
    role: "Machine Learning Engineer (Gen AI, Agentic AI)",
    company: "Softmatic Technologies",
    period: "Apr 2024 – May 2025",
    highlights: [
      "Designed and deployed predictive models using scikit-learn and XGBoost for customer churn and demand forecasting (20% increase in retention).",
      "Built deep learning models with TensorFlow and PyTorch for NLP and image classification tasks.",
      "Developed and fine-tuned LLMs (GPT-3, LLaMA) for summarization, Q&A bots, and custom text generation.",
      "Led a team of 3 on a GenAI-powered document search tool using vector embeddings and FAISS, improving knowledge retrieval by 70%.",
      "Created end-to-end data pipelines using Airflow, SQL, and Pandas; deployed models via Docker, Flask, and AWS Beanstalk, EC2, ECR.",
      "Collaborated with PMs, engineers, and UX in Agile sprints to prototype and deliver ML solutions rapidly.",
    ],
  },
  {
    role: "Developer and Data Scientist",
    company: "Loyalty Methods",
    period: "Jul 2022 – Apr 2024",
    highlights: [
      "Designed and implemented ML models using scikit-learn and XGBoost for churn prediction and demand forecasting.",
      "Optimized model performance through feature engineering and cross-validation for actionable insights.",
      "Developed and maintained scalable web applications using Java and Spring Framework (Spring Boot, Spring MVC).",
    ],
  },
  {
    role: "Java Developer",
    company: "Minfy Technologies",
    period: "Jul 2019 – Dec 2021",
    highlights: [
      "Built scalable web apps using Java, Spring Boot, and Spring MVC with clean architecture and modular design.",
      "Created RESTful APIs, integrated databases via JPA/Hibernate, and improved system performance and stability.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Electrical and Electronics Engineering",
  university: "SASTRA University",
  period: "2015 – 2019",
};

export const projects: Project[] = [
  {
    name: "Product Carbon Footprint (PCF)",
    description:
      "AI-driven system to process diverse DOM file formats, standardize structure, and compute total carbon emissions for sustainability reporting using GenAI.",
    technologies: ["Python", "GenAI", "NLP", "Azure", "Document Processing"],
  },
  {
    name: "ChemAdvisor",
    description:
      "Intelligent document-processing solution that extracts and identifies chemical entities from large volumes of PDFs and unstructured input using NLP and GenAI.",
    technologies: ["Python", "NLP", "GenAI", "PDF Processing", "Azure"],
  },
  {
    name: "GenAI Customer Support Chatbot",
    description:
      "LLM-powered customer support chatbot using completion APIs for automated, context-aware responses.",
    technologies: ["OpenAI", "LLM", "LangChain", "Python"],
  },
  {
    name: "Chest X-Ray Image Classifier",
    description:
      "Deep learning CNN model for medical image classification on chest X-ray datasets.",
    technologies: ["TensorFlow", "PyTorch", "CNN", "Computer Vision"],
  },
  {
    name: "Churn Prediction Dashboard",
    description:
      "ML analytics dashboard combining scikit-learn/XGBoost models with visualization for churn prediction and business insights.",
    technologies: ["scikit-learn", "XGBoost", "SQL", "Power BI", "Python"],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    name: "Programming",
    description:
      "Core languages used across ML pipelines, backend services, and data workflows in production environments.",
    skills: [
      {
        name: "Python",
        proficiencyNote:
          "Primary language for ML model development, NLP pipelines, GenAI apps, and data processing.",
      },
      {
        name: "SQL",
        proficiencyNote:
          "Used for feature engineering, analytics queries, and ETL in Airflow and production data pipelines.",
      },
      {
        name: "Java",
        proficiencyNote:
          "Built scalable web applications with Spring Boot, REST APIs, and JPA/Hibernate integrations.",
      },
    ],
  },
  {
    name: "ML / AI",
    description:
      "End-to-end machine learning from classical models to deep learning for NLP and computer vision.",
    skills: [
      {
        name: "scikit-learn",
        proficiencyNote:
          "Churn prediction, demand forecasting, and feature engineering with cross-validation.",
      },
      {
        name: "TensorFlow",
        proficiencyNote:
          "Deep learning models for NLP and image classification in production workflows.",
      },
      {
        name: "PyTorch",
        proficiencyNote:
          "Neural networks for NLP tasks and CNN-based image classification projects.",
      },
      {
        name: "XGBoost",
        proficiencyNote:
          "Gradient boosting for predictive analytics with measurable retention improvements.",
      },
      {
        name: "Hugging Face",
        proficiencyNote:
          "Pre-trained transformers and model hubs for NLP and fine-tuning workflows.",
      },
      {
        name: "OpenAI",
        proficiencyNote:
          "LLM integration for summarization, Q&A bots, and custom text generation applications.",
      },
    ],
  },
  {
    name: "MLOps",
    description:
      "Tools for experiment tracking, pipeline orchestration, and CI/CD for reproducible ML systems.",
    skills: [
      {
        name: "MLflow",
        proficiencyNote: "Experiment tracking and model registry for reproducible ML workflows.",
      },
      {
        name: "DVC",
        proficiencyNote: "Data and model versioning for collaborative ML projects.",
      },
      {
        name: "SageMaker",
        proficiencyNote: "Managed training and deployment on AWS for production ML models.",
      },
      {
        name: "DagsHub",
        proficiencyNote: "Collaborative ML project hosting with Git-based data and model management.",
      },
      {
        name: "Airflow",
        proficiencyNote:
          "Orchestrated end-to-end data pipelines for ETL and model deployment automation.",
      },
      {
        name: "GitHub Actions",
        proficiencyNote: "CI/CD automation for ML pipeline testing and deployment workflows.",
      },
      {
        name: "Azure Machine Learning",
        proficiencyNote: "Cloud ML workspace for training, deployment, and monitoring on Azure.",
      },
    ],
  },
  {
    name: "Deployment",
    description:
      "Serving ML models and APIs in containerized, cloud-native production environments.",
    skills: [
      {
        name: "Flask",
        proficiencyNote: "REST APIs for model inference deployed on AWS Beanstalk and EC2.",
      },
      {
        name: "FastAPI",
        proficiencyNote: "High-performance async APIs for ML microservices and inference endpoints.",
      },
      {
        name: "Docker",
        proficiencyNote:
          "Containerized ML applications for consistent deployment across AWS and Azure.",
      },
      {
        name: "AWS EC2 / S3",
        proficiencyNote: "Compute and object storage for model hosting and data lake workloads.",
      },
      {
        name: "Elastic Beanstalk",
        proficiencyNote: "Managed deployment of Flask-based ML services on AWS.",
      },
      {
        name: "AWS ECR",
        proficiencyNote: "Container image registry for Docker-based ML deployments.",
      },
      {
        name: "Azure Virtual Machines",
        proficiencyNote: "Deployed ML models and pipelines for scalable production workloads.",
      },
      {
        name: "Azure Kubernetes Service (AKS)",
        proficiencyNote: "Orchestrated containerized ML services at scale on Azure.",
      },
      {
        name: "Azure App Service",
        proficiencyNote: "Hosted web-facing ML and API applications on managed Azure infrastructure.",
      },
    ],
  },
  {
    name: "Data",
    description:
      "Data manipulation, analytics, and cloud data platforms for large-scale ML workloads.",
    skills: [
      {
        name: "Pandas",
        proficiencyNote: "Data wrangling, feature engineering, and pipeline transformations.",
      },
      {
        name: "NumPy",
        proficiencyNote: "Numerical computing foundation for ML preprocessing and model inputs.",
      },
      {
        name: "Azure Data Lake",
        proficiencyNote: "Scalable storage for unstructured and structured ML training data.",
      },
      {
        name: "Azure Synapse Analytics",
        proficiencyNote: "Enterprise analytics and SQL-based data integration for ML pipelines.",
      },
    ],
  },
  {
    name: "Visualization",
    description:
      "Communicating model insights and business metrics through charts and dashboards.",
    skills: [
      {
        name: "Matplotlib",
        proficiencyNote: "Custom plots for model evaluation and exploratory data analysis.",
      },
      {
        name: "Seaborn",
        proficiencyNote: "Statistical visualizations for feature analysis and model diagnostics.",
      },
      {
        name: "Power BI",
        proficiencyNote: "Business dashboards including churn prediction analytics.",
      },
      {
        name: "Azure Power BI Embedded",
        proficiencyNote: "Embedded analytics in cloud applications for stakeholder reporting.",
      },
    ],
  },
  {
    name: "DevOps",
    description:
      "Version control, containerization, and cloud CI/CD for reliable ML delivery.",
    skills: [
      {
        name: "Docker",
        proficiencyNote: "Standardized ML runtime environments across dev and production.",
      },
      {
        name: "Git",
        proficiencyNote: "Source control and collaboration for ML codebases and pipelines.",
      },
      {
        name: "AWS",
        proficiencyNote: "Cloud infrastructure for model deployment, storage, and compute.",
      },
      {
        name: "Streamlit",
        proficiencyNote: "Rapid prototyping of ML demos and internal analytics tools.",
      },
      {
        name: "Azure DevOps",
        proficiencyNote: "Project management and repository hosting for ML teams.",
      },
      {
        name: "Azure Pipelines",
        proficiencyNote: "Automated build and release pipelines for ML applications.",
      },
    ],
  },
  {
    name: "NLP / GenAI",
    description:
      "Large language models, embeddings, and Azure cognitive services for intelligent document and text solutions.",
    skills: [
      {
        name: "GPT",
        proficiencyNote: "Fine-tuned and prompted for summarization, Q&A, and text generation.",
      },
      {
        name: "BERT",
        proficiencyNote: "Transformer-based NLP for entity extraction and text understanding.",
      },
      {
        name: "LangChain",
        proficiencyNote: "Orchestration chains for LLM apps, RAG, and agent workflows.",
      },
      {
        name: "FAISS",
        proficiencyNote:
          "Vector search for GenAI document retrieval with 70% improved knowledge access.",
      },
      {
        name: "Transformers",
        proficiencyNote: "Hugging Face ecosystem for NLP model fine-tuning and inference.",
      },
      {
        name: "Azure OpenAI Service",
        proficiencyNote: "Enterprise LLM APIs for production GenAI applications on Azure.",
      },
      {
        name: "Azure Cognitive Search",
        proficiencyNote: "Hybrid search and indexing for document intelligence systems.",
      },
      {
        name: "Azure Cognitive Services",
        proficiencyNote:
          "Text Analytics, Vision, and Speech APIs for multimodal AI solutions.",
      },
    ],
  },
  {
    name: "Agentic AI",
    description:
      "Autonomous and multi-agent systems for complex task orchestration and intelligent automation.",
    skills: [
      {
        name: "OpenAI Agent SDK",
        proficiencyNote: "Python agents for tool use, planning, and automated ML workflows.",
      },
      {
        name: "CrewAI",
        proficiencyNote: "Multi-agent collaboration for decomposed complex AI tasks.",
      },
      {
        name: "Azure AI Agent Service",
        proficiencyNote:
          "Preview Azure service for building and deploying enterprise AI agents.",
      },
    ],
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#technologies", label: "Technologies" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
] as const;
