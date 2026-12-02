import { Navigate, useLocation } from 'react-router-dom'

/** Customer portal pages need a device sign-in; otherwise go to /login. */
export default function ProtectedRoutes({ children }) {
  const location = useLocation()
  if (!localStorage.getItem('authToken')) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }
  return children
}
