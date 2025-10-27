
import React from 'react';

const Sidebar: React.FC = () => {
  const latestOffers = [
    { name: 'ALDI Offers', url: 'https://cataloguethisweek.com/uk/aldi-offers-this-week/' },
    { name: 'Tesco Offers', url: 'https://cataloguethisweek.com/uk/tesco-offers-this-week/' },
    { name: 'Walmart Flyer', url: 'https://cataloguethisweek.com/ca/walmart-flyer-this-week/' },
    { name: 'Coles Catalogue', url: 'https://cataloguethisweek.com/au/coles-catalogue-this-week/' },
    { name: 'Lidl Ad', url: 'https://cataloguethisweek.com/us/lidl-ad-this-week/' },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-bold border-b pb-2 mb-4">Latest Offers</h3>
        <ul className="space-y-2">
          {latestOffers.map((offer) => (
            <li key={offer.name}>
              <a href={offer.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center group">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 group-hover:text-blue-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
                {offer.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-blue-600 text-white p-6 rounded-lg shadow-lg">
        <h3 className="text-lg font-bold mb-2">Never Miss a Deal!</h3>
        <p className="text-sm">Check the best supermarket deals updated every week on <a href="https://cataloguethisweek.com/" target="_blank" rel="noopener noreferrer" className="font-bold hover:underline">cataloguethisweek.com</a>.</p>
      </div>
    </div>
  );
};

export default Sidebar;
