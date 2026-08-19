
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

export default function Header1({ scroll, handleMobileMenu, handleSidebar }: Header1Props) {

  return (
    <>
      {/* main header */}
      <header className={`main-header header-style-one ${scroll ? "fixed-header" : ""}`}>
        
        <div className="header-top centred">
            <div className="auto-container">
                <div className="top-inner">
                    <p>Your Path to Pain-Free Living Starts Here.</p>
                    <Link href="/appointment"><span>Book Appointment</span><Image src="/assets/images/icons/icon-1.png" alt="Icon" width={8} height={12} priority /></Link>
                </div>
            </div>
        </div>
        <div className="header-lower">
            <div className="outer-box">
                <div className="left-column">
                    <figure className="logo"><Link href="/"><Image src="/assets/images/logo.png" alt="Logo" width={155} height={36} priority /></Link></figure>
                    <div className="menu-area clearfix">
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
                    <div className="location-box">
                        <div className="icon-box"><Image src="/assets/images/icons/icon-3.png" alt="Icon" width={15} height={18} priority /></div>
                        <Link href="https://www.google.com/maps" target="_blank">Find Our Rehab <br />Centers</Link>
                    </div>
                    <div className="support-box">
                        <h6>Support: <Link href="tel:80045678901">+800 45 6789 01</Link></h6>
                        <div className="icon-box"><Image src="/assets/images/icons/icon-4.png" alt="Icon" width={19} height={18} priority /></div>
                    </div>
                    <div className="sidebar-toggler" onClick={handleSidebar}><Image src="/assets/images/icons/icon-5.png" alt="Icon" width={18} height={16} priority /></div>
                </div>
            </div>
        </div>

        {/* sticky header */}
        <div className={`sticky-header ${scroll ? "animated slideInDown" : ""}`}>
            <div className="outer-box pl_30 pr_30">
                <figure className="logo"><Link href="/"><Image src="/assets/images/logo.png" alt="Logo" width={155} height={36} priority /></Link></figure>
                <div className="menu-area clearfix">
                    <nav className="main-menu clearfix">
                        <Menu/>
                    </nav>
                </div>
                <div className="menu-right-content">
                    <div className="location-box">
                        <div className="icon-box"><Image src="/assets/images/icons/icon-3.png" alt="Icon" width={15} height={18} priority /></div>
                        <Link href="https://www.google.com/maps" target="_blank">Find Our Rehab <br />Centers</Link>
                    </div>
                    <div className="support-box">
                        <h6>Support: <Link href="tel:80045678901">+800 45 6789 01</Link></h6>
                        <div className="icon-box"><Image src="/assets/images/icons/icon-4.png" alt="Icon" width={19} height={18} priority /></div>
                    </div>
                    <div className="sidebar-toggler" onClick={handleSidebar}><Image src="/assets/images/icons/icon-5.png" alt="Icon" width={18} height={16} priority /></div>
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
