import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Picture from './components/Picture.jsx'
import Font from './components/Font.jsx'
import MainFont from './components/MainFont.jsx'

/*import shanghai1 from '/src/assets/shagnhai1.jpg'
import shanghai2 from '/src/assets/shanghai2.png'
import shanghai3 from '/src/assets/shanghai3.jpg'*/

let info = [
    'The fastest elevator in the world is located in the Shanghai Tower: it travels at 65 km/h to reach the 118th floor in 55 seconds.',
    'Shanghai is the 3rd biggest city in the world',
    'Shanghai is home to the tallest building in China'
]

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <MainFont cityName='SHanghai' country='China' />
    <App />
    <Picture />
    <Font facts={info} />

  </StrictMode>,
)
