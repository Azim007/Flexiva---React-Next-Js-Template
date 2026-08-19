'use client'
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

type MobileMenuProps = {
  isSidebar: boolean;
  handleMobileMenu: () => void;
};

export default function MobileMenu({ handleMobileMenu }: MobileMenuProps) {
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);

  const toggleDropdown = (key: number) => {
    if (activeDropdown === key) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(key);
    }
  };

  return (
    <>
      {/* Mobile Menu */}
      <div className="mobile-menu">
        <div className="menu-backdrop" onClick={handleMobileMenu} />
        <div className="close-btn" onClick={handleMobileMenu}>
          <span className="icon-close" />
        </div>
        <nav className="menu-box">
          <div className="nav-logo">
            <Link href="/"><Image src="/assets/images/logo.png" alt="Logo Image" width={166} height={36} priority /></Link>
          </div>
          <div className="menu-outer">
            <ul className="navigation clearfix">

              {/* Home */}
              <li className={`dropdown ${activeDropdown === 1 ? "current" : ""}`}>
                <Link href="/#">Home</Link>
                <ul style={{ display: activeDropdown === 1 ? "block" : "none" }}>
                  <li><Link href="/" onClick={handleMobileMenu}>Home Page 01</Link></li>
                  <li><Link href="/index-2" onClick={handleMobileMenu}>Home Page 02</Link></li>
                  <li><Link href="/index-3" onClick={handleMobileMenu}>Home Page 03</Link></li>
                  <li><Link href="/index-4" onClick={handleMobileMenu}>Home Page 04</Link></li>
                  <li><Link href="/index-5" onClick={handleMobileMenu}>Home Page 05</Link></li>
                </ul>
                <div className={`dropdown-btn ${activeDropdown === 1 ? "open" : ""}`} onClick={() => toggleDropdown(1)}>
                  <span className="icon-right" />
                </div>
              </li>

              {/* About */}
              <li className={`dropdown ${activeDropdown === 2 ? "current" : ""}`}>
                <Link href="/#">About</Link>
                <ul style={{ display: activeDropdown === 2 ? "block" : "none" }}>
                  <li><Link href="/about" onClick={handleMobileMenu}>About Us</Link></li>
                  <li><Link href="/team" onClick={handleMobileMenu}>Our Team</Link></li>
                  <li><Link href="/testimonials" onClick={handleMobileMenu}>Testimonials</Link></li>
                  <li><Link href="/faq" onClick={handleMobileMenu}>Faq&apos;s</Link></li>
                  <li><Link href="/error" onClick={handleMobileMenu}>404</Link></li>
                </ul>
                <div className={`dropdown-btn ${activeDropdown === 2 ? "open" : ""}`} onClick={() => toggleDropdown(2)}>
                  <span className="icon-right" />
                </div>
              </li>

              {/* Services */}
              <li className={`dropdown ${activeDropdown === 3 ? "current" : ""}`}>
                <Link href="/#">Services</Link>
                <ul style={{ display: activeDropdown === 3 ? "block" : "none" }}>
                  <li><Link href="/services" onClick={handleMobileMenu}>All Services 01</Link></li>
                  <li><Link href="/services-2" onClick={handleMobileMenu}>All Services 02</Link></li>
                  <li><Link href="/service-details" onClick={handleMobileMenu}>Pain & Recovery</Link></li>
                  <li><Link href="/service-details-2" onClick={handleMobileMenu}>Movement & Therapy</Link></li>
                  <li><Link href="/service-details-3" onClick={handleMobileMenu}>Injury & Sports Care</Link></li>
                  <li><Link href="/service-details-4" onClick={handleMobileMenu}>Spine & Posture</Link></li>
                  <li><Link href="/service-details-5" onClick={handleMobileMenu}>Electrotherapy Treatment</Link></li>
                  <li><Link href="/service-details-6" onClick={handleMobileMenu}>Chiropractic Rehabilitation</Link></li>
                </ul>
                <div className={`dropdown-btn ${activeDropdown === 3 ? "open" : ""}`} onClick={() => toggleDropdown(3)}>
                  <span className="icon-right" />
                </div>
              </li>

              {/* Patients */}
              <li className={`dropdown ${activeDropdown === 4 ? "current" : ""}`}>
                <Link href="/#">Patients</Link>
                <ul style={{ display: activeDropdown === 4 ? "block" : "none" }}>
                  <li><Link href="/patients" onClick={handleMobileMenu}>New Patient</Link></li>
                  <li><Link href="/appointment" onClick={handleMobileMenu}>Appointment</Link></li>
                  <li><Link href="/case" onClick={handleMobileMenu}>Case Studies</Link></li>
                </ul>
                <div className={`dropdown-btn ${activeDropdown === 4 ? "open" : ""}`} onClick={() => toggleDropdown(4)}>
                  <span className="icon-right" />
                </div>
              </li>

              {/* Blog */}
              <li className={`dropdown ${activeDropdown === 5 ? "current" : ""}`}>
                <Link href="/#">Blog</Link>
                <ul style={{ display: activeDropdown === 5 ? "block" : "none" }}>
                  <li><Link href="/blog" onClick={handleMobileMenu}>2 Columns</Link></li>
                  <li><Link href="/blog-2" onClick={handleMobileMenu}>3 Columns</Link></li>
                  <li><Link href="/blog-3" onClick={handleMobileMenu}>List View</Link></li>
                  <li><Link href="/blog-details" onClick={handleMobileMenu}>Single Post</Link></li>
                </ul>
                <div className={`dropdown-btn ${activeDropdown === 5 ? "open" : ""}`} onClick={() => toggleDropdown(5)}>
                  <span className="icon-right" />
                </div>
              </li>
              
              <li><Link href="/contact" onClick={handleMobileMenu}>Contact</Link></li>
            </ul>
          </div>

          <div className="contact-info">
              <h4>Contact Info</h4>
              <ul>
                  <li>Chicago 12, Melborne City, USA</li>
                  <li><Link href="tel:+8801682648101">+88 01682648101</Link></li>
                  <li><Link href="mailto:info@example.com">info@example.com</Link></li>
              </ul>
          </div>

          {/* Social Links */}
          <div className="social-links">
            <ul className="clearfix">
              <li><Link href="/#"><span className="fab fa-twitter" /></Link></li>
              <li><Link href="/#"><span className="fab fa-facebook-square" /></Link></li>
              <li><Link href="/#"><span className="fab fa-pinterest-p" /></Link></li>
              <li><Link href="/#"><span className="fab fa-instagram" /></Link></li>
              <li><Link href="/#"><span className="fab fa-youtube" /></Link></li>
            </ul>
          </div>

        </nav>
      </div>

      {/* Overlay */}
      <div
        className="nav-overlay"
      />
    </>
  );
}
