
import React, { useEffect, useState } from "react";
import axios from "axios";
import BlogCard from "../Components/BlogCard";
import Skeleton from "../Components/Skeleton";
import Pagination from "../Components/pagination";
import "../Styles/BlogList.css";

const POSTS_PER_PAGE = 11;

const BlogList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPosts(currentPage);
  }, [currentPage]);

  const fetchPosts = async (pageNumber) => {
    try {
      setLoading(true);
      setError(null);

      const response = await axios.get(
        `https://techcrunch.com/wp-json/wp/v2/posts?per_page=${POSTS_PER_PAGE}&page=${pageNumber}`
      );

      setPosts(response.data);

      const total = parseInt(response.headers["x-wp-totalpages"], 10);
      setTotalPages(total || 1);
    } catch (error) {
      setError("Failed to load blog posts. Please try again later.");
      console.error("Error fetching posts:", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleclick = () => {
    alert("Thanks for subscribing, we will keep you updated!");
  }



  return (
    <>
      <div className="main-page">
        <div className="article-header">
          <h2 className="heading">Latest Articles</h2>
          <p className="subheading">
            Explore our latest articles on technology, innovation, and more.
          </p>
        </div>


        <div className="blog-grid">
          {loading ? (
            <>
              <Skeleton />
              <Skeleton />
              <Skeleton />
              <Skeleton />
              <Skeleton />
              <Skeleton />
            </>
          ) : error ? (
            <div className="error-message">
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;🥲
              <br />
              {error}
            </div>
          )  : (
            posts.map((article) => (
              <BlogCard key={article.id} article={article} />
            ))
          )}
        </div>

        {!loading && !error > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}

        <form class="form">
        <span class="title">Subscribe to our newsletter.</span>
        <p class="description">Stay updated with the latest articles and exclusive content.</p>
        <div>
          <input placeholder="Enter your email" type="email" name="email" id="email-address"/>
          <button type="submit" onClick={handleclick}>Subscribe</button>
        </div>
      </form>

      </div>
    </>
  );
};

export default BlogList;