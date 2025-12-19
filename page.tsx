import { useState } from 'react';
import Header from '../../components/feature/Header';
import BottomNav from '../../components/feature/BottomNav';

interface Advertiser {
  id: number;
  name: string;
  tagline: string;
  description: string;
  category: string;
  image: string;
  logo: string;
  website: string;
  featured: boolean;
}

export default function Collaborations() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedAdvertiser, setSelectedAdvertiser] = useState<Advertiser | null>(null);

  const categories = ['All', 'Wellness', 'Beauty', 'Fitness', 'Nutrition', 'Lifestyle'];

  const advertisers: Advertiser[] = [
    {
      id: 1,
      name: 'Vitality Wellness Co.',
      tagline: 'Holistic Health for Modern Living',
      description: 'Leading provider of organic wellness supplements and mindfulness programs designed for the contemporary lifestyle. Our mission is to bring balance and vitality to your daily routine through science-backed natural solutions.',
      category: 'Wellness',
      image: 'https://readdy.ai/api/search-image?query=modern%20wellness%20brand%20aesthetic%2C%20minimalist%20spa%20environment%2C%20natural%20organic%20products%20display%2C%20clean%20white%20surfaces%2C%20green%20plants%2C%20soft%20natural%20lighting%2C%20premium%20wellness%20lifestyle%2C%20serene%20atmosphere%2C%20contemporary%20health%20and%20wellness%20photography%2C%20elegant%20product%20presentation&width=375&height=280&seq=wellness-brand-1&orientation=landscape',
      logo: 'https://readdy.ai/api/search-image?query=elegant%20wellness%20brand%20logo%20design%2C%20minimalist%20leaf%20icon%2C%20modern%20typography%2C%20clean%20professional%20aesthetic%2C%20premium%20health%20brand%20identity%2C%20simple%20geometric%20shapes%2C%20monochrome%20design%2C%20sophisticated%20branding&width=120&height=120&seq=wellness-logo-1&orientation=squarish',
      website: 'https://example.com',
      featured: true
    },
    {
      id: 2,
      name: 'Radiance Beauty Lab',
      tagline: 'Science Meets Natural Beauty',
      description: 'Revolutionary skincare formulations combining cutting-edge biotechnology with pure botanical ingredients. We believe beauty should be both effective and sustainable, creating products that honor your skin and the planet.',
      category: 'Beauty',
      image: 'https://readdy.ai/api/search-image?query=luxury%20beauty%20brand%20photography%2C%20elegant%20skincare%20products%2C%20soft%20pink%20and%20white%20aesthetic%2C%20natural%20botanical%20ingredients%2C%20premium%20cosmetics%20display%2C%20sophisticated%20beauty%20lifestyle%2C%20clean%20minimalist%20setting%2C%20delicate%20lighting%2C%20high-end%20beauty%20editorial&width=375&height=280&seq=beauty-brand-2&orientation=landscape',
      logo: 'https://readdy.ai/api/search-image?query=sophisticated%20beauty%20brand%20logo%2C%20elegant%20floral%20emblem%2C%20luxury%20cosmetics%20branding%2C%20feminine%20minimalist%20design%2C%20premium%20beauty%20identity%2C%20refined%20typography%2C%20soft%20color%20palette%2C%20professional%20brand%20mark&width=120&height=120&seq=beauty-logo-2&orientation=squarish',
      website: 'https://example.com',
      featured: true
    },
    {
      id: 3,
      name: 'Peak Performance Athletics',
      tagline: 'Elevate Your Fitness Journey',
      description: 'Premium athletic wear and performance gear engineered for champions. From professional athletes to fitness enthusiasts, we provide the tools and apparel you need to reach your peak potential and push beyond your limits.',
      category: 'Fitness',
      image: 'https://readdy.ai/api/search-image?query=athletic%20fitness%20brand%20photography%2C%20modern%20gym%20equipment%2C%20sleek%20sportswear%20display%2C%20dynamic%20fitness%20lifestyle%2C%20professional%20training%20environment%2C%20energetic%20atmosphere%2C%20contemporary%20athletic%20aesthetic%2C%20motivational%20fitness%20imagery&width=375&height=280&seq=fitness-brand-3&orientation=landscape',
      logo: 'https://readdy.ai/api/search-image?query=bold%20fitness%20brand%20logo%2C%20dynamic%20athletic%20symbol%2C%20strong%20geometric%20design%2C%20sports%20performance%20branding%2C%20powerful%20typography%2C%20energetic%20brand%20identity%2C%20modern%20fitness%20logo%2C%20professional%20athletic%20mark&width=120&height=120&seq=fitness-logo-3&orientation=squarish',
      website: 'https://example.com',
      featured: false
    },
    {
      id: 4,
      name: 'Pure Harvest Nutrition',
      tagline: 'Farm to Table Wellness',
      description: 'Organic superfoods and nutritional supplements sourced directly from sustainable farms. We partner with local growers to bring you the freshest, most nutrient-dense ingredients nature has to offer, supporting both your health and our farming communities.',
      category: 'Nutrition',
      image: 'https://readdy.ai/api/search-image?query=organic%20nutrition%20brand%20photography%2C%20fresh%20vegetables%20and%20fruits%2C%20farm-to-table%20aesthetic%2C%20natural%20food%20products%2C%20healthy%20eating%20lifestyle%2C%20vibrant%20produce%20display%2C%20clean%20eating%20concept%2C%20sustainable%20agriculture%20imagery&width=375&height=280&seq=nutrition-brand-4&orientation=landscape',
      logo: 'https://readdy.ai/api/search-image?query=organic%20nutrition%20brand%20logo%2C%20natural%20food%20emblem%2C%20farm%20fresh%20branding%2C%20wholesome%20design%2C%20green%20sustainable%20identity%2C%20simple%20organic%20typography%2C%20earth-friendly%20brand%20mark%2C%20healthy%20food%20logo&width=120&height=120&seq=nutrition-logo-4&orientation=squarish',
      website: 'https://example.com',
      featured: true
    },
    {
      id: 5,
      name: 'Serenity Home Collection',
      tagline: 'Curated Comfort for Your Sanctuary',
      description: 'Thoughtfully designed home wellness products that transform your living space into a personal retreat. From aromatherapy diffusers to organic bedding, we help you create an environment that nurtures peace, comfort, and well-being.',
      category: 'Lifestyle',
      image: 'https://readdy.ai/api/search-image?query=luxury%20home%20lifestyle%20brand%2C%20cozy%20interior%20design%2C%20minimalist%20home%20decor%2C%20comfortable%20living%20space%2C%20soft%20neutral%20tones%2C%20elegant%20home%20accessories%2C%20peaceful%20sanctuary%20aesthetic%2C%20contemporary%20home%20styling&width=375&height=280&seq=lifestyle-brand-5&orientation=landscape',
      logo: 'https://readdy.ai/api/search-image?query=elegant%20home%20lifestyle%20logo%2C%20minimalist%20house%20icon%2C%20sophisticated%20interior%20design%20branding%2C%20refined%20home%20decor%20identity%2C%20clean%20modern%20typography%2C%20premium%20lifestyle%20brand%20mark%2C%20simple%20architectural%20symbol&width=120&height=120&seq=lifestyle-logo-5&orientation=squarish',
      website: 'https://example.com',
      featured: false
    },
    {
      id: 6,
      name: 'Mindful Movement Studio',
      tagline: 'Where Body Meets Mind',
      description: 'Innovative fitness studio offering yoga, pilates, and meditation classes that integrate physical strength with mental clarity. Our expert instructors guide you through transformative practices that build resilience from the inside out.',
      category: 'Wellness',
      image: 'https://readdy.ai/api/search-image?query=peaceful%20yoga%20studio%20photography%2C%20meditation%20space%2C%20mindful%20movement%20practice%2C%20serene%20fitness%20environment%2C%20natural%20light%20streaming%2C%20calm%20wellness%20atmosphere%2C%20contemporary%20yoga%20lifestyle%2C%20tranquil%20exercise%20setting&width=375&height=280&seq=wellness-brand-6&orientation=landscape',
      logo: 'https://readdy.ai/api/search-image?query=zen%20yoga%20studio%20logo%2C%20peaceful%20meditation%20symbol%2C%20mindful%20movement%20branding%2C%20balanced%20design%2C%20spiritual%20wellness%20identity%2C%20harmonious%20typography%2C%20calming%20brand%20aesthetic%2C%20holistic%20fitness%20mark&width=120&height=120&seq=wellness-logo-6&orientation=squarish',
      website: 'https://example.com',
      featured: false
    },
    {
      id: 7,
      name: 'Glow Botanicals',
      tagline: 'Plant-Powered Beauty Rituals',
      description: 'Clean beauty brand crafting luxurious skincare from wildcrafted botanicals and ethically sourced ingredients. Each product is a ritual, designed to connect you with nature while delivering visible results that make your skin glow.',
      category: 'Beauty',
      image: 'https://readdy.ai/api/search-image?query=botanical%20beauty%20brand%20photography%2C%20natural%20skincare%20products%2C%20fresh%20green%20plants%2C%20organic%20cosmetics%20display%2C%20clean%20beauty%20aesthetic%2C%20earthy%20tones%2C%20sustainable%20beauty%20lifestyle%2C%20plant-based%20ingredients%20imagery&width=375&height=280&seq=beauty-brand-7&orientation=landscape',
      logo: 'https://readdy.ai/api/search-image?query=botanical%20beauty%20logo%20design%2C%20organic%20leaf%20pattern%2C%20natural%20cosmetics%20branding%2C%20green%20beauty%20identity%2C%20plant-based%20design%2C%20eco-friendly%20typography%2C%20sustainable%20beauty%20mark%2C%20nature-inspired%20emblem&width=120&height=120&seq=beauty-logo-7&orientation=squarish',
      website: 'https://example.com',
      featured: false
    },
    {
      id: 8,
      name: 'Strength & Grace',
      tagline: 'Empowering Women Through Fitness',
      description: 'Women-focused fitness brand offering strength training programs, nutritional guidance, and community support. We celebrate the power and grace of the female form, helping women build confidence, strength, and lasting wellness habits.',
      category: 'Fitness',
      image: 'https://readdy.ai/api/search-image?query=empowering%20women%20fitness%20photography%2C%20strong%20female%20athletes%2C%20motivational%20workout%20scene%2C%20feminine%20strength%20training%2C%20confident%20women%20exercising%2C%20inspiring%20fitness%20lifestyle%2C%20powerful%20athletic%20imagery%2C%20supportive%20fitness%20community&width=375&height=280&seq=fitness-brand-8&orientation=landscape',
      logo: 'https://readdy.ai/api/search-image?query=feminine%20fitness%20brand%20logo%2C%20empowering%20women%20symbol%2C%20strong%20elegant%20design%2C%20athletic%20grace%20branding%2C%20powerful%20yet%20refined%20identity%2C%20modern%20fitness%20typography%2C%20inspirational%20brand%20mark%2C%20female%20strength%20emblem&width=120&height=120&seq=fitness-logo-8&orientation=squarish',
      website: 'https://example.com',
      featured: true
    }
  ];

  const filteredAdvertisers = selectedCategory === 'All' 
    ? advertisers 
    : advertisers.filter(adv => adv.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />
      
      <div className="pt-16 pb-20">
        {/* Hero Section */}
        <div className="relative h-64 bg-black overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 to-pink-900/80 z-10"></div>
          <img 
            src="https://readdy.ai/api/search-image?query=elegant%20collaboration%20partnership%20concept%2C%20professional%20business%20handshake%2C%20modern%20corporate%20aesthetic%2C%20sophisticated%20brand%20partnerships%2C%20premium%20business%20relationship%2C%20contemporary%20office%20setting%2C%20natural%20professional%20lighting%2C%20trust%20and%20collaboration%20imagery&width=375&height=256&seq=collab-hero-1&orientation=landscape"
            alt="Collaborations"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-white px-6">
            <h1 className="text-3xl font-bold mb-2 text-center">In Collaboration With</h1>
            <p className="text-sm text-white/90 text-center max-w-xs">
              Partnering with brands that share our vision for holistic wellness
            </p>
          </div>
        </div>

        {/* Category Filter */}
        <div className="sticky top-16 bg-white z-40 px-4 py-4 border-y border-gray-100">
          <div className="flex overflow-x-auto scrollbar-hide space-x-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* All Partners Grid */}
        <div className="px-4 py-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">All Partners</h2>
          <div className="grid grid-cols-2 gap-4">
            {filteredAdvertisers.map((advertiser) => (
              <div
                key={advertiser.id}
                onClick={() => setSelectedAdvertiser(advertiser)}
                className="bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="relative h-32">
                  <img
                    src={advertiser.image}
                    alt={advertiser.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-0.5 rounded text-[0.625rem] font-bold">
                    {advertiser.category}
                  </div>
                </div>
                <div className="p-3">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 bg-gray-50">
                      <img
                        src={advertiser.logo}
                        alt={`${advertiser.name} logo`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="font-bold text-xs text-gray-900 line-clamp-1">{advertiser.name}</h3>
                  </div>
                  <p className="text-[0.625rem] text-gray-600 line-clamp-2 leading-tight">
                    {advertiser.tagline}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Advertiser Detail Modal */}
      {selectedAdvertiser && (
        <div 
          className="fixed inset-0 bg-black/80 z-50 flex items-end"
          onClick={() => setSelectedAdvertiser(null)}
        >
          <div 
            className="bg-white w-full rounded-t-3xl max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-white z-10 px-4 py-4 border-b border-gray-100">
              <button
                onClick={() => setSelectedAdvertiser(null)}
                className="absolute right-4 top-4 w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
              >
                <i className="ri-close-line text-xl text-gray-700"></i>
              </button>
            </div>

            {/* Modal Content */}
            <div className="px-4 pb-6">
              <div className="relative h-48 -mx-4 mb-6">
                <img
                  src={selectedAdvertiser.image}
                  alt={selectedAdvertiser.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>

              <div className="flex items-start space-x-4 mb-6">
                <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 bg-white border-2 border-gray-100 shadow-lg -mt-16 relative z-10">
                  <img
                    src={selectedAdvertiser.logo}
                    alt={`${selectedAdvertiser.name} logo`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 pt-2">
                  <div className="inline-block bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-bold mb-2">
                    {selectedAdvertiser.category}
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-1">
                    {selectedAdvertiser.name}
                  </h2>
                  <p className="text-sm text-purple-600 font-medium">
                    {selectedAdvertiser.tagline}
                  </p>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-sm font-bold text-gray-900 mb-2">About</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {selectedAdvertiser.description}
                </p>
              </div>

              <a
                href={selectedAdvertiser.website}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-black text-white text-center py-4 rounded-full font-semibold hover:bg-gray-800 transition-colors"
              >
                Visit Website
                <i className="ri-external-link-line ml-2"></i>
              </a>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
