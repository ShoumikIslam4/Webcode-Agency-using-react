import React from "react";
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <div className="bg-[#F2F4F8]">
      <div className="max-w-6xl py-20 px-5 mx-auto flex flex-col lg:flex-row justify-between items-center">
        {/* Left side content */}
        <div className="lg:w-1/2 text-center lg:text-left">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Creative Wen Design For Business
          </h1>
          <p className="text-gray-600 ">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis
            commodi, repudiandae tempore vero error neque aperiam assumenda!
          </p>
          <div className="flex items-center justify-center md:justify-start  gap-3 mt-4">
            <Link to="" className="btn btn-primary px-6">Get Started</Link>
            <Link to="" className="btn btn-outline btn-primary px-6">Contact Us</Link>
          </div>
        </div>
        {/* Right Side content */}
        <div className="sm:w-[420px] mt-7 w-[350px]">
          <img src="/banner.png" alt="banner image"/>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
