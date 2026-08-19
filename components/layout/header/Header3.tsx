
import Link from "next/link";
import Image from "next/image";
import MobileMenu from "../MobileMenu";
import Menu from "../Menu";

// ✅ Define props type
type Header1Props = {
  scroll: boolean;
  handleMobileMenu: () => void;
  handleSidebar: () => void;
};

export default function Header3({ scroll, handleMobileMenu, handleSidebar }: Header1Props) {

  return (
    <>
      {/* main header */}
      <header className={`main-header header-style-three ${scroll ? "fixed-header" : ""}`}>
        
        <div className="header-top-two">
            <div className="top-inner">
                <div className="left-column">
                    <div className="single-info">
                        <div className="icon-box"><i className="icon-gps"></i></div>
                        <h6>Address <span>34 Sunset Blvd, LA, CA 90015</span></h6>
                    </div>
                    <div className="single-info">
                        <div className="icon-box"><i className="icon-phone-call"></i></div>
                        <h6>Call us <Link href="tel:80045678901">+800 45 6789 01</Link></h6>
                    </div>
                </div>
                <div className="right-column">
                    <div className="single-info">
                        <div className="icon-box"><i className="icon-mail"></i></div>
                        <h6>Mail us <Link href="mailto:helpteam@example.com">helpteam@example.com</Link></h6>
                    </div>
                    <ul className="social-links">
                        <li><Link href="index-3.html"><i className="icon-facebook-app-symbol"></i></Link></li>
                        <li><Link href="index-3.html"><i className="icon-instagram"></i></Link></li>
                        <li><Link href="index-3.html"><i className="icon-twitter"></i></Link></li>
                        <li><Link href="index-3.html"><i className="icon-youtube"></i></Link></li>
                    </ul>
                </div>
            </div>
        </div>
        
        <div className="header-lower">
            <div className="outer-box">
                <div className="left-column">
                    <figure className="logo"><Link href="/index-3"><Image src="/assets/images/logo.png" alt="Logo" width={155} height={36} priority /></Link></figure>
                </div>
                <div className="menu-area">
                    
                    <div className="mobile-nav-toggler" onClick={handleMobileMenu}>
                        <i className="icon-bar"></i>
                        <i className="icon-bar"></i>
                        <i className="icon-bar"></i>
                    </div>
                    <nav className="main-menu navbar-expand-md navbar-light">
                        <div className="collapse navbar-collapse show clearfix" id="navbarSupportedContent">
                            <Menu/>
                        </div>
                    </nav>
                </div>
                <div className="menu-right-content">
                    <div className="btn-box">
                        <Link href="/appointment" className="theme-btn"><span className="text">Book a Seesion</span><span className="icon"><i className="icon-right"></i></span></Link>
                    </div>
                    <div className="sidebar-toggler" onClick={handleSidebar}><Image src="/assets/images/icons/icon-19.png" alt="Icon" width={22} height={20} priority /></div>
                </div>
            </div>
        </div>

        {/* sticky header */}
        <div className={`sticky-header ${scroll ? "animated slideInDown" : ""}`}>
            <div className="outer-container pl_30 pr_30">
                <div className="outer-box">
                    <div className="left-column">
                    <figure className="logo"><Link href="/index-3"><Image src="/assets/images/logo.png" alt="Logo" width={155} height={36} priority /></Link></figure>
                </div>
                    <div className="menu-area clearfix">
                        <nav className="main-menu clearfix">
                            <Menu/>
                        </nav>
                    </div>
                    <div className="menu-right-content">
                        <div className="btn-box">
                            <Link href="/appointment" className="theme-btn"><span className="text">Book a Seesion</span><span className="icon"><i className="icon-right"></i></span></Link>
                        </div>
                        <div className="sidebar-toggler" onClick={handleSidebar}><Image src="/assets/images/icons/icon-19.png" alt="Icon" width={22} height={20} priority /></div>
                    </div>
                </div>
            </div>
        </div>

        {/* ✅ Fixed MobileMenu props */}
        <MobileMenu
          isSidebar={false}
          handleMobileMenu={handleMobileMenu}
        />
      </header>
    </>
  );
}
