import React from 'react';
import { Clock } from 'lucide-react';
import './Blogs.css';
import { LandingHeader } from './LandingHeader';
import Footer from '../../consulting-section/components/Footer';

const Blogs = () => {
  return (
    <div className="article-page">
        <LandingHeader />
      <div className="article-container">
        <div className="hero-section"> 
          <h1 className="coming-soon-title">
            Coming Soon
          </h1>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Blogs;