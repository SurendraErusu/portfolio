# 🚀 Portfolio of Surendra Reddy Erusu

👨‍💻 **Software Engineer | Java Spring Boot | React | iOS (Swift/SwiftUI)**  
A showcase of my professional experience, skills, and projects — built with **Next.js**, **TailwindCSS**, and **React**.

---

# 🎬 Demo

## 🔗 [View Live Portfolio Here](https://surendraerusu.vercel.app)

![](./public/profile-preview.png)

---

# 📑 Table of Contents

- [Sections](#sections)
- [Demo](#demo)
- [Installation](#installation)
- [Getting Started](#getting-started)
- [Usage](#usage)
- [Deployment](#deployment)
- [Packages Used](#packages-used)
- [Credits](#credits)

---

# 📚 Sections

- Hero Section  
- About Me  
- Experience  
- Skills  
- Projects  
- Education  
- Awards & Recognition  
- Contact  

---

# ⚙️ Installation

### 🧰 Prerequisites

Make sure you have the following installed:

- [Git](https://git-scm.com/downloads)
- [Node.js](https://nodejs.org/en/download/)

Verify installation:
```bash
git --version
node --version
🧭 Getting Started
1️⃣ Clone the Repository
bash
Copy code
git clone https://github.com/<YOUR_GITHUB_USERNAME>/portfolio.git
cd portfolio
2️⃣ Install Dependencies
bash
Copy code
npm install
# or
yarn install
3️⃣ Start Local Development Server
bash
Copy code
npm run dev
# or
yarn dev
Then open 👉 http://localhost:3000

🐳 Run Using Docker
Build and Run the App
bash
Copy code
docker-compose up --build
Or Manually Build
bash
Copy code
docker build -t portfolio-app -f Dockerfile.dev .
docker run -p 3000:3000 portfolio-app
Access at: http://localhost:3000

🧩 Usage
⚙️ Environment Variables
Create an .env.local file (use .env.example as reference):

env
Copy code
<<<<<<< HEAD
NEXT_PUBLIC_EMAILJS_SERVICE_ID
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
=======

>>>>>>> e35ee2a (Fix apostrophe issues for Vercel build)
🧠 Customize Personal Data
Edit your data inside:

kotlin
Copy code
utils/data/personal-data.js
Example:

javascript
Copy code
export const personalData = {
  name: "Surendra Reddy Erusu",
  profile: "/profile.jpg",
  designation: "Software Engineer | iOS + Backend",
  description:
    "Hi, I'm Surendra Reddy Erusu — a passionate Software Engineer with 2+ years of experience building scalable backend systems, full stack web applications, and iOS apps. I specialize in Java Spring Boot microservices, React.js, TypeScript, and Swift, and I love designing clean, high-performance solutions.",
  email: "surendrareddy13042000@gmail.com",
  address: "Nashville, TN, USA (Open to relocation)",
  github: "https://github.com/SurendraErusu",
  linkedIn: "https://www.linkedin.com/in/surendraerusu/",
  leetcode: "https://leetcode.com/u/surendrareddy722/",
  resume:
    "https://drive.google.com/file/d/1ErusuSurendra_Resume.pdf/view?usp=sharing",
};
🚀 Deployment
✅ Deploy on Vercel (Recommended)
Visit Vercel

Click New Project

Import your GitHub repository

Go to Settings → Environment Variables

Add all keys from .env.local

Click Deploy

Your portfolio will be live at:

arduino
Copy code
https://surendraerusu.vercel.app
🧾 Packages Used
Package	Purpose
next	React framework
react, react-dom	Core libraries
tailwindcss	Styling
@emailjs/browser	Contact form integration
react-icons	Icons
lottie-react	Animations
axios	HTTP requests
react-toastify	Notifications
sharp	Image optimization
sass	Styling helper
react-google-recaptcha	Contact form security

💡 Troubleshooting
If you see:

kotlin
Copy code
'next' is not recognized as an internal or external command
Run:

bash
Copy code
npm install -g next
Then start again:

bash
Copy code
npm run dev
🧠 Git Commands for Updates
After making local changes:

bash
Copy code
git pull origin main
git add .
git commit -m "Updated portfolio"
git push origin main
Once you push, Vercel auto-deploys your updates 🎉

🏁 Credits
Created by Surendra Reddy Erusu
💼 Software Engineer | Java | iOS | React | AWS | Distributed Systems
📫 LinkedIn · GitHub · LeetCode

“Clean code ✨, scalable systems ⚙️, and continuous learning 📚.”
