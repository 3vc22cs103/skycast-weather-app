# 🌦️ SkyCast | Premium Weather Intelligence

SkyCast is a state-of-the-art weather dashboard built with **React**, **Vite**, and **Framer Motion**. It features a stunning glassmorphism design and a robust "fail-safe" architecture that ensures a premium user experience even when API limits are reached.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![Lucide Icons](https://img.shields.io/badge/Lucide_Icons-FF0044?style=for-the-badge&logo=lucide&logoColor=white)

## ✨ Features

- **💎 Elite UI/UX**: Deep glassmorphism effects, smooth micro-animations, and a responsive layout.
- **🕒 Real-Time Data**: Live weather updates including temperature, humidity, wind, UV index, and more.
- **🛡️ Demo Mode (Fail-Safe)**: Automatically switches to high-quality mock data for Bengaluru if API rate limits (HTTP 429) are hit.
- **🗺️ Intelligent Search**: Fetch weather data for any city globally.
- **📊 Observation Highlights**: Detailed visibility, pressure, and local atmospheric tips.
- **📅 Historical Records**: Interactive date-picker for historical weather analysis (Requires Premium API).

## 🚀 Quick Start

### 1. Prerequisites
- Node.js (v18+)
- A [Weatherstack](https://weatherstack.com/) API Key (Free tier works!)

### 2. Installation
```bash
git clone https://github.com/YOUR_USERNAME/skycast-weather-app.git
cd skycast-weather-app
npm install
```

### 3. Environment Setup
Create a `.env` file in the root directory:
```env
VITE_WEATHER_API_KEY=your_weatherstack_access_key
```

### 4. Development
```bash
npm run dev
```

## 🛠️ Built With
- **React 18** - Component-based architecture.
- **Vite** - Lightning-fast build tool.
- **Axios** - Robust API communication.
- **Framer Motion** - Interactive animations and page transitions.
- **Lucide React** - Premium iconography.
- **Recharts** - Atmospheric trend visualization.

## 🛡️ API Fail-Safe Logic
SkyCast is designed to be resilient. If the External Weather Provider returns a rate limit error or an invalid key warning, the application triggers **Demo Mode**. You will see an orange notification banner and the app will switch to stable, cached data ensuring the interface remains beautiful and functional.

---
Built with ❤️ by [Your Name]
