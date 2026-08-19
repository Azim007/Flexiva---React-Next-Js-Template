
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

export default function Header2({ scroll, handleMobileMenu, handleSidebar }: Header1Props) {

  return (
    <>
      {/* main header */}
      <header className={`main-header header-style-two ${scroll ? "fixed-header" : ""}`}>
        
        <div className="header-lower">
            <div className="outer-box">
                <div className="left-column">
                    <figure className="logo"><Link href="/index-2"><Image src="/assets/images/logo-2.png" alt="Logo" width={155} height={36} priority /></Link></figure>
                    <div className="sidebar-toggler" onClick={handleSidebar}><Image src="/assets/images/icons/icon-5.png" alt="Icon" width={18} height={16} priority /></div>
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
                    <div className="btn-box">
                        <div className="icon-box"><i className="icon-calender"></i></div>
                        <Link href="/appointment"><span className="sub-title">Book Appointment</span><i className="icon-right"></i></Link>
                    </div>
                </div>
                <div className="menu-right-content">
                    <div className="support-box">
                        <div className="icon-box"><i className="icon-phone-call"></i></div>
                        <div className="inner">
                            <span>Call us</span>
                            <Link href="tel:+8004567890102">+800 45 6789 01 & 02</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* sticky header */}
        <div className={`sticky-header ${scroll ? "animated slideInDown" : ""}`}>
            <div className="outer-box pl_30 pr_30">
                <div className="left-column">
                    <figure className="logo"><Link href="/index-2"><Image src="/assets/images/logo-2.png" alt="Logo" width={155} height={36} priority /></Link></figure>
                    <div className="sidebar-toggler" onClick={handleSidebar}><Image src="/assets/images/icons/icon-5.png" alt="Icon" width={18} height={16} priority /></div>
                </div>
                <div className="menu-area clearfix">
                    <nav className="main-menu clearfix">
                        <Menu/>
                    </nav>
                    <div className="btn-box">
                        <div className="icon-box"><i className="icon-calender"></i></div>
                        <Link href="/appointment"><span className="sub-title">Book Appointment</span><i className="icon-right"></i></Link>
                    </div>
                </div>
                <div className="menu-right-content">
                    <div className="support-box">
                        <div className="icon-box"><i className="icon-phone-call"></i></div>
                        <div className="inner">
                            <span>Call us</span>
                            <Link href="tel:+8004567890102">+800 45 6789 01 & 02</Link>
                        </div>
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
