import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Picture from './components/Picture.jsx'
import Font from './components/Font.jsx'
import MainFont from './components/MainFont.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <MainFont />
    <App />
    <Picture />
    <Font />

  </StrictMode>,
)
