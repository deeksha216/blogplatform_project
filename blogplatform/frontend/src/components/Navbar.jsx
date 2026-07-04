import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-lg font-bold text-brand-700">
          📝 BlogSpace
        </Link>

        <nav className="flex items-center gap-4 text-sm">
          {user ? (
            <>
              <Link
                to="/new"
                className="bg-brand-600 hover:bg-brand-700 text-white rounded-lg px-3 py-1.5"
              >
                Write a post
              </Link>
              <span className="text-gray-500 hidden sm:inline">Hi, {user.name}</span>
              <button
                onClick={handleLogout}
                className="text-gray-500 hover:text-red-600 border border-gray-300 rounded-lg px-3 py-1.5"
              >
                Log out
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="bg-brand-600 hover:bg-brand-700 text-white rounded-lg px-3 py-1.5"
            >
              Log in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
