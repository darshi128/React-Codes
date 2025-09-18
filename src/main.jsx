
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)

import { createRoot } from 'react-dom/client';
import './index.css'
import App from './App.jsx'
// import { ShopContext } from './Component/Context/ShopContext.jsx'
// import { BrowserRouter } from 'react-router-dom';
import ShopContextProvider from './Component/Context/ShopContextProvider.jsx'
createRoot(document.getElementById('root')).render(
 <ShopContextProvider>
   
   <App></App>
 </ShopContextProvider>

)
