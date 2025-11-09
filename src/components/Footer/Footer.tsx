import { get } from "http";
import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-5 bg-black text-white ">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-sm">
          &copy; {currentYear} Alisher Olimov. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
