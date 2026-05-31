import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";

const menuItems = [
  { 
    to: "/dashboard", 
    label: "Dashboard", 
    icon: "📊", 
    description: "Overview & Analytics",
    color: "from-blue-500 to-blue-600"
  },
  { 
    to: "/customers", 
    label: "Customers", 
    icon: "👥", 
    description: "Manage client relationships",
    color: "from-green-500 to-green-600"
  },
  { 
    to: "/products", 
    label: "Products", 
    icon: "📦", 
    description: "Inventory management",
    color: "from-purple-500 to-purple-600"
  },
  { 
    to: "/sales", 
    label: "Sales", 
    icon: "💰", 
    description: "Track transactions",
    color: "from-orange-500 to-orange-600"
  },
  { 
    to: "/reports", 
    label: "Reports", 
    icon: "📈", 
    description: "Business insights",
    color: "from-red-500 to-red-600"
  },
];

const statistics = [
  { label: "Total Sales", value: "$124,500", change: "+12.5%", icon: "💰" },
  { label: "Active Customers", value: "1,284", change: "+8.2%", icon: "👥" },
  { label: "Products Sold", value: "3,456", change: "+23.1%", icon: "📦" },
  { label: "Pending Orders", value: "42", change: "-5.3%", icon: "📋" },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Check if mobile view
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth >= 1024) {
        setIsMobileOpen(false);
      }
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Close mobile sidebar on route change
  useEffect(() => {
    if (isMobile) {
      setIsMobileOpen(false);
    }
  }, [location, isMobile]);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const toggleSidebar = () => {
    if (isMobile) {
      setIsMobileOpen(!isMobileOpen);
    } else {
      setIsCollapsed(!isCollapsed);
    }
  };

  const sidebarWidth = isCollapsed && !isMobile ? "w-20" : "w-72";
  
  // Add style to adjust main content margin
  useEffect(() => {
    const mainElement = document.querySelector("main");
    if (mainElement) {
      if (!isMobile && isCollapsed) {
        mainElement.style.marginLeft = "5rem";
      } else if (!isMobile && !isCollapsed) {
        mainElement.style.marginLeft = "18rem";
      } else if (isMobile) {
        mainElement.style.marginLeft = "0";
      }
    }
  }, [isCollapsed, isMobile]);

  // Mobile overlay
  if (isMobile && isMobileOpen) {
    return (
      <>
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
        <aside className="fixed top-0 left-0 h-full bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 shadow-2xl z-50 w-72 overflow-y-auto">
          <SidebarContent 
            user={user}
            menuItems={menuItems}
            statistics={statistics}
            onLogout={handleLogout}
            onClose={() => setIsMobileOpen(false)}
            isMobile={true}
          />
        </aside>
      </>
    );
  }

  return (
    <>
      {/* Toggle Button for Desktop */}
      <button
        onClick={toggleSidebar}
        className="fixed top-20 left-4 z-30 hidden lg:flex items-center justify-center w-8 h-8 bg-white rounded-lg shadow-md border border-slate-200 hover:bg-slate-50 transition-all duration-300"
        style={{ left: isCollapsed ? "calc(5rem - 1rem)" : "calc(18rem - 1rem)" }}
      >
        <svg className={`w-4 h-4 text-slate-600 transition-transform duration-300 ${isCollapsed ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Desktop Sidebar */}
      <aside className={`fixed top-0 left-0 h-full bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 shadow-2xl transition-all duration-300 z-30 overflow-y-auto hidden lg:block ${sidebarWidth}`}>
        <SidebarContent 
          user={user}
          menuItems={menuItems}
          statistics={statistics}
          onLogout={handleLogout}
          isCollapsed={isCollapsed}
          isMobile={false}
        />
      </aside>
    </>
  );
}

// Sidebar Content Component
function SidebarContent({ user, menuItems, statistics, onLogout, isCollapsed, isMobile, onClose }) {
  const location = useLocation();

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className={`flex items-center ${isCollapsed ? "justify-center" : "justify-between"} p-6 border-b border-slate-700/50`}>
        {!isCollapsed && (
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">SP</span>
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-900 animate-pulse"></div>
            </div>
            <div>
              <h2 className="text-white font-bold text-lg">SalesPro</h2>
              <p className="text-slate-400 text-xs">Enterprise Suite</p>
            </div>
          </div>
        )}
        {isCollapsed && (
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-lg">SP</span>
          </div>
        )}
      </div>

      {/* User Profile */}
      {!isCollapsed && (
        <div className="p-6 border-b border-slate-700/50">
          <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-lg">
                  {user?.username?.charAt(0).toUpperCase() || "U"}
                </span>
              </div>
              <div className="flex-1">
                <p className="text-white font-semibold text-sm">{user?.username || "User"}</p>
                <p className="text-slate-400 text-xs">Active Member</p>
              </div>
              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/10">
              <div>
                <p className="text-slate-400 text-xs">Role</p>
                <p className="text-white text-sm font-semibold">Admin</p>
              </div>
              <div>
                <p className="text-slate-400 text-xs">Status</p>
                <p className="text-emerald-400 text-sm font-semibold">Online</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Menu */}
      <nav className="flex-1 py-6 px-4 space-y-1">
        {!isCollapsed && (
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 mb-4">
            Main Menu
          </p>
        )}
        {menuItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={() => isMobile && onClose && onClose()}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive
                  ? `bg-gradient-to-r ${item.color} text-white shadow-lg`
                  : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
              } ${isCollapsed ? "justify-center" : ""}`
            }
            title={isCollapsed ? item.label : ""}
          >
            <span className="text-xl">{item.icon}</span>
            {!isCollapsed && (
              <div className="flex-1">
                <div className="font-medium text-sm">{item.label}</div>
                <div className="text-xs opacity-75">{item.description}</div>
              </div>
            )}
            {!isCollapsed && location.pathname === item.to && (
              <div className="w-1.5 h-8 bg-white rounded-full"></div>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Statistics Section */}
      {!isCollapsed && (
        <div className="px-4 py-4 border-t border-slate-700/50">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 mb-3">
            Quick Stats
          </p>
          <div className="space-y-2">
            {statistics.map((stat, index) => (
              <div key={index} className="bg-white/5 rounded-lg p-3 hover:bg-white/10 transition-all duration-200">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{stat.icon}</span>
                    <span className="text-slate-400 text-xs">{stat.label}</span>
                  </div>
                  <span className={`text-xs font-semibold ${
                    stat.change.startsWith("+") ? "text-emerald-400" : "text-red-400"
                  }`}>
                    {stat.change}
                  </span>
                </div>
                <div className="text-white font-bold text-lg">{stat.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer Actions */}
      <div className={`px-4 py-6 border-t border-slate-700/50 space-y-2 ${isCollapsed ? "flex flex-col items-center" : ""}`}>
        {!isCollapsed && (
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 hover:text-white transition-all duration-200">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="flex-1 text-left font-medium">Settings</span>
          </button>
        )}
        <button
          onClick={onLogout}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-all duration-200 ${isCollapsed ? "justify-center w-full" : "w-full"}`}
          title={isCollapsed ? "Logout" : ""}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          {!isCollapsed && <span className="flex-1 text-left font-medium">Logout</span>}
        </button>
      </div>
    </div>
  );
}