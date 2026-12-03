import React from 'react';
import './VideoPage.css';
import Trailer from '../../../videos/rock-n-roll-pies.mp4'

function VideoPage() {
  return (
    <div className="video-page-container">
        <div className="vid-box">
        <video src={Trailer} autoPlay loop controls />
      </div>
    </div>
  );
}

export default VideoPage;