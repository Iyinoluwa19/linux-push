import React from "react";
import "../Styles/ArticleDetailsSkeleton.css";

const ArticleDetailsSkeleton = () => (
  <div className="article-details skeleton">
    <div className="skeleton-title"></div>
    <div className="skeleton-image"></div>
    <div className="skeleton-content"></div>
    <div className="skeleton-date"></div>
    <div className="skeleton-back-btn"></div>
  </div>
);

export default ArticleDetailsSkeleton;