import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import "./index.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-links">
          <div className="footer-column">
            <a href="/faq">FAQ</a>
            <a href="/investor">Investor Relations</a>
            <a href="/ways-to-watch">Ways to Watch</a>
            <a href="/corporate-info">Corporate Information</a>
            <a href="/movies">Movies</a>
          </div>
          <div className="footer-column">
            <a href="/help-center">Help Center</a>
            <a href="/jobs">Jobs</a>
            <a href="/terms">Terms of Use</a>
            <a href="/contact">Contact Us</a>
          </div>
          <div className="footer-column">
            <a href="/account">Account</a>
            <a href="/redeem-gift">Redeem Gift Cards</a>
            <a href="/privacy">Privacy</a>
            <a href="/speed-test">Speed Test</a>
          </div>
          <div className="footer-column">
            <a href="/media-center">Media Center</a>
            <a href="/buy-gift">Buy Gift Cards</a>
            <a href="/cookie-preferences">Cookie Preferences</a>
            <a href="/legal-notices">Legal Notices</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 MovieZone. All rights reserved.</p>
          <div className="footer-socials">
            <a href="https://facebook.com"><FaFacebookF /></a>
            <a href="https://twitter.com"><FaTwitter /></a>
            <a href="https://instagram.com"><FaInstagram /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
