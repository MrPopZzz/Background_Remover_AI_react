# 🖼️ Background Remover using AI

An AI powered web application that removes image backgrounds automatically using Clipdrop API.

## 🚀 Features
- AI based background removal using Clipdrop API
- Secure authentication with Clerk
- Image upload and processing via Spring Boot REST APIs
- Modern and responsive UI with React (Vite) and Tailwind CSS

## 🛠 Tech Stack
Frontend: React (Vite), Tailwind CSS  
Backend: Java, Spring Boot, REST APIs  
AI Service: Stability AI (Clipdrop API) 
Authentication: Clerk  

## ⚙️ How It Works
1. Users sign in securely using Clerk  
2. Images are uploaded from the frontend  
3. Spring Boot backend sends the image to Clipdrop API endpoint where the image is processed by AI model  
4. Background removed image is returned for viewing and download  

## 📦 Setup Instructions
1. Clone the frontend and backend repositories  
2. Add required environment variables for Clerk and Clipdrop API  
3. Start the Spring Boot backend  
4. Run the frontend using Vite  


