import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { Sparkles, Menu, X, LogOut, User, LayoutDashboard } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { user, isAuthenticated, signOut } = useAuthStore();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-secondary/80 backdrop-blur-xl border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold font-[family-name:var(--font-display)]">Qlaa</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="text-text-secondary hover:text-white transition-colors flex items-center gap-2">
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>
                <Link to="/gallery" className="text-text-secondary hover:text-white transition-colors">
                  Gallery
                </Link>
                <Link to="/pricing" className="text-text-secondary hover:text-white transition-colors">
                  Pricing
                </Link>
                <div className="flex items-center gap-3 ml-4 pl-4 border-l border-border">
                  <div className="flex items-center gap-2">
                    {user?.photoURL ? (
                      <img src={user.photoURL} alt="" className="w-8 h-8 rounded-full" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                        <User className="w-4 h-4 text-primary" />
                      </div>
                    )}
                    <span className="text-sm text-text-secondary">{user?.displayName}</span>
                  </div>
                  <button onClick={handleSignOut} className="p-2 text-text-muted hover:text-danger transition-colors" title="Sign out">
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/pricing" className="text-text-secondary hover:text-white transition-colors">
                  Pricing
                </Link>
                <Link to="/login" className="text-text-secondary hover:text-white transition-colors">
                  Log in
                </Link>
                <Link to="/signup" className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors">
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden p-2 text-text-secondary" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-surface border-b border-border animate-fade-in">
          <div className="px-4 py-4 space-y-3">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="block py-2 text-text-secondary" onClick={() => setMenuOpen(false)}>Dashboard</Link>
                <Link to="/gallery" className="block py-2 text-text-secondary" onClick={() => setMenuOpen(false)}>Gallery</Link>
                <Link to="/pricing" className="block py-2 text-text-secondary" onClick={() => setMenuOpen(false)}>Pricing</Link>
                <button onClick={handleSignOut} className="block py-2 text-danger">Sign Out</button>
              </>
            ) : (
              <>
                <Link to="/login" className="block py-2 text-text-secondary" onClick={() => setMenuOpen(false)}>Log in</Link>
                <Link to="/signup" className="block py-2 text-primary" onClick={() => setMenuOpen(false)}>Get Started</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
