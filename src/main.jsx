import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { GoogleOAuthProvider } from '@react-oauth/google'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoogleOAuthProvider clientId="67741658269-egck9acb03uaqh9bqqgbcdejlvbbl4m6.apps.googleusercontent.com">  {/* ✅ real ID */}
      <App />
    </GoogleOAuthProvider>
  </StrictMode>,
)