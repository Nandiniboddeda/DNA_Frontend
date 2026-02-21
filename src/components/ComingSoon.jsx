import React from "react";
import "./ComingSoon.css";

const HeartBackground = () => {
  const heartPath =
    "M280 480 C180 400 60 330 60 210 C60 130 120 70 200 70 C240 70 270 90 280 110 C290 90 320 70 360 70 C440 70 500 130 500 210 C500 330 380 400 280 480Z";

  const ecgPoints =
    "100,290 155,290 175,240 195,340 215,270 230,290 260,290 280,240 300,340 320,270 335,290 365,290 385,240 405,340 425,270 440,290 460,290";

  return (
    <div className="heart-bg">
      <svg
        className="heart-svg"
        viewBox="0 0 560 560"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="hgrad" cx="50%" cy="40%" r="55%">
            <stop offset="0%"  stopColor="#ff2020" stopOpacity="0.14" />
            <stop offset="60%" stopColor="#cc0000" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#fff"   stopOpacity="0" />
          </radialGradient>
          <linearGradient
            id="hstroke"
            x1="0" y1="0" x2="560" y2="560"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%"   stopColor="#ff2020" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#8b0000" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        {/* Pulse rings */}
        <path
          className="pulse1"
          d={heartPath}
          stroke="#cc0000"
          strokeWidth="1.5"
          fill="none"
          strokeOpacity="0.35"
        />
        <path
          className="pulse2"
          d={heartPath}
          stroke="#ff2020"
          strokeWidth="1"
          fill="none"
          strokeOpacity="0.2"
        />

        {/* Heart fill */}
        <path d={heartPath} fill="url(#hgrad)" />

        {/* Heart outline */}
        <path d={heartPath} stroke="url(#hstroke)" strokeWidth="3" fill="none" />

        {/* ECG line inside heart */}
        <polyline
          className="ecg-inside"
          points={ecgPoints}
          stroke="#cc0000"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          strokeOpacity="0.4"
        />
      </svg>
    </div>
  );
};

const ComingSoon = () => {
  return (
    <div className="cs-page">
      {/* Big heart watermark background */}
      <HeartBackground />

      {/* Main content */}
      <div className="text-wrap">
        <div className="row">
          <span className="word coming">COMING</span>
          <div className="divider"></div>
          <span className="word soon">SOON</span>
        </div>

        <div className="line">
          <div className="line-fill"></div>
        </div>

        <p className="tagline">Something extraordinary is on its way</p>
      </div>
    </div>
  );
};

export default ComingSoon;
