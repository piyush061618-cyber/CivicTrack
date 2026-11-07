# CivicTrack (JanSetu) 🏙️

### Bridging Citizens and Authorities Through AI-Powered Civic Engagement

CivicTrack (JanSetu) is an AI-powered civic issue reporting and management platform designed to connect citizens with local authorities. It enables citizens to report public infrastructure problems, track complaint progress, and view reported issues through interactive maps.

The platform uses Artificial Intelligence to classify complaint images, identify potentially duplicate complaints, and make civic issue management more efficient and transparent.

---

## 🚀 Key Features

### 👤 Citizen Features
- **User Authentication:** Secure registration and login.
- **Report Civic Issues:** Submit complaints with titles, descriptions, categories, images, and GPS locations.
- **AI Image Classification:** Automatically predict the category of an issue from an uploaded image.
- **Complaint Tracking:** Monitor complaint status and view status history.
- **My Reports:** View and manage submitted complaints.
- **Interactive Map:** Explore reported civic issues geographically.

### 🤖 AI-Powered Features
- **AI Image Classification:** Uses CLIP (Contrastive Language–Image Pre-training) to classify uploaded complaint images.
- **Duplicate Complaint Detection:** Identify potentially similar complaints using location, category, and text similarity.
- **Complaint Clustering:** Group related reports to identify recurring civic problems in nearby locations.
- **Multilingual AI Civic Assistant:** Planned conversational assistant to help citizens understand civic services and track complaints.

### 🛠️ Administrator Features
- View and manage citizen complaints.
- Update complaint statuses.
- Monitor reported civic issues.
- Visualize complaint distribution through interactive maps.
- Analyze complaint clusters and report volumes.

---

## 🧰 Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| JavaScript | Application logic |
| HTML5 & CSS3 | Structure and styling |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modeling |
| Python | AI service |
| FastAPI | AI service API |
| Hugging Face Transformers | AI model integration |
| CLIP (openai/clip-vit-base-patch32) | Image classification |
| Cloudinary | Image storage |
| Leaflet | Interactive maps |
| JWT | Authentication |

---

## 📁 Project Structure

```text
CivicTrack/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── ...
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── .env
│   └── server.js
│
├── ai-service/
│   ├── app/
│   │   ├── main.py
│   │   └── image_classifier.py
│   ├── requirements.txt
│   └── .env
│
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

Install the following before running the project:

- Node.js and npm
- Python 3.10+
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

```bash
cd CivicTrack
```

### 2. Setup the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory.

Configure the required environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Add any other environment variables required by your existing backend configuration.

Start the backend:

```bash
npm run dev
```

### 3. Setup the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

### 4. Setup the Python AI Service

Open another terminal:

```bash
cd ai-service
```

Create and activate a virtual environment:

**Windows:**

```bash
python -m venv venv
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the AI service:

```bash
uvicorn app.main:app --port 8001 --reload
```

The AI service will be available at:

```text
http://127.0.0.1:8001
```

API documentation:

```text
http://127.0.0.1:8001/docs
```

---

## 🔄 Application Workflow

1. A citizen registers or logs into CivicTrack.
2. The citizen submits a civic complaint with an image and GPS location.
3. The backend uploads the image to Cloudinary.
4. The Python AI service analyzes the image using the CLIP model.
5. The predicted category and confidence score are returned to the backend.
6. Complaint information is stored in MongoDB.
7. Related complaints can be grouped using category, geographic proximity, and text similarity.
8. Citizens can track their complaints, while administrators manage and update their status.

---

## 🗺️ Interactive Map and Visualization

CivicTrack uses Leaflet to visualize reported civic issues on an interactive map.

Map functionality includes:
- Geographic complaint markers.
- Complaint clustering.
- Heatmap visualization.
- Location-based complaint exploration.

---

## 🔐 Security

- JWT-based user authentication.
- Protected backend routes.
- Role-based access for citizens and administrators.
- Environment variables for sensitive configuration.
- Server-side image processing and AI integration.

**Important:** Never commit `.env` files, API keys, database credentials, or other secrets to GitHub.

---

## 🎯 Project Objectives

- Encourage citizen participation in local governance.
- Improve transparency in civic complaint management.
- Reduce repeated reporting of the same civic issues.
- Use AI to improve complaint classification and analysis.
- Help authorities identify frequently reported problem areas.
- Build a more responsive and accountable civic ecosystem.

---

## 🔮 Future Enhancements

- Complete multilingual AI civic assistant.
- Advanced image-based duplicate detection.
- Real-time complaint status notifications.
- Department-wise complaint assignment.
- Advanced civic analytics and dashboards.
- Improved administrative reporting and insights.

---

## 🎓 Academic Project

**Project Name:** CivicTrack (JanSetu)  
**Domain:** Human-Computer Interaction, Artificial Intelligence and Web Development  
**Architecture:** MERN Stack with Python AI Microservice

---

## 👨‍💻 Author

**Piyush Singh**

---

## 📜 License

This project is developed for academic and educational purposes.

A suitable open-source license can be added if the project is intended for public reuse.

---

