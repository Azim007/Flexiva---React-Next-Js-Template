
import Link from "next/link";
import Image from "next/image";
import MobileMenu from "../MobileMenu";
import Menu from "../Menu";

// ✅ Define props type
type Header1Props = {
  scroll: boolean;
  handleMobileMenu: () => void;
  handlePopup: () => void;
};

export default function Header4({ scroll, handleMobileMenu, handlePopup }: Header1Props) {

  return (
    <>
      {/* main header */}
      <header className={`main-header header-style-four ${scroll ? "fixed-header" : ""}`}>
        <div className="header-top-three">
            <div className="top-inner">
                <h6>Better Care Starts Here <span>Care Anytime, Day or Night.</span></h6>
                <ul className="info-list">
                    <li><h6>Call us <Link href="tel:80045678901">+800 45 6789 01</Link></h6></li>
                    <li><h6>Mail us <Link href="mailto:helpteam@example.com">helpteam@example.com</Link></h6></li>
                </ul>
            </div>
        </div>
        
        <div className="header-lower">
            <div className="outer-box">
                <figure className="logo"><Link href="/"><Image src="/assets/images/logo-2.png" alt="Logo" width={155} height={36} priority /></Link></figure>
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
                    <button type="button" className="search-toggler" onClick={handlePopup}><i className="icon-search"></i></button>
                    <div className="link-box">
                        <div className="icon-box"><i className="icon-calender"></i></div>
                        <Link href="appointment"><span className="sub-title">Book Care <br />Consultation</span><i className="icon-right"></i></Link>
                    </div>
                </div>
            </div>
        </div>

        {/* sticky header */}
        <div className={`sticky-header ${scroll ? "animated slideInDown" : ""}`}>
            <div className="outer-box">
                <figure className="logo"><Link href="/"><Image src="/assets/images/logo-2.png" alt="Logo" width={155} height={36} priority /></Link></figure>
                <div className="menu-area clearfix">
                    <nav className="main-menu clearfix">
                        <Menu/>
                    </nav>
                </div>
                <div className="menu-right-content">
                    <button type="button" className="search-toggler" onClick={handlePopup}><i className="icon-search"></i></button>
                    <div className="link-box">
                        <div className="icon-box"><i className="icon-calender"></i></div>
                        <Link href="appointment"><span className="sub-title">Book Care <br />Consultation</span><i className="icon-right"></i></Link>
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
