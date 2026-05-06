# 🛠️ FixFirst: The Future of AI-Powered Appliance Diagnostics

![FixFirst Hero](https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80)

> **"Don't replace it. Revive it."**  
> FixFirst is a cutting-edge MERN stack application that leverages advanced Multimodal AI to diagnose appliance failures instantly. Whether you describe a symptom or upload a photo of the damage, FixFirst provides expert-level repair guides, cost estimations, and DIY safety analysis.

---

## 🚀 Key Features

*   **👁️ Multimodal Vision Analysis**: Powered by **Llama 4 Scout**, upload photos of damaged parts or model tags for instant visual recognition.
*   **🧠 Intelligent Symptom Mapping**: Describe noises, smells, or behaviors, and our AI identifies the root cause using **Llama 3.3-70B**.
*   **💰 Economic Insight**: Real-time estimates for spare parts, basic tools, and a comparison between DIY savings vs. professional repair costs.
*   **🛡️ Safety-First Logic**: Built-in critical safety engine that detects high-risk repairs (gas, high-voltage) and redirects users to authorized service centers.
*   **📜 Digital Repair Vault**: Save your diagnostic history to your profile, building a "health record" for your household appliances.
*   **🌓 Adaptive UI**: Seamless transition between High-Performance Dark Mode and Minimalist Light Mode.

---

## 🧪 The Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite, Vanilla CSS (Modern Primitives), React Router 6 |
| **Backend** | Node.js, Express.js (High-Speed API) |
| **Database** | MongoDB Atlas (Cloud-Native) |
| **Intelligence** | Groq LPU™ Acceleration, Meta Llama 4 Scout (Vision), Llama 3.3 (Text) |
| **Security** | JWT Authentication, Bcrypt Password Hashing, Environment-Level Encryption |

---

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas Account
- Groq Cloud API Key

### Quick Start
1. **Clone the repo**
   ```bash
   git clone https://github.com/saidharshan25/FixFirst.git
   cd FixFirst
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   # Create a .env file with:
   # PORT=3000
   # MONGODB_URI=your_mongo_uri
   # JWT_SECRET=your_secret
   # GROK_API_KEY=your_groq_key
   npm start
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

---

## 📸 Screenshots

*(Add your screenshots here to make the README truly pop!)*

---

## 🛡️ Safety Warning
FixFirst is an AI-powered advisory tool. While our AI is trained on vast datasets of mechanical and electrical knowledge, always disconnect power before attempting repairs. If the AI flags a "Pro Required" status, **do not attempt the repair yourself.**

---

## 🤝 Contributing
Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License
Distributed under the **MIT License**. See `LICENSE` for more information.

---

<p align="center">
  Built with ❤️ for a more sustainable future. <br/>
  <b>FixFirst — Because your appliances deserve a second chance.</b>
</p>
