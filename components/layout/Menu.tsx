

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Menu() {
  const pathname = usePathname();

  // Checks if a path is active
  const isActive = (path: string) => pathname === path;

  // Checks if a parent dropdown should be active
  const isDropdownActive = (paths: string[]) => paths.some((path) => pathname.startsWith(path));

  return (
    <ul className="navigation clearfix">

        {/* Home */}
        <li className={`dropdown ${isDropdownActive([
            "/index-2",
            "/index-3",
            "/index-4",
            "/index-5"
            ]) || isActive("/")
            ? "current"
            : ""
        }`}>
            <Link href="#">Home</Link>
            <div className="megamenu">
              <div className="single-item">
                <div className="image-box">
                  <Link href="/">
                    <Image src="/assets/images/resource/menu-1.jpg" alt="Menu Image" width={400} height={500} priority />
                  </Link>
                </div>

                <h4 className={isActive("/") ? "current" : ""}>
                  <Link href="/">Home Page 01</Link>
                </h4>
              </div>

              <div className="single-item">
                <div className="image-box">
                  <Link href="/index-2">
                    <Image src="/assets/images/resource/menu-2.jpg" alt="Menu Image" width={400} height={500} priority />
                  </Link>
                </div>

                <h4 className={isActive("/index-2") ? "current" : ""}>
                  <Link href="/index-2">Home Page 02</Link>
                </h4>
              </div>

              <div className="single-item">
                <div className="image-box">
                  <Link href="/index-3">
                    <Image src="/assets/images/resource/menu-3.jpg" alt="Menu Image" width={400} height={500} priority />
                  </Link>
                </div>

                <h4 className={isActive("/index-3") ? "current" : ""}>
                  <Link href="/index-3">Home Page 03</Link>
                </h4>
              </div>

              <div className="single-item">
                <div className="image-box">
                  <Link href="/index-4">
                    <Image src="/assets/images/resource/menu-4.jpg" alt="Menu Image" width={400} height={500} priority />
                  </Link>
                </div>

                <h4 className={isActive("/index-4") ? "current" : ""}>
                  <Link href="/index-4">Home Page 04</Link>
                </h4>
              </div>

              <div className="single-item">
                <div className="image-box">
                  <Link href="/index-5">
                    <Image src="/assets/images/resource/menu-5.jpg" alt="Menu Image" width={400} height={500} priority />
                  </Link>
                </div>

                <h4 className={isActive("/index-5") ? "current" : ""}>
                  <Link href="/index-5">Home Page 05</Link>
                </h4>
              </div>
            </div>
      </li>

      {/* About */}
      <li className={`dropdown ${isDropdownActive(["/about", "/team", "/testimonials", "/faq", "/error"]) ? "current" : ""}`}>
        <Link href="#">About</Link>
        <ul>
          <li className={isActive("/about") ? "current" : ""}><Link href="/about">About Us</Link></li>
          <li className={isActive("/team") ? "current" : ""}><Link href="/team">Our Team</Link></li>
          <li className={isActive("/testimonials") ? "current" : ""}><Link href="/testimonials">Testimonials</Link></li>
          <li className={isActive("/faq") ? "current" : ""}><Link href="/faq">Faq&apos;s</Link></li>
          <li className={isActive("/error") ? "current" : ""}><Link href="/error">404</Link></li>
        </ul>
      </li>

      {/* Services */}
      <li className={`dropdown ${isDropdownActive(["/services", "/services-2", "/service-details", "/service-details-2", "/service-details-3", "/service-details-4", "/service-details-5", "/service-details-6"]) ? "current" : ""}`}>
        <Link href="#">Services</Link>
        <ul>
          <li className={isActive("/services") ? "current" : ""}><Link href="/services">All Services 01</Link></li>
          <li className={isActive("/services-2") ? "current" : ""}><Link href="/services-2">All Services 02</Link></li>
          <li className={isActive("/service-details") ? "current" : ""}><Link href="/service-details">Pain & Recovery</Link></li>
          <li className={isActive("/service-details-2") ? "current" : ""}><Link href="/service-details-2">Movement & Therapy</Link></li>
          <li className={isActive("/service-details-3") ? "current" : ""}><Link href="/service-details-3">Injury & Sports Care</Link></li>
          <li className={isActive("/service-details-4") ? "current" : ""}><Link href="/service-details-4">Spine & Posture</Link></li>
          <li className={isActive("/service-details-5") ? "current" : ""}><Link href="/service-details-5">Electrotherapy Treatment</Link></li>
          <li className={isActive("/service-details-6") ? "current" : ""}><Link href="/service-details-6">Chiropractic Rehabilitation</Link></li>
        </ul>
      </li>

      {/* Patients */}
      <li className={`dropdown ${isDropdownActive(["/patients", "/appointment", "/case"]) ? "current" : ""}`}>
        <Link href="#">Patients</Link>
        <ul>
          <li className={isActive("/patients") ? "current" : ""}><Link href="/patients">New Patient</Link></li>
          <li className={isActive("/appointment") ? "current" : ""}><Link href="/appointment">Appointment</Link></li>
          <li className={isActive("/case") ? "current" : ""}><Link href="/case">Case Studies</Link></li>
        </ul>
      </li>

      {/* Blog */}
      <li className={`dropdown ${isDropdownActive(["/blog", "/blog-2", "/blog-3", "/blog-details"]) ? "current" : ""}`}>
        <Link href="#">Blog</Link>
        <ul>
          <li className={isActive("/blog") ? "current" : ""}><Link href="/blog">2 Columns</Link></li>
          <li className={isActive("/blog-2") ? "current" : ""}><Link href="/blog-2">3 Columns</Link></li>
          <li className={isActive("/blog-3") ? "current" : ""}><Link href="/blog-3">List View</Link></li>
          <li className={isActive("/blog-details") ? "current" : ""}><Link href="/blog-details">Single Post</Link></li>
        </ul>
      </li>
      
      <li className={isActive("/contact") ? "current" : ""}><Link href="/contact">Contact</Link></li>
    </ul>
  );
}
