
import Image from "next/image";
import Link from "next/link";

export default function Footer1() {

    return (
        <>
        
        <footer className="main-footer">
            <div className="bg-color bg-color-1"></div>
            <div className="auto-container">
                <div className="footer-top">
                    <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-15.png)" }}></div>
                    <div className="single-info">
                        <div className="icon-box"><i className="icon-mail"></i></div>
                        <div className="text-box">
                            <h6>Mail us</h6>
                            <p><Link href="mailto:helpteam@example.com">helpteam@example.com</Link></p>
                            <div className="link"><Link href="mailto:helpteam@example.com"><span className="sub-title">Send Mail</span><i className="icon-right"></i></Link></div>
                        </div>
                    </div>
                    <div className="logo-box centred">
                        <figure className="footer-logo p_relative mb_17"><Link href="/"><Image src="/assets/images/logo.png" alt="Image" width={155} height={36} priority /></Link></figure>
                        <p>Relieving Pain Daily from 8 am to 7 pm with Expert Care.</p>
                    </div>
                    <div className="single-info">
                        <div className="icon-box"><i className="icon-phone-call"></i></div>
                        <div className="text-box">
                            <h6>Call us</h6>
                            <p><Link href="tel:8004567890102">+800 45 6789 01 & 02</Link></p>
                            <div className="link"><Link href="tel:8004567890102"><span className="sub-title">Get Call Back</span><i className="icon-right"></i></Link></div>
                        </div>
                    </div>
                </div>
                <div className="widget-section">
                    <div className="row clearfix">
                        <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                            <div className="footer-widget links-widget">
                                <div className="widget-title">
                                    <h5>Services</h5>
                                </div>
                                <div className="widget-content">
                                    <ul className="links-list clearfix">
                                        <li><Link href="/"><i className="icon-right"></i><span>Pain Relief Therapy</span></Link></li>
                                        <li><Link href="/"><i className="icon-right"></i><span>Physiotherapy</span></Link></li>
                                        <li><Link href="/"><i className="icon-right"></i><span>Sports Injury Care</span></Link></li>
                                        <li><Link href="/"><i className="icon-right"></i><span>Rehabilitation Programs</span></Link></li>
                                        <li><Link href="/"><i className="icon-right"></i><span>Posture Correction</span></Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                            <div className="footer-widget links-widget">
                                <div className="widget-title">
                                    <h5>What We Treat</h5>
                                </div>
                                <div className="widget-content">
                                    <ul className="links-list clearfix">
                                        <li><Link href="/"><i className="icon-right"></i><span>Back & Neck Pain</span></Link></li>
                                        <li><Link href="/"><i className="icon-right"></i><span>Sciatica</span></Link></li>
                                        <li><Link href="/"><i className="icon-right"></i><span>Knee Injuries</span></Link></li>
                                        <li><Link href="/"><i className="icon-right"></i><span>Frozen Shoulder</span></Link></li>
                                        <li><Link href="/"><i className="icon-right"></i><span>Arthritis</span></Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                            <div className="footer-widget links-widget">
                                <div className="widget-title">
                                    <h5>Useful Links</h5>
                                </div>
                                <div className="widget-content">
                                    <ul className="links-list clearfix">
                                        <li><Link href="appointment.html"><i className="icon-right"></i><span>Appointment</span></Link></li>
                                        <li><Link href="faq.html"><i className="icon-right"></i><span>FAQs</span></Link></li>
                                        <li><Link href="blog.html"><i className="icon-right"></i><span>Blog</span></Link></li>
                                        <li><Link href="/"><i className="icon-right"></i><span>Privacy Policy</span></Link></li>
                                        <li><Link href="/"><i className="icon-right"></i><span>Terms & Conditions</span></Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                            <div className="footer-widget newsletter-widget">
                                <div className="widget-title">
                                    <h5>Newsletter</h5>
                                </div>
                                <div className="widget-content">
                                    <p>Get the latest updates & insights.</p>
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
            <div className="footer-bottom">
                <div className="auto-container">
                    <div className="bottom-inner">
                        <div className="copyright">
                            <p>Copyrights &copy; {new Date().getFullYear()} <Link href="/">Flexiva.</Link> All Rights Reserved.</p>
                        </div>
                        <ul className="social-links">
                            <li><Link href="/"><i className="icon-facebook-app-symbol"></i></Link></li>
                            <li><Link href="/"><i className="icon-instagram"></i></Link></li>
                            <li><Link href="/"><i className="icon-twitter"></i></Link></li>
                            <li><Link href="/"><i className="icon-youtube"></i></Link></li>
                        </ul>
                        <ul className="footer-nav">
                            <li><Link href="/">Privacy Statement</Link></li>
                            <li><Link href="/">Terms & Conditions</Link></li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>

        </>
    )
}
