
import React from 'react';

const OffersPage: React.FC = () => {
  return (
    <div className="bg-white p-8 rounded-lg shadow">
      <h1 className="text-3xl font-bold mb-4">Our Supermarket Offers</h1>
      <div className="space-y-4 text-gray-700">
        <p>
          At CatalogueThisWeek, our core mission is to bring you the most up-to-date weekly catalogues and flyers from all your favorite supermarkets. We cover deals from countries around the world, including Australia, Canada, the United Kingdom, the United States, and more.
        </p>
        <p>
          This blog supports our main site by providing you with strategies and tips to make the most of these offers. To see the latest deals and browse the catalogues directly, please visit our main platform.
        </p>
        <div className="mt-6">
          <a href="https://cataloguethisweek.com/" target="_blank" rel="noopener noreferrer" className="inline-block bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors">
            View All Offers Now
          </a>
        </div>
      </div>
    </div>
  );
};

export default OffersPage;
