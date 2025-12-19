import { useNavigate, useLocation } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 bg-black z-50 border-b border-gray-800">
      <div className="flex items-center justify-between px-6 py-4">
        <button 
          onClick={() => navigate('/music')}
          className="p-1.5 hover:bg-gray-800 rounded-full transition-colors duration-300"
        >
          <i className="ri-music-2-line text-2xl text-white"></i>
        </button>
        
        <button 
          onClick={() => navigate('/')}
          className="text-2xl font-light text-white tracking-tight"
          style={{ fontFamily: '"Playfair Display", serif' }}
        >
          Beauvais Magazine
        </button>
        
        <button 
          onClick={() => navigate('/search')}
          className="p-1.5 hover:bg-gray-800 rounded-full transition-colors duration-300"
        >
          <i className="ri-search-line text-2xl text-white"></i>
        </button>
      </div>
    </header>
  );
};

export default Header;
