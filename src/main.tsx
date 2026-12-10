import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import PassGate from './components/common/PassGate'
import { hasPass } from './utils/supabaseClient'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {hasPass() ? <App /> : <PassGate />}
  </React.StrictMode>,
)
