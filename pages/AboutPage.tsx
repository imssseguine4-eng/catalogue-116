
import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="bg-white p-8 rounded-lg shadow">
      <h1 className="text-3xl font-bold mb-4">About Us</h1>
      <div className="space-y-4 text-gray-700">
        <p>
          Welcome to the official blog for CatalogueThisWeek.com! We are a dedicated team of bargain hunters and tech enthusiasts passionate about helping people save money on their everyday expenses.
        </p>
        <p>
          Our main website, <a href="https://cataloguethisweek.com/" className="text-blue-600 hover:underline">cataloguethisweek.com</a>, was founded on a simple principle: make grocery shopping easier and more affordable for everyone. We aggregate weekly supermarket catalogues from dozens of retailers across multiple countries, presenting them in a clean, easy-to-browse format.
        </p>
        <p>
          This blog is an extension of our mission. Here, we share in-depth guides, money-saving tips, and highlight the best deals of the week to help you become a smarter shopper. Thank you for joining our community!
        </p>
      </div>
    </div>
  );
};

export default AboutPage;
