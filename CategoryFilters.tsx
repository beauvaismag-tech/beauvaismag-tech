
import { useState } from 'react';

interface FilterProps {
  onFiltersChange: (filters: {
    keywords: string;
    datePublished: string;
    timeToRead: string;
    popularity: string;
  }) => void;
}

const CategoryFilters = ({ onFiltersChange }: FilterProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [filters, setFilters] = useState({
    keywords: '',
    datePublished: '',
    timeToRead: '',
    popularity: ''
  });

  const updateFilter = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters = {
      keywords: '',
      datePublished: '',
      timeToRead: '',
      popularity: ''
    };
    setFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  const timeToReadOptions = [
    { value: '', label: 'Any duration' },
    { value: 'under-1', label: 'Under 1 min' },
    { value: 'under-5', label: 'Under 5 mins' },
    { value: 'under-10', label: 'Under 10 mins' },
    { value: 'under-30', label: 'Under 30 mins' },
    { value: 'under-60', label: 'Under 1 hour' }
  ];

  const popularityOptions = [
    { value: '', label: 'Default order' },
    { value: 'most-liked', label: 'Most liked' },
    { value: 'most-loved', label: 'Most loved' },
    { value: 'most-comments', label: 'Most comments' }
  ];

  return (
    <div className="bg-white border-b border-gray-100">
      {/* Filter Toggle Button */}
      <div className="px-4 py-3">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-between w-full"
        >
          <div className="flex items-center space-x-2">
            <i className="ri-filter-3-line text-gray-600"></i>
            <span className="font-medium text-gray-900">Filters</span>
            {(filters.keywords || filters.datePublished || filters.timeToRead || filters.popularity) && (
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            )}
          </div>
          <i className={`ri-arrow-${isExpanded ? 'up' : 'down'}-s-line text-gray-600 transition-transform`}></i>
        </button>
      </div>

      {/* Expanded Filters */}
      {isExpanded && (
        <div className="px-4 pb-4 space-y-4 border-t border-gray-100">
          {/* Keywords Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Keywords</label>
            <div className="relative">
              <input
                type="text"
                value={filters.keywords}
                onChange={(e) => updateFilter('keywords', e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
              <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
            </div>
          </div>

          {/* Date Published */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date Published</label>
            <div className="relative">
              <button
                onClick={() => setShowDatePicker(!showDatePicker)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-left text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {filters.datePublished || 'Select date...'}
              </button>
              <i className="ri-calendar-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
              
              {showDatePicker && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                  <div className="p-3">
                    <input
                      type="date"
                      value={filters.datePublished}
                      onChange={(e) => {
                        updateFilter('datePublished', e.target.value);
                        setShowDatePicker(false);
                      }}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="border-t border-gray-100 p-2">
                    <button
                      onClick={() => {
                        updateFilter('datePublished', '');
                        setShowDatePicker(false);
                      }}
                      className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded"
                    >
                      Clear date
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Time to Read */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Time to Read</label>
            <div className="grid grid-cols-2 gap-2">
              {timeToReadOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => updateFilter('timeToRead', option.value)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filters.timeToRead === option.value
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Popularity */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Popularity</label>
            <div className="space-y-2">
              {popularityOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => updateFilter('popularity', option.value)}
                  className={`w-full px-3 py-2 rounded-lg text-sm font-medium text-left transition-colors ${
                    filters.popularity === option.value
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Clear Filters */}
          {(filters.keywords || filters.datePublished || filters.timeToRead || filters.popularity) && (
            <button
              onClick={clearFilters}
              className="w-full py-2 text-sm text-red-600 hover:text-red-700 font-medium"
            >
              Clear all filters
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default CategoryFilters;
