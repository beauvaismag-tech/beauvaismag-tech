
import { useNavigate, useLocation } from 'react-router-dom';

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/', icon: 'ri-home-5-line', activeIcon: 'ri-home-5-fill', label: 'Home' },
    { path: '/visual', icon: 'ri-image-line', activeIcon: 'ri-image-fill', label: 'Visual' },
    { path: '/tips', icon: 'ri-lightbulb-line', activeIcon: 'ri-lightbulb-fill', label: 'Tips' },
    { path: '/collaborations', icon: 'ri-team-line', activeIcon: 'ri-team-fill', label: 'Collab' },
    { path: '/shop', icon: 'ri-shopping-bag-line', activeIcon: 'ri-shopping-bag-fill', label: 'Shop' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-black border-t border-gray-800 z-50">
      <div className="grid grid-cols-5 h-16">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center space-y-1 transition-colors ${
                isActive ? 'text-white' : 'text-gray-400'
              }`}
            >
              <i className={`${isActive ? item.activeIcon : item.icon} text-xl`}></i>
              <span className="text-[0.625rem] font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
