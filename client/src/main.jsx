import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AppProvider } from './context/AppContext.jsx'
import axios from 'axios'

// Ensure axios sends cookies on requests by default (set early)
axios.defaults.withCredentials = true;

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
      <AppProvider>
          <App />
      </AppProvider>
    </BrowserRouter>,
)
