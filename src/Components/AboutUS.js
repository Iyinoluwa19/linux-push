import React, { useState, useEffect } from "react"; 
import "../Styles/AboutUs.css";
import { FaGithub, FaTwitter, FaLinkedin, FaEnvelope } from "react-icons/fa";
import AboutUsSkeleton from "./SkeletonAboutUs";


const AboutUS = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
   
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);

  if (loading) {
    return <AboutUsSkeleton />;
  }
  
  return (
    <div className="about-main">
      <h1 className="about-title">About<span> IYINS BLOG</span></h1>
      <p className="about-subtitle">
        Sharing Tech related news, building community, inspiring innovation.
      </p>
      <div className="about-content">
        <div className="about-profile-card">
          <img
            className="about-profile-img"
            src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png"
            alt="IYIN Avatar"
          />
          <h2 className="about-profile-name">IYIN</h2>
          <div className="about-profile-role">
            Front-end Developer
          </div>
          <div className="about-profile-tags">
            <span>React</span>
            <span>HTML</span>
            <span>CSS</span>
            <span>Github</span>
          </div>
          <div className="about-profile-social">
            <a href="https://github.com/" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
            <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
            <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
            <a href="mailto:idowuiyin@email.com"><FaEnvelope /></a>
          </div>
        </div>
        <div className="about-profile-bio">
          <h2>About the Blogger</h2>
          <p>
            Hi! I'm IYIN, a passionate front-end developer with a years of experience building web applications and sharing knowledge with the developer community. I believe that the best way to learn is by teaching others, which is why I started this blog.
          </p>
          <h3>My Journey</h3>
          <p>
            I started my career as a frontend developer, fell in love with HTML, and then went on to learn other frontend languages like CSS and JavaScript, and other frameworks like React. Over the years, I've worked on a variety of projects. Each project has taught me something new and helped me grow as a developer.
          </p>
        </div>
      </div>
      <div className="about-blog-section">
        <div className="about-blog-card">
          <h2>About This Blog</h2>
          <p>
            IYINS BLOG was created with a simple mission: to make Tech and AI related news more accessible and share practical insights from real-world experience. Whether you're a beginner just starting your coding journey or an experienced developer looking to stay updated with the latest trends, you'll find something valuable here.
          </p>
          <p>We cover a wide range of topics including:</p>
          <ul>
            <li>Modern news on the latest technology</li>
            <li>Startups, Bootcamps</li>
            <li>Performance optimization techniques</li>
            <li>DevOps and deployment strategies</li>
            <li>Career advice for developers</li>
            <li>Industry trends and emerging technologies</li>
          </ul>
          <p>
            Every article is written based on latest technology used and pratical solutions to common problems in web development and the tech world.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutUS;