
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

export default function Header5({ scroll, handleMobileMenu, handleSidebar }: Header1Props) {

  return (
    <>
      {/* main header */}
      <header className={`main-header header-style-five ${scroll ? "fixed-header" : ""}`}>
        <div className="header-lower">
            <div className="outer-box">
                <div className="left-column">
                    <figure className="logo"><Link href="/"><Image src="/assets/images/logo.png" alt="Logo" width={155} height={36} priority /></Link></figure>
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
                </div>
                <div className="menu-right-content">
                    <div className="phone-box">
                        <div className="icon-box"><i className="icon-phone-call"></i></div>
                        <div className="text">
                            <h6>Call Us</h6>
                            <a href="tel:80045678901">+800 45 6789 01</a>
                        </div>
                    </div>
                    <div className="btn-box">
                        <Link href="/appointment" className="theme-btn"><span className="text">Book a Seesion</span><span className="icon"><i className="icon-right"></i></span></Link>
                    </div>
                    <div className="sidebar-toggler" onClick={handleSidebar}><Image src="/assets/images/icons/icon-19.png" alt="Icon" width={22} height={20} priority /></div>
                </div>
            </div>
        </div>

        {/* sticky header */}
        <div className={`sticky-header ${scroll ? "animated slideInDown" : ""}`}>
            <div className="outer-box">
                <div className="left-column">
                    <figure className="logo"><Link href="/"><Image src="/assets/images/logo.png" alt="Logo" width={155} height={36} priority /></Link></figure>
                    <div className="menu-area clearfix">
                        <nav className="main-menu clearfix">
                            <Menu/>
                        </nav>
                    </div>
                </div>
                <div className="menu-right-content">
                    <div className="phone-box">
                        <div className="icon-box"><i className="icon-phone-call"></i></div>
                        <div className="text">
                            <h6>Call Us</h6>
                            <a href="tel:80045678901">+800 45 6789 01</a>
                        </div>
                    </div>
                    <div className="btn-box">
                        <Link href="/appointment" className="theme-btn"><span className="text">Book a Seesion</span><span className="icon"><i className="icon-right"></i></span></Link>
                    </div>
                    <div className="sidebar-toggler" onClick={handleSidebar}><Image src="/assets/images/icons/icon-19.png" alt="Icon" width={22} height={20} priority /></div>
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
