import React from 'react';
import './MapComponent.css'

const MapComponent = () => {
  return (
    <div className="map-container">
      <iframe 
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d38870.78179853712!2d13.35482232789493!3d52.489566567523376!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a84f9c15aa8d03%3A0x6cdeb443faff012e!2zTWFtw6EgQ2Fmw6kgQmFy!5e0!3m2!1sen!2sde!4v1716228789951!5m2!1sen!2sde" 
        // width="500" 
        // height="300" 
        width="100%"
        height="100%"
        style={{ border: 0 }} 
        allowFullScreen="" 
        loading="lazy" 
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
};

export default MapComponent;