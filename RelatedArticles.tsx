
import { useNavigate } from 'react-router-dom';

interface RelatedArticlesProps {
  currentArticleId: string;
}

const RelatedArticles = ({ currentArticleId }: RelatedArticlesProps) => {
  const navigate = useNavigate();
  
  const relatedArticles = [
    {
      id: '2',
      title: 'Minimalist Wardrobe Essentials for 2024',
      image: 'https://readdy.ai/api/search-image?query=Minimalist%20wardrobe%20essentials%2C%20clean%20organized%20closet%2C%20neutral%20colors%2C%20quality%20basics%2C%20capsule%20wardrobe%2C%20modern%20minimalist%20fashion&width=120&height=80&seq=related1&orientation=landscape',
      category: 'Fashion',
      readTime: '5 min read'
    },
    {
      id: '3',
      title: 'The Art of Slow Beauty: Mindful Skincare Rituals',
      image: 'https://readdy.ai/api/search-image?query=Luxury%20skincare%20products%2C%20natural%20beauty%20routine%2C%20spa-like%20bathroom%2C%20organic%20cosmetics%2C%20mindful%20beauty%20ritual%2C%20clean%20aesthetic&width=120&height=80&seq=related2&orientation=landscape',
      category: 'Beauty',
      readTime: '6 min read'
    },
    {
      id: '4',
      title: 'Paris Fashion Week: Street Style Highlights',
      image: 'https://readdy.ai/api/search-image?query=Paris%20fashion%20week%20street%20style%2C%20elegant%20French%20fashion%2C%20stylish%20people%20walking%2C%20chic%20outfits%2C%20European%20fashion%2C%20sophisticated%20style&width=120&height=80&seq=related3&orientation=landscape',
      category: 'Fashion',
      readTime: '4 min read'
    }
  ];

  return (
    <div className="px-4 py-6 bg-gray-50">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Related Articles</h3>
      
      <div className="space-y-4">
        {relatedArticles.map((article) => (
          <div 
            key={article.id}
            onClick={() => navigate(`/article/${article.id}`)}
            className="flex bg-white rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow"
          >
            <img 
              src={article.image} 
              alt={article.title}
              className="w-20 h-20 rounded-lg object-cover mr-4 flex-shrink-0"
            />
            <div className="flex-1">
              <span className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded mb-2">
                {article.category}
              </span>
              <h4 className="font-semibold text-gray-900 text-sm leading-tight mb-1">
                {article.title}
              </h4>
              <p className="text-xs text-gray-500">{article.readTime}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RelatedArticles;
