// utils/data/projectsData.js

export const projectsData = [
    {
      id: 1,
      name: "Gomoku AI — Deep Learning Game Agent",
      tools: ["Python", "TensorFlow", "Keras", "CNN", "Data Augmentation"],
      role: "Graduate Project · Syracuse University",
      code: "",
      demo: "",
      description:
        "Trained a Convolutional Neural Network (CNN) on 2022–2024 Gomocup datasets using Python, TensorFlow, and Keras, applying 12× data augmentation and fine-tuning on self-play losses, which improved model generalization and achieved a 97.2% win rate against the Minimax baseline. Designed and deployed a lightweight 5-layer CNN with optimized inference and fallback strategies, reducing decision latency by 40% and eliminating invalid move predictions during real-time gameplay."
    },
    {
      id: 2,
      name: "Serverless Microservices with AWS Lambda",
      tools: ["Java", "AWS Lambda", "DynamoDB", "API Gateway", "Cloud Architecture"],
      role: "Academic Project",
      code: "",
      demo: "",
      description:
        "Built event-driven serverless microservices using Java and AWS Lambda for CRUD operations, reducing server management overhead by 70%. Deployed scalable architecture with AWS API Gateway and DynamoDB, which improved availability and delivered low-latency responses under high traffic."
    },
    {
      id: 3,
      name: "Social Media Web Application",
      role: "Object-Oriented Design · Syracuse University",
      tools: [
        "Python", "Django", "MySQL", "Docker",
        "Flask Microservices", "HTML", "CSS", "JavaScript",
        "OOP", "MVC", "Agile", "Git"
      ],
      code: "",
      demo: "",
      description:
        "Built an enterprise-grade internal social media platform using Django, MySQL, and Docker to enhance document collaboration and knowledge sharing by 45%. Applied OOP principles and MVC architecture, integrating Flask microservices to achieve a 40% improvement in API response time and a 35% increase in query efficiency."
    },
    {
      id: 4,
      name: "Sarcasm Detection (NLP)",
      role: "Applied Natural Language Processing · Syracuse University (Fall 2024)",
      tools: [
        "Python",
        "NLP Preprocessing (tokenization, padding, lemmatization, stopwords)",
        "GloVe Word Embeddings (100d)",
        "LightGBM",
        "RNN / LSTM / GRU",
        "Bidirectional LSTM",
        "BERT (Transformer)",
        "SHAP Explainability",
        "Model Evaluation (Precision/Recall/F1, Confusion Matrix)"
      ],
      code: "",
      demo: "",
      description:
        "Built an end-to-end sarcasm detection pipeline and interactive app using 53,418 labeled news headlines. Cleaned and standardized text (URL/emoji/punctuation removal, normalized spaces, lemmatization, stopword filtering), then benchmarked multiple models (LightGBM, RNN, LSTM, GRU, BiLSTM, BERT), achieving up to 98% test accuracy with BERT and 91% with LSTM/GRU. Delivered an explainable UI that combines Transformer + LSTM predictions and uses SHAP to highlight word-level contributions for transparent, real-time sarcasm classification."
    }
    
    
  ];
  