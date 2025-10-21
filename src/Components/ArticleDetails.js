import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import DOMPurify from "dompurify";
import ArticleDetailsSkeleton from "./ArticleDetailsSkeleton";
import "../Styles/ArticleDetails.css";
import { FaArrowLeft } from "react-icons/fa";

const ArticleDetails = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  if (loading || !state?.article) {
    return <ArticleDetailsSkeleton />;
  }

  const { article } = state;
  const title = DOMPurify.sanitize(article.title.rendered);
  const content = DOMPurify.sanitize(article.content.rendered);

  return (
    <div className="article-details">
      <h1 dangerouslySetInnerHTML={{ __html: title }} />
      
      {article.jetpack_featured_media_url && (
        <img
          src={article.jetpack_featured_media_url}
          alt="Featured"
          className="article-image"
        />
      )}
      <div className="article-content" dangerouslySetInnerHTML={{ __html: content }} />
      <p>
        <strong>Published on:</strong>{" "}
        {new Date(article.date).toLocaleDateString()}
      </p>
      <button className="back-button" onClick={() => navigate("/bloglists")}>
      <FaArrowLeft /> Back to Home
      </button>
    </div>
  );
};

export default ArticleDetails;