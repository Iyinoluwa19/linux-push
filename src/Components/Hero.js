import React from 'react';
import "../Styles/Hero.css";
import { Link } from 'react-router-dom';

import Discover from './Discover';
import { FaBookOpen } from "react-icons/fa6"; 
import { FaUsers } from "react-icons/fa";
import { FaChartLine } from "react-icons/fa";
import { FaCode, FaRobot, FaCloud, FaLaptopCode, FaBriefcase } from "react-icons/fa";
import { useState, useEffect, useRef } from 'react';
import { IoMdTrendingUp } from "react-icons/io";


const Hero = () => {
  const [isHeroVisible, setIsHeroVisible] = useState(false);
  const coverSectionRef = useRef(null);
  const numbersSectionRef = useRef(null);

  useEffect(() => {
    // Animate hero on mount
    setTimeout(() => setIsHeroVisible(true), 100);
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    if (coverSectionRef.current) {
      observer.observe(coverSectionRef.current);
    }
    if (numbersSectionRef.current) {
      observer.observe(numbersSectionRef.current);
    }

    return () => {
      if (coverSectionRef.current) {
        observer.unobserve(coverSectionRef.current);
      }
      if (numbersSectionRef.current) {
        observer.unobserve(numbersSectionRef.current);
      }
    };
  }, []);

  const topics = [
    {
      icon: <FaCode />,
      title: 'Web Development',
      description: 'Deep dives into React, Vue, and modern JavaScript frameworks.'
    },
    {
      icon: <FaRobot />,
      title: 'AI & Machine Learning',
      description: 'Exploring artificial intelligence and practical ML applications.'
    },
    {
      icon: <FaCloud />,
      title: 'DevOps & Cloud',
      description: 'Cloud architecture, Docker, Kubernetes, and CI/CD pipelines.'
    },
    {
      icon: <IoMdTrendingUp />,
      title: 'Tech Trends',
      description: 'Latest industry news and emerging technologies.'
    },
    {
      icon: <FaLaptopCode />,
      title: 'Tutorials & Guides',
      description: 'Step-by-step tutorials for developers of all levels.'
    },
    {
      icon: <FaBriefcase />,
      title: 'Career Growth',
      description: 'Tips for advancing your tech career and interview prep.'
    }
  ];

  return (
    <div className="hero">
      <div className={`hero-title ${isHeroVisible ? 'hero-visible' : ''}`}>
        <div className="hero-header">
        <h1>INSPIRE  & <span className='span'> INFORM</span></h1>
        <p>Discover thought-provoking articles about technology, design, and innovation from industry experts and passionate creators.</p>
        
        <Link to="/bloglists" className="hero-button"><Discover/></Link>
        </div>

        <div className="hero-numbers animate-on-scroll" ref={numbersSectionRef}>
        <div className="number-item">
          <FaBookOpen className="number-icon" />
          <div className="number-content">
            <h2>500+</h2>
            <p>Articles</p>
          </div>
        </div>
        <div className="number-item">
          <FaUsers className="number-icon" />
          <div className="number-content">
            <h2>50K+</h2>
            <p>Readers</p>
          </div>
        </div>
        <div className="number-item">
          <FaChartLine className="number-icon" />
          <div className="number-content">
            <h2>1M+</h2>
            <p>Views</p>
          </div>
        </div>
      </div>

        <div className='hero-image'>
          <img src="./hero-page-image2.png" alt="featured" />
        </div>
      
      </div>
      
      

      <div className="what-we-cover animate-on-scroll" ref={coverSectionRef}>
        <div className="cover-header">
          <h2>What We Cover</h2>
          <p>Dive into a world of technology and AI topics</p>
        </div>
        <div className="topics-grid">
          {topics.map((topic, index) => (
            <div 
              className="topic-card" 
              key={index}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="topic-icon">{topic.icon}</div>
              <h3>{topic.title}</h3>
              <p>{topic.description}</p>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
};

export default Hero;