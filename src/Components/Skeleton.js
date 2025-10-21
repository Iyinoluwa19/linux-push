import React from "react";
import "../Styles/Skeleton.css";

const Skeleton= () => {
  return (
    <div className="skeleton-card">
      <div className="skeleton-image"></div>
      <div className="skeleton-content">
        <div className="skeleton-title"></div>
        <div className="skeleton-text"></div>
        <div className="skeleton-button"></div>
        <div className="skeleton-footer"></div>
      </div>
    </div>
  );
};

export default Skeleton;
