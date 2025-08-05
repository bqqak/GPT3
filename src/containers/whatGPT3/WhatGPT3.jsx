import React from 'react';
import Feature from '../../components/feature/Feature';
import './whatGPT3.css';

const WhatGPT3 = () => (
  <div className="gpt3__whatgpt3 section__margin" id="wgpt3">
    <div className="gpt3__whatgpt3-feature">
      <Feature title="What is GPT-3" text="We so opinion friends me message as delight. Whole front do of plate heard oh ought. His defective nor convinced residence own. Connection has put impossible own apartments boisterous. At jointure ladyship an insisted so humanity he. Friendly bachelor entrance to on by." />
    </div>
    <div className="gpt3__whatgpt3-heading">
      <h1 className="gradient__text">The possibilities are beyond your imagination</h1>
      <p>Explore the Library</p>
    </div>
    <div className="gpt3__whatgpt3-container">
      <Feature title="Chatbots" text="Create intelligent, responsive, and natural-sounding chatbots for customer support, virtual assistants, or entertainment." />
      <Feature title="Knowledgebase" text="Automatically generate and manage documentation, FAQs, and support articles — keeping your knowledge up-to-date and accessible." />
      <Feature title="Education" text="Personalize learning experiences, tutor students, and simplify complex topics using conversational AI tailored to every learner." />
    </div>
  </div>
);

export default WhatGPT3;