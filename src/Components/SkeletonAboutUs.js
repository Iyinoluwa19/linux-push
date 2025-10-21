import React from 'react';
import "../Styles/SkeletonAboutUs.css";
const AboutUsSkeleton = () => {
  return (
    <div className="about-main">
      <div className="skeleton skeleton-text" style={{width: '200px', height: '32px', margin: '0 auto 8px'}}></div>
      <div className="skeleton skeleton-text" style={{width: '300px', height: '20px', margin: '0 auto 40px'}}></div>
      
      <div className="about-content">
        <div className="about-profile-card">
          <div className="skeleton skeleton-profile"></div>
          <div className="skeleton skeleton-name"></div>
          <div className="skeleton skeleton-role"></div>
          <div className="skeleton-tags">
            <div className="skeleton skeleton-tag"></div>
            <div className="skeleton skeleton-tag"></div>
            <div className="skeleton skeleton-tag"></div>
          </div>
        </div>

        <div className="about-profile-bio">
          <div className="skeleton skeleton-text" style={{width: '150px', marginBottom: '20px'}}></div>
          {[...Array(3)].map((_, i) => (
            <div key={i} className="skeleton skeleton-text skeleton-text-short"></div>
          ))}
          
          <div className="skeleton skeleton-text" style={{width: '120px', margin: '30px 0 20px'}}></div>
          {[...Array(2)].map((_, i) => (
            <div key={i} className="skeleton skeleton-text skeleton-text-short"></div>
          ))}
        </div>
      </div>

      <div className="about-blog-section">
        <div className="about-blog-card">
          <div className="skeleton skeleton-text" style={{width: '180px', marginBottom: '20px'}}></div>
          {[...Array(4)].map((_, i) => (
            <div key={i} className="skeleton skeleton-text"></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutUsSkeleton;