import { sdk } from '@lib/config';
import { listCategories } from '@lib/data/categories';
import React from 'react';

interface BannerProps {
  title: string;
  description: string;
  buttonText: string;
  backgroundImage?: string;
}

const Banner: React.FC<BannerProps> = async ({ title, description, buttonText, backgroundImage }) => {
  // const response = await listCategories();

  // console.log(response, ': DDDDDDD');
  return (
    <div
      className="relative w-full h-[500px] bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black bg-opacity-30"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{title}</h1>
        <p className="text-lg md:text-xl mb-6 max-w-2xl mx-auto">{description}</p>
        <a
          href="/shop"
          className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
        >
          {buttonText}
        </a>
      </div>
    </div>
  );
};

export default Banner;