import React from "react";
import people from "../../assets/people.png";
import ai from "../../assets/ai.png";
import "./header.css";
const Header = () => {
  function handleMenuToggle() {
    alert("Sorry, this feature is not implemented yet!");
  } 
  return (
    <div className="gpt3__header section__padding" id="home">
      <div className="gpt3__header-content">
        <h1 className="gradient__text">
          Unlock the Future with GPT-3 by OpenAI
        </h1>
        <p>
          Looking for help on your journey? We make it easy and enjoyable. Every
          step brings growth, every change brings opportunity — let's move
          forward together.
        </p>

        <div className="gpt3__header-content__input">
          <input type="email" placeholder="Your Email Address" />
          <button type="button" onClick={ handleMenuToggle }>Get Started</button>
        </div>

        <div className="gpt3__header-content__people">
          <img src={people} alt="people" />
          <p>1,600 people requested access a visit in last 24 hours</p>
        </div>
      </div>
      <div className="gpt3__header-image">
        <img src={ai} alt="ai" />
      </div>
    </div>
  );
};

export default Header;
