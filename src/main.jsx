import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { ClerkProvider } from '@clerk/react'

// const PUBLISHABLE_KEY = import.meta env VITE CLERK PUBLISHABLE_KEY
//   if (!PUBLISHABLE_KEY){
//     throw new Error('Add your Clerk Publishabl Key to the .env')
//   }


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <ClerkProvider>
    <App />
  </ClerkProvider>
  
  </BrowserRouter>


)
