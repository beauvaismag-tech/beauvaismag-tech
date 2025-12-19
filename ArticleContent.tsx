import React from 'react';

interface ArticleContentProps {
  content: string;
}

const ArticleContent: React.FC<ArticleContentProps> = ({ articleId }) => {
  const getArticleContent = () => {
    if (articleId === 'fitness-creatine-1') {
      return (
        <div className="space-y-6">
          <p className="text-gray-700 leading-relaxed">
            Creatine has been one of the most researched supplements in fitness for decades — and for good reason. While many people associate it only with muscle-building or weightlifting, creatine actually plays an important role in post-workout recovery, energy restoration, and long-term strength gains.
          </p>

          <p className="text-gray-700 leading-relaxed">
            Here's how creatine works after your workout and why adding it to your routine can make a difference:
          </p>

          <div className="my-8">
            <img 
              src="https://readdy.ai/api/search-image?query=Fitness%20supplement%20creatine%20powder%20in%20container%20with%20scoop%2C%20gym%20equipment%20in%20background%2C%20clean%20white%20surface%2C%20professional%20product%20photography%2C%20bright%20natural%20lighting%2C%20high%20detail%2C%20realistic%20style%2C%20centered%20composition%2C%20isolated%20on%20white%20background&width=800&height=500&seq=creatine1&orientation=landscape"
              alt="Creatine supplement"
              className="w-full h-64 object-cover rounded-lg"
            />
          </div>

          <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">1. Creatine Restores Your Energy Stores</h3>
          <p className="text-gray-700 leading-relaxed">
            During exercise, your body uses ATP — its main energy source. After a tough workout, those ATP levels drop.
            Creatine helps your body quickly rebuild ATP, speeding up recovery so your muscles feel less fatigued and ready for the next session.
          </p>

          <div className="my-8">
            <img 
              src="https://readdy.ai/api/search-image?query=Athletic%20person%20drinking%20post-workout%20shake%20in%20modern%20gym%2C%20energetic%20and%20refreshed%2C%20bright%20lighting%2C%20fitness%20lifestyle%20photography%2C%20clean%20white%20background%2C%20professional%20quality%2C%20realistic%20style%2C%20centered%20composition&width=800&height=500&seq=creatine2&orientation=landscape"
              alt="Post-workout recovery"
              className="w-full h-64 object-cover rounded-lg"
            />
          </div>

          <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">2. It Helps Repair and Build Muscle</h3>
          <p className="text-gray-700 leading-relaxed">
            After working out, your muscles are in a repair phase. Creatine increases the amount of water inside your muscle cells, which signals your body to start repairing tissue faster. Over time, this leads to stronger, more resilient muscles.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">3. Reduces Post-Workout Soreness</h3>
          <p className="text-gray-700 leading-relaxed">
            Because creatine supports muscle repair and reduces inflammation, many people notice less soreness the day after training. That means you recover faster and can stay consistent with your workouts.
          </p>

          <div className="my-8">
            <img 
              src="https://readdy.ai/api/search-image?query=Fit%20person%20stretching%20muscles%20after%20workout%2C%20relaxed%20and%20comfortable%2C%20gym%20setting%2C%20natural%20lighting%2C%20wellness%20photography%2C%20clean%20white%20background%2C%20professional%20quality%2C%20realistic%20style%2C%20centered%20composition&width=800&height=500&seq=creatine3&orientation=landscape"
              alt="Muscle recovery"
              className="w-full h-64 object-cover rounded-lg"
            />
          </div>

          <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">4. Works Well With Post-Workout Protein</h3>
          <p className="text-gray-700 leading-relaxed">
            Pairing creatine with a post-workout shake or a carb source helps your body absorb it even better. Think of creatine as the support system that boosts everything your post-workout nutrition is trying to do.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">5. It Supports Long-Term Strength and Performance</h3>
          <p className="text-gray-700 leading-relaxed">
            Creatine doesn't just help you recover — it helps you progressively get stronger. Consistent use improves workout performance, meaning you can train harder over time, leading to bigger fitness results.
          </p>

          <div className="my-8">
            <img 
              src="https://readdy.ai/api/search-image?query=Strong%20athletic%20person%20lifting%20weights%20in%20gym%2C%20showing%20strength%20and%20power%2C%20professional%20fitness%20photography%2C%20bright%20lighting%2C%20clean%20white%20background%2C%20realistic%20style%2C%20centered%20composition%2C%20high%20detail&width=800&height=500&seq=creatine4&orientation=landscape"
              alt="Strength training"
              className="w-full h-64 object-cover rounded-lg"
            />
          </div>

          <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">How to Take It</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
            <li>3–5 grams daily is the standard dose</li>
            <li>You can take it post-workout or anytime during the day</li>
            <li>Mix it with water, juice, or your protein shake</li>
            <li>Creatine monohydrate is the most effective and most studied form</li>
          </ul>

          <div className="my-8">
            <img 
              src="https://readdy.ai/api/search-image?query=Creatine%20supplement%20mixed%20in%20shaker%20bottle%20with%20protein%20shake%2C%20gym%20background%2C%20clean%20and%20simple%2C%20professional%20product%20photography%2C%20bright%20natural%20lighting%2C%20realistic%20style%2C%20centered%20composition%2C%20isolated%20on%20white%20background&width=800&height=500&seq=creatine5&orientation=landscape"
              alt="Creatine shake"
              className="w-full h-64 object-cover rounded-lg"
            />
          </div>

          <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">The Bottom Line</h3>
          <p className="text-gray-700 leading-relaxed">
            Creatine isn't just for bodybuilders — it's a science-backed supplement that supports energy, recovery, muscle repair, and overall performance. If you're looking to feel less sore, recover faster, and get more out of your workouts, creatine is one of the simplest additions you can make.
          </p>
        </div>
      );
    }

    if (articleId === 'article-1') {
      return (
        <div className="space-y-6">
          {/* ... existing code ... */}
        </div>
      );
    }
  };

  return (
    <div className="px-4 py-6">
      <div 
        className="prose prose-lg max-w-none text-gray-800 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: content }}
        style={{
          fontSize: '16px',
          lineHeight: '1.7'
        }}
      />
      
      <style jsx>{`
        .prose h2 {
          font-size: 1.5rem;
          font-weight: 700;
          margin: 2rem 0 1rem 0;
          color: #111827;
        }
        
        .prose p {
          margin-bottom: 1.5rem;
          color: #374151;
        }
        
        .prose p:last-child {
          margin-bottom: 0;
        }
      `}</style>
    </div>
  );
};

export default ArticleContent;
