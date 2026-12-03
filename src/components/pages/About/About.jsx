import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './About.css';
import star1 from '../../../images/star-eats-1.jpg';
import star2 from '../../../images/star-eats-2.jpg';
import star3 from '../../../images/star-eats-3.jpg';
import star4 from '../../../images/star-eats-4.jpg';
import star5 from '../../../images/star-eats-5.jpg';
import star6 from '../../../images/star-eats-6.jpg';
import AlPies from '../../../images/pies-1.jpg';

function About() {
  useEffect(() => {
    AOS.init({ duration: 1200 });
    AOS.refresh();
  }, []);

  return (
    <div className="story-container">
      <div className="story-content">
        <h1 className="about-h1">Rock and Roll Pie Kitchen. The True Story</h1>
        <img className="our-hero" src={AlPies} alt="Alex Wright Rock n Pie Boss" data-aos="zoom-in-up" />
        <p className="about-p" data-aos="fade-up">The illicit love spawn of Local Rock and Roll Icon Sir Alexander Wright. That’s Right. Wright?</p>
        <div className="img-box">
          <img className="our-heroes" src={star1} alt="Alex Wright Rock n Pie Boss" data-aos="zoom-in-left" />
          <img className="our-heroes" src={star2} alt="Alex Wright Rock n Pie Boss" data-aos="zoom-in-right" />
        </div>
        <p className="about-p" data-aos="fade-up">There is nothing better than shredding your air guitar, howling at the moon and getting lost in the music…..except for perhaps wrapping your juicy lips around one of the great rock and roll God’s finest creations. The Humble pie. Not the Steve Marriot rock group you numpties. A Steaming hot, deliciously nutritious vessel for an intoxicating expression of culinary experimentation pie.</p>
        <p className="about-p" data-aos="fade-up">The pie is comfort food like no other. Homely, understated and underrated. But somehow open to a world of exotic possibilities. We love to eat. We love to bake. We love to experiment. Nothing beats the cosmic joy of discovering flavours to combine and entwine inside a golden work of crispy edible art. Our rock and Roll pies are a passion, a flight of fancy and a labour of love.</p>
        <div className="img-box">
          <img className="our-heroes" src={star3} alt="Alex Wright Rock n Pie Boss" data-aos="zoom-in-left" />
          <img className="our-heroes" src={star4} alt="Alex Wright Rock n Pie Boss" data-aos="zoom-in-right" />
        </div>
        <p className="about-p" data-aos="fade-up">Wash them down with a carefully selected beer, a glass of red wine, a dry cider…..and a banging tune!!! In short these pies Rock.</p>
      </div>
    </div>
  );
}

export default About;