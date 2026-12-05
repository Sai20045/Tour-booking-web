import { RouterProvider } from 'react-router-dom'
import { router } from './router'

// App just hands control to React Router. All pages are defined in router.tsx.

export default function App() {
  return <RouterProvider router={router} />
}
