import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import App from './App.jsx'
import { initializeGoogleIntegrations } from './seo/googleIntegrations'

initializeGoogleIntegrations({
  ga4MeasurementId: import.meta.env.VITE_GA4_MEASUREMENT_ID,
  gtmId: import.meta.env.VITE_GTM_ID,
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>,
)
