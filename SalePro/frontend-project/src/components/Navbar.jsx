import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const handleNavigation = (path) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? "bg-white/98 backdrop-blur-xl shadow-2xl border-b border-slate-200/50" 
          : "bg-white/95 backdrop-blur-md shadow-lg border-b border-slate-200"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            
            {/* Logo Section */}
            <div 
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => handleNavigation(user ? "/dashboard" : "/")}
            >
              <div className="relative">
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-gradient-to-br from-blue-600 via-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold text-lg shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl">
                  <span className="relative z-10">SP</span>
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white animate-pulse"></div>
              </div>
              
              <div className="hidden sm:block">
                <div className="font-bold text-slate-800 text-sm lg:text-base tracking-tight group-hover:text-blue-600 transition-colors duration-300">
                  SalesPro
                </div>
                <div className="text-xs text-slate-500 group-hover:text-slate-600 transition-colors duration-300">
                  Enterprise Suite
                </div>
              </div>
            </div>

            {/* Desktop Navigation - Only for logged in users */}
            {user && (
              <div className="hidden md:flex items-center gap-1">
                <NavButton 
                  icon="📊" 
                  label="Dashboard" 
                  isActive={location.pathname === "/dashboard"}
                  onClick={() => handleNavigation("/dashboard")}
                />
                <NavButton 
                  icon="👥" 
                  label="Customers" 
                  isActive={location.pathname === "/customers"}
                  onClick={() => handleNavigation("/customers")}
                />
                <NavButton 
                  icon="📦" 
                  label="Products" 
                  isActive={location.pathname === "/products"}
                  onClick={() => handleNavigation("/products")}
                />
                <NavButton 
                  icon="💰" 
                  label="Sales" 
                  isActive={location.pathname === "/sales"}
                  onClick={() => handleNavigation("/sales")}
                />
                <NavButton 
                  icon="📈" 
                  label="Reports" 
                  isActive={location.pathname === "/reports"}
                  onClick={() => handleNavigation("/reports")}
                />
              </div>
            )}

            {/* Right Section */}
            <div className="flex items-center gap-3">
              {user && (
                <button className="relative p-2 rounded-full hover:bg-slate-100 transition-all duration-200 group">
                  <svg className="w-5 h-5 lg:w-6 lg:h-6 text-slate-600 group-hover:text-blue-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-ping"></span>
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
              )}

              {user ? (
                <div className="hidden md:flex items-center gap-3 ml-2">
                  <div className="h-8 w-px bg-slate-200"></div>
                  <div className="flex items-center gap-3 cursor-pointer group">
                    <div className="text-right">
                      <p className="text-sm font-semibold text-slate-700 group-hover:text-blue-600 transition-colors">
                        {user.username}
                      </p>
                      <p className="text-xs text-slate-500">Administrator</p>
                    </div>
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold shadow-md transition-all duration-300 group-hover:scale-110">
                        {user.username?.charAt(0).toUpperCase()}
                      </div>
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleNavigation("/login")}
                    className="px-5 py-2 text-slate-700 hover:text-blue-600 rounded-lg text-sm font-semibold transition-all duration-200 hover:bg-slate-100"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => handleNavigation("/register")}
                    className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg text-sm font-semibold transition-all duration-200 transform hover:scale-105 hover:shadow-lg"
                  >
                    Get Started
                  </button>
                </div>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-all duration-200"
              >
                <div className="space-y-1.5">
                  <span className={`block w-6 h-0.5 bg-slate-600 transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                  <span className={`block w-6 h-0.5 bg-slate-600 transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
                  <span className={`block w-6 h-0.5 bg-slate-600 transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${
          mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}>
          <div className="bg-white/98 backdrop-blur-xl border-t border-slate-200 py-4 px-4 space-y-2">
            {user && (
              <>
                <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl mb-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg">
                    {user.username?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">{user.username}</p>
                    <p className="text-xs text-slate-500">Administrator</p>
                  </div>
                </div>
                <MobileNavButton 
                  icon="📊" 
                  label="Dashboard" 
                  isActive={location.pathname === "/dashboard"}
                  onClick={() => handleNavigation("/dashboard")}
                />
                <MobileNavButton 
                  icon="👥" 
                  label="Customers" 
                  isActive={location.pathname === "/customers"}
                  onClick={() => handleNavigation("/customers")}
                />
                <MobileNavButton 
                  icon="📦" 
                  label="Products" 
                  isActive={location.pathname === "/products"}
                  onClick={() => handleNavigation("/products")}
                />
                <MobileNavButton 
                  icon="💰" 
                  label="Sales" 
                  isActive={location.pathname === "/sales"}
                  onClick={() => handleNavigation("/sales")}
                />
                <MobileNavButton 
                  icon="📈" 
                  label="Reports" 
                  isActive={location.pathname === "/reports"}
                  onClick={() => handleNavigation("/reports")}
                />
              </>
            )}
          </div>
        </div>
      </nav>

      <div className="h-16 lg:h-20"></div>

      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes ping {
          75%, 100% {
            transform: scale(2);
            opacity: 0;
          }
        }
        
        .animate-ping {
          animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
      `}</style>
    </>
  );
}

// Desktop Navigation Button Component
function NavButton({ icon, label, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`relative px-4 py-2 rounded-lg transition-all duration-200 group ${
        isActive 
          ? "text-blue-600 bg-blue-50" 
          : "text-slate-600 hover:text-blue-600 hover:bg-slate-50"
      }`}
    >
      <div className="flex items-center gap-2">
        <span className="text-lg">{icon}</span>
        <span className="text-sm font-medium">{label}</span>
      </div>
      {isActive && (
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-blue-600 rounded-full"></div>
      )}
    </button>
  );
}

// Mobile Navigation Button Component
function MobileNavButton({ icon, label, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
        isActive 
          ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md" 
          : "text-slate-700 hover:bg-slate-100"
      }`}
    >
      <span className="text-xl">{icon}</span>
      <span className="font-medium">{label}</span>
      {isActive && (
        <svg className="ml-auto w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      )}
    </button>
  );
}