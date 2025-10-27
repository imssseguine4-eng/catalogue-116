
import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { articles } from '../data/articles';

const ArticlePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const article = articles.find(a => a.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (article) {
      document.title = `${article.title} | CatalogueThisWeek Blog`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', article.metaDescription);
      }
    }
  }, [article]);

  if (!article) {
    useEffect(() => {
        navigate('/');
    }, [navigate]);
    return null;
  }
  
  const relatedArticles = articles.filter(a => a.slug !== slug).slice(0, 3);

  return (
    <div className="bg-white p-6 sm:p-8 rounded-lg shadow-lg">
      <header className="mb-6 border-b pb-4">
        <p className="text-sm text-gray-500 mb-2">
          <Link to="/" className="hover:underline">Home</Link> / <span className="font-semibold">{article.category}</span>
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">{article.title}</h1>
        <p className="text-md text-gray-600 mt-2">{article.publishDate}</p>
      </header>

      <img src={article.image} alt={article.title} className="w-full h-auto max-h-96 object-cover rounded-lg mb-6" />

      <div className="prose max-w-none text-gray-800" dangerouslySetInnerHTML={{ __html: article.content }} />

      <div className="mt-12 pt-6 border-t">
        <h2 className="text-2xl font-bold mb-4">Related Articles</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedArticles.map(related => (
            <div key={related.slug} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <p className="text-xs text-gray-500">{related.category}</p>
              <h3 className="font-semibold mb-2">
                <Link to={`/articles/${related.slug}`} className="hover:text-blue-600">{related.title}</Link>
              </h3>
              <p className="text-sm text-gray-600">{related.intro.substring(0, 80)}...</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ArticlePage;
