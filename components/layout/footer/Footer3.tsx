
import Image from "next/image";
import Link from "next/link"

export default function Footer3(){

    return(
        <>
        <footer className="footer-style-three">
            <div className="bg-color bg-color-1"></div>
            <div className="outer-container">
                <div className="auto-container">
                    <div className="footer-top">
                        <div className="top-inner">
                            <div className="left-column">
                                <figure className="footer-logo"><Link href="/index-3"><Image src="/assets/images/logo.png" alt="Logo" width={155} height={36} priority /></Link></figure>
                                <div className="google-rating">
                                    <div className="icon-box"><Image src="/assets/images/icons/icon-18.png" alt="Icon" width={32} height={32} priority /></div>
                                    <div className="inner">
                                        <ul className="rating-list">
                                            <li><span>4.9</span></li>
                                            <li><i className="icon-star"></i></li>
                                            <li><i className="icon-star"></i></li>
                                            <li><i className="icon-star"></i></li>
                                            <li><i className="icon-star"></i></li>
                                            <li><i className="icon-star"></i></li>
                                        </ul>
                                        <p>Reviewed by 5K+ Customers</p>
                                    </div>
                                </div>
                            </div>
                            <div className="right-column">
                                <ul className="social-links">
                                    <li><h6>Connect</h6></li>
                                    <li><Link href="/index-3"><i className="icon-facebook-app-symbol"></i></Link></li>
                                    <li><Link href="/index-3"><i className="icon-instagram"></i></Link></li>
                                    <li><Link href="/index-3"><i className="icon-twitter"></i></Link></li>
                                    <li><Link href="/index-3"><i className="icon-youtube"></i></Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="widget-section">
                        <div className="row clearfix">
                            <div className="col-lg-4 col-md-6 col-sm-12 footer-column">
                                <div className="footer-widget contact-widget">
                                    <p>Providing compassionate care to support your mental wellbeing.</p>
                                    <span className="text-inner">Mon - Sat: 9:00 am - 7:00 pm</span>
                                    <Link href="appointment.html" className="theme-btn"><span className="text">Appointment</span><span className="icon"><i className="icon-right"></i></span></Link>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12 footer-column">
                                <div className="footer-widget links-widget">
                                    <div className="widget-title mb_17">
                                        <h5>Useful Links</h5>
                                    </div>
                                    <div className="widget-content">
                                        <div className="row clearfix">
                                            <div className="col-lg-6 col-md-6 col-sm-12 links-column">
                                                <ul className="links-list">
                                                    <li><Link href="/about">About Us</Link></li>
                                                    <li><Link href="/services">Services</Link></li>
                                                    <li><Link href="/index-3">What We Treat</Link></li>
                                                    <li><Link href="/index-3">Techniques</Link></li>
                                                    <li><Link href="/case">Case Studies</Link></li>
                                                </ul>
                                            </div>
                                            <div className="col-lg-6 col-md-6 col-sm-12 links-column">
                                                <ul className="links-list">
                                                    <li><Link href="/appointment">Appointment</Link></li>
                                                    <li><Link href="/faq">FAQs</Link></li>
                                                    <li><Link href="/blog">Blog</Link></li>
                                                    <li><Link href="/contact">Privacy Policy</Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12 footer-column">
                                <div className="footer-widget newsletter-widget">
                                    <div className="widget-title mb_17">
                                        <h5>Newsletter</h5>
                                    </div>
                                    <div className="widget-content">
                                        <p>Get the latest updates &amp; insights.</p>
                                        <form action="contact.html" method="post">
                                            <div className="form-group">
                                                <div className="icon-box"><i className="icon-email-1"></i></div>
                                                <input type="email" name="email" placeholder="Email Address" required />
                                            </div>
                                            <div className="form-group">
                                                <button className="theme-btn light" type="submit"><span className="text">Subscribe Us</span><span className="icon"><i className="icon-right"></i></span></button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>

        <div className="footer-bottom dark">
            <div className="auto-container">
                <div className="bottom-inner">
                    <div className="copyright"><p>Copyrights &copy; {new Date().getFullYear()} <Link href="/index-3">Flexiva</Link>. All Rights Reserved.</p></div>
                    <ul className="footer-nav">
                        <li><Link href="/index-3">Privacy Statement</Link></li>
                        <li><Link href="/index-3">Terms &amp; Conditions</Link></li>
                    </ul>
                </div>
            </div>
        </div>
        </>
    )
}