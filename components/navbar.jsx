"use client";

import Link from "next/link";

const Navbar = () => {
  return (
    <div className="nav-container">
      <div className="logo">
        <Link href="/">Joe's Portfolio</Link>
      </div>
      <a href="" className="cta-btn">
        <div>Resume</div>
      </a>
    </div>
  );
};

export default Navbar;
