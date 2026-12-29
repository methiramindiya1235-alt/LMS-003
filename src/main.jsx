import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext.jsx';
import { MarksProvider } from './context/MarksContext'

import App from './App.jsx'
import './index.css'
import './styles/customer-ui.css'
import './styles/student-ui.css'
import './styles/teacher-ui.css'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <ThemeProvider>
    <MarksProvider>
      <App />
    </MarksProvider>
  </ThemeProvider>
</BrowserRouter>
)
