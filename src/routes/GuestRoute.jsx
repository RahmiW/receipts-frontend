import { Navigate } from 'react-router-dom';
import { getToken } from '../lib/auth';

function GuestRoute({ children }) {
  if (getToken()) {
    return <Navigate to="/feed" replace />;
  }
  return children;
}

export default GuestRoute;
