// src/components/SocialNav.jsx

import React from 'react';

const SocialNav = () => {
  return (
    <nav
      className="absolute top-1/4 left-8 flex flex-col-reverse gap-7" 
      aria-label="Mạng xã hội"
    >
      <div className='flex flex-col gap-7'>
        {/* Facebook */}
        <a href="#facebook" className="flex flex-col items-center gap-2 text-white transition-opacity duration-300 hover:opacity-70">
          <i className="fa-brands fa-facebook-f transform rotate-90 text-base"></i>
          <span className="text-xs font-normal tracking-wider uppercase writing-vertical-rl">Facebook</span>
        </a>

        {/* Twitter */}
        <a href="#twitter" className="flex flex-col items-center gap-2 text-white transition-opacity duration-300 hover:opacity-70">
          <i className="fa-brands fa-twitter transform rotate-90 text-base"></i>
          <span className="text-xs font-normal tracking-wider uppercase writing-vertical-rl">Twitter</span>
        </a>

        {/* Instagram */}
        <a href="#instagram" className="flex flex-col items-center gap-2 text-white transition-opacity duration-300 hover:opacity-70">
          <i className="fa-brands fa-instagram transform rotate-90 text-base"></i>
          <span className="text-xs font-normal tracking-wider uppercase writing-vertical-rl">Instagram</span>
        </a>
      </div>

      {/* CSS cho vertical text (writing-mode: vertical-rl) cần được thêm thủ công hoặc trong index.css */}
      <style jsx="true">{`
        .writing-vertical-rl {
          writing-mode: vertical-rl;
          /* Tương đương với side-nav .link-text */
        }
      `}</style>
    </nav>
  );
};

export default SocialNav;