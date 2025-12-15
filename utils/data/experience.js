// utils/data/experiences.js

export const experiences = [
  {
    id: 1,
    company: "Infosys",
    role: "Software Engineer",
    duration: "Aug 2021 – Nov 2022",
    location: "Hyderabad, India",
    tools: [
      "Java", "Spring Boot", "PostgreSQL", "Docker", "Kubernetes",
      "Jenkins", "GitHub Actions", "Kafka", "Redis", "System Design"
    ],
    description: [
      "Engineered scalable Java Spring Boot microservices for the EasyPay app, enhancing API performance by 40% and ensuring 99.9% uptime for over 1M monthly users.",
      "Automated CI/CD pipelines with Jenkins and GitHub Actions, containerized deployments using Docker and Kubernetes, and integrated Kafka and Redis to reduce latency by 30% under peak load."
    ],
    image: "/png/infosys.png"
  },
  {
    id: 2,
    title: 'Software Engineer (Apple – EasyPay Project)',
    company: 'Apple',
    duration: '(Dec 2022 – Aug 2023)',
    tools: [
      'Swift', 'SwiftUI', 'UIKit', 'Combine',
      'RxSwift', 'GitHub Actions', 'REST APIs'],
    image: '/png/apple.png',  // add Apple logo in /public/png
    description:
      'Enhanced backend-service integration for the Apple Retail application, improving transaction reliability and reducing crash rates by 35%, which contributed to a 15% increase in customer satisfaction and smoother in-store experiences. Developed and enhanced UI modules using Swift, SwiftUI, UIKit, Combine, and RxSwift, integrating them with backend REST services to boost app responsiveness and accessibility (20% increase in user engagement).'
  },
  {
    id: 3,
    company: "Syracuse University",
    role: "Software Engineer – Research Assistant",
    duration: "May 2024 – Present",
    location: "Syracuse, NY",
    tools: [
      "Python", "TensorFlow", "PyTorch", "Reinforcement Learning",
      "AWS S3", "AWS Lambda", "EC2", "Deep Learning", "MLOps"
    ],
    description: [
      "Developed and optimized deep learning models using Python, TensorFlow, and PyTorch, boosting CNN accuracy by 18% and reducing training time by 25% through RL-based tuning, data augmentation, and model optimization.",
      "Built scalable AI pipelines with AWS S3, Lambda, and EC2 for automated experiment tracking, reproducible evaluation, and collaborative model deployment, supporting internal research publications and open-source AI frameworks."
    ],
    image: "/png/syracuse.png"
  }
  
  
];
