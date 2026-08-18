import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const dashboardPath =
    user?.role === 'admin' ? '/admin' : user?.role === 'landlord' ? '/landlord' : '/tenant';

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      <Link to="/" className="text-lg font-medium text-teal-700">RentEase</Link>
      <div className="flex items-center gap-4 text-sm">
        <Link to="/" className="text-gray-600 hover:text-gray-900">Browse</Link>
        {user ? (
          <>
            <Link to={dashboardPath} className="text-gray-600 hover:text-gray-900">Dashboard</Link>
            <span className="text-gray-400">{user.name} ({user.role})</span>
            <button
              onClick={() => { logout(); navigate('/login'); }}
              className="text-red-600 hover:text-red-800"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-gray-600 hover:text-gray-900">Login</Link>
            <Link to="/register" className="bg-teal-600 text-white px-3 py-1.5 rounded-md hover:bg-teal-700">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
