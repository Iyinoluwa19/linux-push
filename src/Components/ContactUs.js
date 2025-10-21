import "../Styles/ContactUs.css";

const ContactUS = () => {
    return ( 
        <div className="contact-us-container">
        <h1>Contact Us</h1>
        <p>If you have any questions, suggestions, or just want to say hello, feel free to reach out to us!</p>
        <form className="contact-form">
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" name="name" required />
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" required />
          <label htmlFor="message">Message:</label>
          <textarea id="message" name="message" rows="4" required></textarea>
          <button type="submit">Submit</button>
        </form>
        <div className="contact-info">
          <h2>Contact Information</h2>
          <p>Email: idowuiyin@gmail.com</p>
          <p>Phone: +123 456 7890</p>
          <p>Address: 123 Tech Street, Innovation City, Country</p>
        </div>
        </div>

     );
}
 
export default ContactUS;