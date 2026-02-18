import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppLayout from './Layout/AppLayout.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/Home.tsx'
import AtsAnalyzer from './pages/AtsAnalyzer.tsx'
import Profile from './pages/Profile.tsx'
import CoverLetter from './pages/CoverLetter.tsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "",
        element: <Home />
      },
      {
        path: "ats-analyzer",
        element: <AtsAnalyzer />
      },
      {
        path: "cover-letter",
        element: <CoverLetter />
      },
      {
        path: "profile",
        element: <Profile />
      }
    ]
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
