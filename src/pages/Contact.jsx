import "../styles/Home.css";
export default function Contact() {
  return (
    <div className="home-container">
      <div className="profile-card">
        <h2 className="profile-bio">Love to hear from you, Get in touch 🙌❤️</h2>
        <div className="input-style">
          <div className="input-container">
            <div className="input-from">
              <label form="text">Your name</label>
              <input type="text" />
            </div>
            <div className="input-from">
              <label form="text">Your Email</label>
              <input type="email" pattern=".+@example\.com" required />
            </div>
          </div>
          <div className="input-from">
            <label form="userMessage">Message</label>
            <textarea
              type="text"
              id="userMessage"
              name="userMessage"
              placeholder="Type your message here"
            />
          </div>
        </div>

        <button className="btn">Just Send &#8599; </button>
      </div>
    </div>
  );
}
