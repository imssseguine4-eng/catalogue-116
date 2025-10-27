
import React from 'react';

const ContactPage: React.FC = () => {
  return (
    <div className="bg-white p-8 rounded-lg shadow">
      <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
      <div className="space-y-4 text-gray-700">
        <p>
          Have questions, feedback, or a suggestion for our blog? We'd love to hear from you.
        </p>
        <p>
          For general inquiries, partnership opportunities, or support related to our main catalogue website, please use the contact form available on <a href="https://cataloguethisweek.com/" className="text-blue-600 hover:underline">cataloguethisweek.com</a> for the fastest response.
        </p>
        <p>
          If you have a specific comment about one of our blog posts, feel free to reach out to our editorial team at <strong className="font-semibold">blog.contact@cataloguethisweek.com</strong>.
        </p>
        <p>
          We do our best to respond to all inquiries within 2-3 business days.
        </p>
      </div>
    </div>
  );
};

export default ContactPage;
