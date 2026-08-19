import Image from "next/image";
import Link from "next/link"

export default function Footer4() {
    return (
        <>
        
        <footer className="footer-style-four">
            <div className="widget-section">
                <div className="auto-container">
                    <div className="row clearfix">
                        <div className="col-lg-6 col-md-12 col-sm-12 footer-column">
                            <div className="footer-widget contact-widget">
                                <div className="widget-title mb_25">
                                    <h5>Contact Us</h5>
                                </div>
                                <div className="widget-content">
                                    <div className="single-info mb_25">
                                        <div className="icon-box"><i className="icon-gps"></i></div>
                                        <div className="inner">
                                            <h6>Location</h6>
                                            <p>34 Sunset Blvd, Los Angeles, CA 90015.</p>
                                            <div className="link mt_10"><Link href="https://www.google.com/maps" target="_blank"><span className="sub-title">View On Map</span><i className="icon-right"></i></Link></div>
                                        </div>
                                    </div>
                                    <div className="row clearfix">
                                        <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                            <div className="single-info mb_20">
                                                <div className="icon-box"><i className="icon-phone-call"></i></div>
                                                <div className="inner">
                                                    <h6>Call us</h6>
                                                    <p><Link href="tel:8004567890102">+800 45 6789 01 & 02</Link></p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                            <div className="single-info mb_20">
                                                <div className="icon-box"><i className="icon-mail"></i></div>
                                                <div className="inner">
                                                    <h6>Mail us</h6>
                                                    <p><Link href="mailto:helpteam@example.com">helpteam@example.com</Link></p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="single-info mb_20">
                                        <div className="icon-box"><i className="icon-timer"></i></div>
                                        <div className="inner">
                                            <h6>Off.Hours</h6>
                                            <p>Mon - Sat: 9.00 am to 7.00 pm <span className="light">(Sun:Closed)</span></p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-12 col-sm-12 footer-column">
                            <div className="footer-widget links-widget">
                                <div className="widget-title mb_18">
                                    <h5>Useful Links</h5>
                                </div>
                                <div className="widget-content">
                                    <ul className="links-list clearfix">
                                        <li><Link href="/about">About Us</Link></li>
                                        <li><Link href="/team">Our Team</Link></li>
                                        <li><Link href="/appointment">Appointment</Link></li>
                                        <li><Link href="/faq">FAQs</Link></li>
                                    </ul>
                                </div>
                                <div className="widget-title mb_18 mt_18">
                                    <h5>Support</h5>
                                </div>
                                <div className="widget-content">
                                    <ul className="links-list clearfix">
                                        <li><Link href="/contact">Contact</Link></li>
                                        <li><Link href="/contact">Privacy Policy</Link></li>
                                        <li><Link href="/contact">Terms & Conditions</Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-12 col-sm-12 footer-column">
                            <div className="footer-widget links-widget">
                                <div className="widget-title mb_18">
                                    <h5>Services</h5>
                                </div>
                                <div className="widget-content">
                                    <ul className="links-list clearfix">
                                        <li><Link href="/index-4">24/7 Nursing Care</Link></li>
                                        <li><Link href="/index-4">Medication</Link></li>
                                        <li><Link href="/index-4">Vital Signs Monitoring</Link></li>
                                        <li><Link href="/index-4">Wound Care Support</Link></li>
                                        <li><Link href="/index-4">Post-Surgery Care</Link></li>
                                        <li><Link href="/index-4">Dementia Care</Link></li>
                                        <li><Link href="/index-4">Alzheimer&apos;s Care</Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="auto-container">
                    <div className="bottom-inner">
                        <div className="left-column">
                            <figure className="footer-logo"><Link href="/index-4"><Image src="/assets/images/logo-2.png" alt="Logo" width={155} height={36} priority /></Link></figure>
                            <p>Copyrights &copy; {new Date().getFullYear()} <Link href="/index-4">Flexiva</Link>. All <br />Rights Reserved.</p>
                        </div>
                        <ul className="social-links">
                            <li><Link href="/index-4"><i className="icon-facebook-app-symbol"></i></Link></li>
                            <li><Link href="/index-4"><i className="icon-instagram"></i></Link></li>
                            <li><Link href="/index-4"><i className="icon-twitter"></i></Link></li>
                            <li><Link href="/index-4"><i className="icon-youtube"></i></Link></li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>

        </>
    )
}
