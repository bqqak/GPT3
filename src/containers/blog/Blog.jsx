import React from 'react';
import Article from '../../components/article/Article';
import { blog01, revolution, blog04, sam, futureai } from './imports';
import './blog.css';

const Blog = () => (
  <div className="gpt3__blog section__padding" id="blog">
    <div className="gpt3__blog-heading">
      <h1 className="gradient__text">A lot is happening, <br /> We are blogging about it.</h1>
    </div>
    <div className="gpt3__blog-container">
      <div className="gpt3__blog-container_groupA">
        <Article imgUrl={blog01} date="Jul 25, 2020" text="GPT-3: Welcome to the future" link="https://medium.com/@cimminelli/gpt-3-welcome-to-the-future-c4cf824f4415" />
      </div>
      <div className="gpt3__blog-container_groupB">
        <Article imgUrl={revolution} date="Feb 22, 2021" text="The GPT-3 language model, revolution or evolution?" link="https://hellofuture.orange.com/en/the-gpt-3-language-model-revolution-or-evolution/" />
        <Article imgUrl={futureai} date="Sep 26, 2021" text="The Future With OpenAI GPT-3" link="https://www.artiba.org/blog/artificial-intelligence-innovation-the-future-with-openai-gpt-3" />
        <Article imgUrl={blog04} date="Dec 15, 2020" text="GPT-3: What’s it good for?" link="https://www.cambridge.org/core/journals/natural-language-engineering/article/gpt3-whats-it-good-for/0E05CFE68A7AC8BF794C8ECBE28AA990" />
        <Article imgUrl={sam} date="Aug 17, 2020" text="The untold story of GPT-3 is the transformation of OpenAI" link="https://bdtechtalks.com/2020/08/17/openai-gpt-3-commercial-ai/"/>
      </div>
    </div>
  </div>
);

export default Blog;