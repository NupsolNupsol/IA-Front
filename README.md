npm install
npm run dev
(Make sure the backend is already running first!)

---

### 3. Root README (Put this in your main project folder)

Create a `README.md` at the very root of your project (outside of both backend and frontend folders) and paste this:

````md
# Nupsol AI Assistant

Welcome to the Nupsol AI Assistant repository. This project is divided into two main components: a FastAPI Python backend and a React/TypeScript frontend.

## Project Structure

- `/backend` - The FastAPI server (Ollama, Whisper, Piper TTS)
- `/frontend` - The React Vite application (Tailwind, Framer Motion)

## Quick Start Guide

To run this project, you must start the backend server first, followed by the frontend development server.

### Step 1: Start the Backend

Navigate to the `backend/` directory and follow the instructions in the [Backend README](./backend/README.md) to set up your virtual environment, install dependencies, and start the Uvicorn server.

```cmd
cd backend
venv\Scripts\activate.bat
python -m uvicorn apps.main:app --reload
Step 2: Start the Frontend
Once the backend is running on http://127.0.0.1:8000, navigate to the frontend/ directory and follow the Frontend README.

DOS
cd frontend
npm install
npm run dev
```
````
