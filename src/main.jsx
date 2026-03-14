import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app/App.jsx'

// Import all styles
import './styles/tokens.css'
import './styles/globals.css'
import './styles/layout.css'
import './styles/animations.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
