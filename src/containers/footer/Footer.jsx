import React from 'react';
import gpt3Logo from '../../logo.svg';
import './footer.css';

function handleMenuToggle() {
  alert("Sorry, this feature is not implemented yet!"); 
}
const Footer = () => (
  <div className="gpt3__footer section__padding">
    <div className="gpt3__footer-heading">
      <h1 className="gradient__text">Do you want to step in to the future before others</h1>
    </div>

    <div className="gpt3__footer-btn">
      <button onClick={handleMenuToggle}><p>Request Early Access</p></button>
    </div>

    <div className="gpt3__footer-links">
      <div className="gpt3__footer-links_logo">
        <img src={gpt3Logo} alt="gpt3_logo" />
   
      </div>
      <div className="gpt3__footer-links_div">
        <h4>Links</h4>
        <a href="https://www.linkedin.com/in/dastan-karbuzov-88b08035a/"><p>Linkedin</p></a>
        <a href="https://github.com/bqqak/"><p>Github</p></a>
      </div>
      <div className="gpt3__footer-links_div">
        <h4>Company</h4>
        <p>Terms & Conditions </p>
        <p>Privacy Policy</p>
        <p>Contact</p>
      </div>
      <div className="gpt3__footer-links_div">
        <h4>Get in touch</h4>
        <p>beginnerstart@mail.ru</p>
      </div>
    </div>

    <div className="gpt3__footer-copyright">
      <p>@2025 GPT-3. All rights reserved.</p>
    </div>
  </div>
);

export default Footer;