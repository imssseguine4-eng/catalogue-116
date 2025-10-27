
import React from 'react';
import { Link } from 'react-router-dom';
import { articles } from '../data/articles';
import { Article } from '../types';

const ArticleCard: React.FC<{ article: Article }> = ({ article }) => (
  <article className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
    <Link to={`/articles/${article.slug}`}>
      <img src={article.image} alt={article.title} className="w-full h-48 object-cover" />
    </Link>
    <div className="p-6">
      <p className="text-sm text-gray-500 mb-1">{article.category} &bull; {article.publishDate}</p>
      <h2 className="text-xl font-bold mb-2">
        <Link to={`/articles/${article.slug}`} className="hover:text-blue-600 transition-colors">{article.title}</Link>
      </h2>
      <p className="text-gray-600 mb-4">{article.intro}</p>
      <Link to={`/articles/${article.slug}`} className="font-semibold text-blue-600 hover:text-blue-800 transition-colors">Read More &rarr;</Link>
    </div>
  </article>
);

const HomePage: React.FC = () => {
  return (
    <div className="space-y-12">
      <section className="bg-white p-8 rounded-lg shadow">
        <h1 className="text-3xl font-bold mb-4">Welcome to the CatalogueThisWeek Blog</h1>
        <p className="text-lg text-gray-600">
          Your ultimate resource for discovering the latest <a href="https://cataloguethisweek.com/" className="text-blue-600 hover:underline">Offers This Week</a> from supermarkets across the globe. We provide tips, guides, and insights to help you save money on your weekly shopping.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-6 border-b pb-2">Featured Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {articles.map(article => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