⭐ If you find this project interesting, consider giving the repository a star!
# CivicTrack (JanSetu) 🏙️

### Bridging Citizens and Authorities Through AI-Powered Civic Engagement

CivicTrack (JanSetu) is an AI-powered civic issue reporting and management platform designed to connect citizens with local authorities. It enables citizens to report public infrastructure problems, track complaint progress, and view reported issues through interactive maps.

The platform uses Artificial Intelligence to classify complaint images, identify potentially duplicate complaints, and make civic issue management more efficient and transparent.

---

## 🚀 Key Features

### 👤 Citizen Features
- **User Authentication:** Secure registration and login.
- **Report Civic Issues:** Submit complaints with titles, descriptions, categories, images, and GPS locations.
- **AI Image Classification:** Automatically predict the category of an issue from an uploaded image.
- **Complaint Tracking:** Monitor complaint status and view status history.
- **My Reports:** View and manage submitted complaints.
- **Interactive Map:** Explore reported civic issues geographically.

### 🤖 AI-Powered Features
- **AI Image Classification:** Uses CLIP (Contrastive Language–Image Pre-training) to classify uploaded complaint images.
- **Duplicate Complaint Detection:** Identify potentially similar complaints using location, category, and text similarity.
- **Complaint Clustering:** Group related reports to identify recurring civic problems in nearby locations.
- **Multilingual AI Civic Assistant:** Planned conversational assistant to help citizens understand civic services and track complaints.

### 🛠️ Administrator Features
- View and manage citizen complaints.
- Update complaint statuses.
- Monitor reported civic issues.
- Visualize complaint distribution through interactive maps.
- Analyze complaint clusters and report volumes.

---

## 🧰 Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| JavaScript | Application logic |
| HTML5 & CSS3 | Structure and styling |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modeling |
| Python | AI service |
| FastAPI | AI service API |
| Hugging Face Transformers | AI model integration |
| CLIP (openai/clip-vit-base-patch32) | Image classification |
| Cloudinary | Image storage |
| Leaflet | Interactive maps |
| JWT | Authentication |

---

## 📁 Project Structure

```text
CivicTrack/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── ...
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── .env
│   └── server.js
│
├── ai-service/
│   ├── app/
│   │   ├── main.py
│   │   └── image_classifier.py
│   ├── requirements.txt
│   └── .env
│
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

Install the following before running the project:

- Node.js and npm
- Python 3.10+
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

```bash
cd CivicTrack
```

### 2. Setup the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory.

Configure the required environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Add any other environment variables required by your existing backend configuration.

Start the backend:

```bash
npm run dev
```

### 3. Setup the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

### 4. Setup the Python AI Service

Open another terminal:

```bash
cd ai-service
```

Create and activate a virtual environment:

**Windows:**

```bash
python -m venv venv
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the AI service:

```bash
uvicorn app.main:app --port 8001 --reload
```

The AI service will be available at:

```text
http://127.0.0.1:8001
```

API documentation:

```text
http://127.0.0.1:8001/docs
```

---

## 🔄 Application Workflow

1. A citizen registers or logs into CivicTrack.
2. The citizen submits a civic complaint with an image and GPS location.
3. The backend uploads the image to Cloudinary.
4. The Python AI service analyzes the image using the CLIP model.
5. The predicted category and confidence score are returned to the backend.
6. Complaint information is stored in MongoDB.
7. Related complaints can be grouped using category, geographic proximity, and text similarity.
8. Citizens can track their complaints, while administrators manage and update their status.

---

## 🗺️ Interactive Map and Visualization

CivicTrack uses Leaflet to visualize reported civic issues on an interactive map.

Map functionality includes:
- Geographic complaint markers.
- Complaint clustering.
- Heatmap visualization.
- Location-based complaint exploration.

---

## 🔐 Security

- JWT-based user authentication.
- Protected backend routes.
- Role-based access for citizens and administrators.
- Environment variables for sensitive configuration.
- Server-side image processing and AI integration.

**Important:** Never commit `.env` files, API keys, database credentials, or other secrets to GitHub.

---

## 🎯 Project Objectives

- Encourage citizen participation in local governance.
- Improve transparency in civic complaint management.
- Reduce repeated reporting of the same civic issues.
- Use AI to improve complaint classification and analysis.
- Help authorities identify frequently reported problem areas.
- Build a more responsive and accountable civic ecosystem.

---

## 🔮 Future Enhancements

- Complete multilingual AI civic assistant.
- Advanced image-based duplicate detection.
- Real-time complaint status notifications.
- Department-wise complaint assignment.
- Advanced civic analytics and dashboards.
- Improved administrative reporting and insights.

---

## 🎓 Academic Project

**Project Name:** CivicTrack (JanSetu)  
**Domain:** Human-Computer Interaction, Artificial Intelligence and Web Development  
**Architecture:** MERN Stack with Python AI Microservice

---

## 👨‍💻 Author

**Piyush Singh**

---

## 📜 License

This project is developed for academic and educational purposes.

A suitable open-source license can be added if the project is intended for public reuse.

---

⭐ If you find this project interesting, consider giving the repository a star!
