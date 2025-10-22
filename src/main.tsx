import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'


import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Pagina1 from './routes/Pagina1.tsx'
import Pagina2
from './routes/Pagina2.tsx'

import { DadosProvider } from './context/DadosContext.tsx'


const router = createBrowserRouter([
  {
    path: '/', element: <App/>,
    children: [
      {path: '/', element: <Pagina1/>},
      {path: '/pagina2', element: <Pagina2/>}
    ]
  }
]) 


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DadosProvider>

    <RouterProvider router={router}/>

    </DadosProvider>
    
  </StrictMode>,
)
