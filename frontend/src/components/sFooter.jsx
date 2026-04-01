import React from "react";
import "../styles/sFooter.css";

const SFooter = () => {
  return (
    <footer className="footer">

      {/* CENTER TEXT */}
      <div className="footer-text">
        © 2025 ARL Website. All Rights Reserved.
      </div>

      {/* RIGHT ICONS */}
      <div className="footer-icons">
        <img src="/assets/icons/facebook.png" alt="Facebook" />
        <img src="/assets/icons/twitter.png" alt="Twitter" />
        <img src="/assets/icons/instagram.png" alt="Instagram" />
      </div>

    </footer>
  );
};

export default SFooter;
