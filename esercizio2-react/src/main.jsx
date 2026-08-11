import { createRoot } from 'react-dom/client'
// Stili globali dell'applicazione.
import './index.css'
import App from './App.jsx'
// Provider che condivide lo stato dei consigli con App e i suoi figli.
import { ConsigliProvider } from './ConsigliContext.jsx'

// Monta l'app dentro l'elemento HTML con id "root".
createRoot(document.getElementById('root')).render(
  <ConsigliProvider>
    <App />
  </ConsigliProvider>,
)
