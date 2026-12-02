import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ConfigProvider } from 'antd'
import antdTheme from './styles/antdTheme'
import LanguageProvider from './context/LanguageProvider'
import './styles/global.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ConfigProvider theme={antdTheme}>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </ConfigProvider>
  </StrictMode>,
)
