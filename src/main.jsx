import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Link } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Layout from './Layout'
import Home from './Home'
import Servers from './Servers'
import { Box } from './ui'
import './index.css'

function NotFound() {
  return (
    <Box title="Bilgi">
      <p className="p-3">
        Aradığın sayfa bulunamadı.
        <br />
        <Link to="/">Ana sayfaya dön</Link>
      </p>
    </Box>
  )
}

const router = createBrowserRouter(
  [
    {
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        { path: 'sunucular', element: <Servers /> },
        { path: '*', element: <NotFound /> },
      ],
    },
  ],
  // GitHub Pages serves 404.html (a copy of index.html, see "build") for deep links
  { basename: import.meta.env.BASE_URL },
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={new QueryClient()}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>,
)
