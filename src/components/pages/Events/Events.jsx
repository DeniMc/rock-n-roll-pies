import React from 'react';
import './Events.css';
import Mama from '../../../images/mama-cafe-poster.jpg';
import MapComponent from '../../MapComponent';

function Events() {
  return (
    <div className="events">
     <h1>Upcoming Gigs</h1>
     <div className="upcoming-content">
      <div className="poster">
      <img src={Mama} alt="Poster for next Event at Mama Cafe"/>
      </div>
      <div className="poster-info">
        <div className="blurb">
          <h3>Friday the 24th of May. 18:00 - till Late </h3>
          <p>We're taking over the wonderful Mama Cafe Bar near Ostkreuz. As Ozzy Osbourne sings, Mama we're coming home. And we're coming home big.</p>
          <p>Rock n Roll Pie Kitchen have put together an incredible, indelible, delectable menu. Our partner Sausagemanneversleeps is supplying Berlin's tastiest and most carefully selected ingredients. Delicious and Unique flavoured Craft Beers from our favourite hard-rocking Berlin Brewery Vagabund </p>
          <p>And it goes without saying that the Tunes will Rock </p>
          <p>Be there or be Square</p>
        </div>
        <div className="location">
         <MapComponent />
          </div>
      </div>

     </div>
     </div>
)
}

export default Events