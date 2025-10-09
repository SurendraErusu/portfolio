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
      name: "Cuse Alumni Groves — Alumni Networking Platform",
      tools: ["React.js", "Node.js", "AWS Lambda", "PostgreSQL", "API Gateway"],
      role: "Graduate Project · Syracuse University",
      code: "",
      demo: "",
      description:
        "Developed a serverless alumni networking platform for Syracuse University using React.js, Node.js, and AWS Lambda. Implemented alumni profiles, event management, and messaging features with PostgreSQL and AWS API Gateway, enabling scalable, real-time interactions for students and alumni."
    }
  ];
  