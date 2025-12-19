export default function ComingSoon() {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-20">
      <div className="w-32 h-32 mb-6 flex items-center justify-center">
        <i className="ri-time-line text-8xl text-gray-300"></i>
      </div>
      
      <h2 className="text-2xl font-bold mb-3 text-gray-800" style={{ fontFamily: '"Playfair Display", serif' }}>
        Coming Soon
      </h2>
      
      <p className="text-gray-600 text-center mb-8 max-w-sm">
        We're working on bringing you amazing products in this category. Stay tuned!
      </p>
      
      <button
        onClick={() => window.REACT_APP_NAVIGATE('/shop')}
        className="px-6 py-3 bg-teal-500 text-white rounded-full font-medium hover:bg-teal-600 transition-colors"
      >
        Back to Shop
      </button>
    </div>
  );
}