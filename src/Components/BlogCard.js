import DOMPurify from "dompurify";
import { useNavigate } from "react-router-dom"
import "../Styles/BlogCard.css";
import { IoIosArrowRoundForward } from "react-icons/io";


const BlogCard = ({ article }) => {
  const navigate = useNavigate();
  const title = DOMPurify.sanitize(article.title.rendered.slice(0, 500));
  const excerpt = DOMPurify.sanitize(article.excerpt.rendered);

  const handleReadMore = () => {
    navigate("/articleDetails", { state: { article } }); 
  };

  return (
    <div className="blog-card">
      {article.jetpack_featured_media_url && (
        <img
          src={article.jetpack_featured_media_url}
          alt={article.title.rendered || "Featured"}
          className="blog-image"
        />
      )}
      <div className="blog-content">
        <h2 dangerouslySetInnerHTML={{ __html: title}}></h2>
        <p
          dangerouslySetInnerHTML={{
            __html: excerpt.slice(0, 100) + "...",
          }}
        ></p>
        <div className="blog-footer">
        <p className="read-more" onClick={handleReadMore}>
          Read More <IoIosArrowRoundForward className="arrow"/>
        </p>
          <span>{new Date(article.date).toLocaleDateString()}</span>
        </div>  
      </div>
      
    </div>
  );
};

export default BlogCard;
