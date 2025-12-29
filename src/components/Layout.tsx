import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useNavigation } from '../context/NavigationContext';
import { TeslaTLogo } from './TeslaLogo';
import { NAVIGATION_ITEMS } from '../constants/navigation';
import * as Icons from 'lucide-react';

const Layout: React.FC = () => {
  const { user, logout } = useAuth();
  const { isCollapsed, toggleNavigation, isMobile } = useNavigation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  
  // Helper to render icon dynamically
  const renderIcon = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName];
    return IconComponent ? <IconComponent className="w-5 h-5" /> : <Icons.Circle className="w-5 h-5" />;
  };

  return (
    <div className="flex h-screen bg-tesla-dark overflow-hidden">
      {/* Mobile Overlay */}
      {isMobile && !isCollapsed && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300"
          onClick={toggleNavigation}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed md:relative z-50 h-full bg-tesla-gray-900 border-r border-tesla-gray-800
          transition-all duration-300 ease-in-out flex flex-col
          ${isCollapsed ? (isMobile ? '-translate-x-full' : 'w-20') : 'w-64 translate-x-0'}
        `}
      >
        {/* Sidebar Header */}
        <div className="h-16 flex items-center justify-center border-b border-tesla-gray-800 relative">
          <div className={`flex items-center transition-all duration-300 ${isCollapsed && !isMobile ? 'justify-center' : 'px-6 w-full justify-between'}`}>
            <div className="flex items-center gap-3">
               <TeslaTLogo className="w-8 h-8" />
               {!isCollapsed && <span className="text-white font-tesla font-bold text-lg whitespace-nowrap">Tesla</span>}
            </div>
             {/* Toggle Button (Desktop) */}
            {!isMobile && (
                <button 
                onClick={toggleNavigation}
                className="text-tesla-gray-400 hover:text-white p-1 rounded-full hover:bg-tesla-gray-800 transition-colors absolute -right-3 top-1/2 -translate-y-1/2 bg-tesla-gray-900 border border-tesla-gray-700 shadow-sm z-10"
                >
                <Icons.ChevronRight className={`w-4 h-4 transition-transform duration-300 ${!isCollapsed ? 'rotate-180' : ''}`} />
                </button>
            )}
          </div>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto py-4 tesla-scrollbar">
          <nav className="space-y-1 px-2">
            {NAVIGATION_ITEMS.filter(item => item.id !== 'logout').map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `
                  flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group
                  ${isActive 
                    ? 'bg-tesla-red-primary text-white shadow-md' 
                    : 'text-tesla-gray-400 hover:bg-tesla-gray-800 hover:text-white'
                  }
                  ${isCollapsed && !isMobile ? 'justify-center' : ''}
                `}
                title={isCollapsed && !isMobile ? item.label : ''}
              >
                <span className="flex-shrink-0">
                    {renderIcon(item.icon)}
                </span>
                
                {(!isCollapsed || isMobile) && (
                  <span className="font-medium font-tesla text-sm truncate">{item.label}</span>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* User Profile / Footer */}
        <div className="border-t border-tesla-gray-800 p-4">
            <div className={`flex items-center ${isCollapsed && !isMobile ? 'justify-center' : 'gap-3'}`}>
                <div className="w-8 h-8 rounded-full bg-tesla-gray-700 flex items-center justify-center text-white font-bold flex-shrink-0">
                    {user?.name?.charAt(0) || 'U'}
                </div>
                {(!isCollapsed || isMobile) && (
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">{user?.name}</p>
                        <p className="text-xs text-tesla-gray-400 truncate">{user?.email}</p>
                    </div>
                )}
                 {(!isCollapsed || isMobile) && (
                    <button 
                        onClick={handleLogout}
                        className="text-tesla-gray-400 hover:text-white p-1"
                        title="Logout"
                    >
                        <Icons.LogOut className="w-5 h-5" />
                    </button>
                 )}
            </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-tesla-dark relative w-full">
         {/* Mobile Header with Hamburger */}
         {isMobile && (
            <div className="h-16 flex items-center px-4 border-b border-tesla-gray-800 sticky top-0 bg-tesla-dark z-30">
                <button 
                    onClick={toggleNavigation}
                    className="text-white p-2 mr-4 hover:bg-tesla-gray-800 rounded-lg"
                >
                    <Icons.Menu className="w-6 h-6" />
                </button>
                <span className="text-white font-bold text-lg">Tesla Dashboard</span>
            </div>
         )}
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
