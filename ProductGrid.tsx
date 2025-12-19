interface ProductGridProps {
  filter: string;
}

export default function ProductGrid({ filter }: ProductGridProps) {
  const products = [
    {
      id: 1,
      name: 'Medicinal Mushroom Tinctures',
      category: 'body-nutrition',
      price: 30.00,
      rating: 5,
      reviews: 2,
      image: 'https://static.readdy.ai/image/83e8344bba1f0e2dabbda77c97225fb7/1807a6c0cd8c794813625c1bd5b5a480.png',
      badge: 'Best Seller',
      description: 'MycoMedicinals',
      link: 'https://www.beauvaismagazine.com/shop-mycomedicinals'
    }
  ];

  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(p => p.category === filter);

  const handleProductClick = (link: string) => {
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="px-4">
      <div className="grid grid-cols-2 gap-4" data-product-shop>
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => handleProductClick(product.link)}
          >
            <div className="aspect-[3/4] bg-gray-50 overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            
            <div className="p-3">
              <h3 className="font-semibold text-sm mb-1 line-clamp-2">
                {product.name}
              </h3>
              <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                {product.description}
              </p>
              
              <div className="flex items-center gap-1 mb-2">
                <i className="ri-star-fill text-yellow-400 text-xs"></i>
                <span className="text-xs font-medium">{product.rating}</span>
                <span className="text-xs text-gray-500">({product.reviews})</span>
              </div>
              
              <div>
                <span className="text-lg font-bold text-teal-600">
                  ${product.price.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}