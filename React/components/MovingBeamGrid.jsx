import React from 'react';
import './MovingBeamGrid.css';

export default function MovingBeamGrid({ className = '', style = {} }) {
  return (
    <div className={`moving-beam-grid ${className}`} style={style} aria-hidden="true">
      {/* Moving Vertical Beams */}
      <div className="beam-track beam-vertical beam-v-1">
        <div className="beam-head" />
      </div>
      <div className="beam-track beam-vertical beam-v-2">
        <div className="beam-head" />
      </div>
      <div className="beam-track beam-vertical beam-v-3">
        <div className="beam-head" />
      </div>

      {/* Moving Horizontal Beams */}
      <div className="beam-track beam-horizontal beam-h-1">
        <div className="beam-head" />
      </div>
      <div className="beam-track beam-horizontal beam-h-2">
        <div className="beam-head" />
      </div>
      <div className="beam-track beam-horizontal beam-h-3">
        <div className="beam-head" />
      </div>

      {/* Grid Intersection Glowing Pings */}
      <div className="beam-ping ping-1" />
      <div className="beam-ping ping-2" />
      <div className="beam-ping ping-3" />
    </div>
  );
}
