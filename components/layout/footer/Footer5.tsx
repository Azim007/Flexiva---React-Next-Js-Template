
import Link from "next/link"

export default function Footer5() {
    return (
        <>
        
        <footer className="footer-style-five">
            <div className="auto-container">
                <div className="widget-section">
                    <div className="row clearfix">
                        <div className="col-lg-6 col-md-12 col-sm-12 footer-column">
                            <div className="footer-widget about-widget">
                                <span className="sub-title">Let&apos;s Start</span>
                                <h3>Start Your Healing Journey <br /><span>today with support & care.</span></h3>
                                <Link href="appointment.html" className="theme-btn light"><span className="text">Book a Consultation</span><span className="icon"><i className="icon-right"></i></span></Link>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                            <div className="footer-widget links-widget">
                                <div className="widget-title mb_18">
                                    <h5>What We Treat</h5>
                                </div>
                                <div className="widget-content">
                                    <ul className="links-list clearfix">
                                        <li><Link href="/index-5">Back & Neck Pain</Link></li>
                                        <li><Link href="/index-5">Sciatica</Link></li>
                                        <li><Link href="/index-5">Knee Injuries</Link></li>
                                        <li><Link href="/index-5">Frozen Shoulder</Link></li>
                                        <li><Link href="/index-5">Arthritis</Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                            <div className="footer-widget links-widget">
                                <div className="widget-title mb_18">
                                    <h5>Useful Links</h5>
                                </div>
                                <div className="widget-content">
                                    <ul className="links-list clearfix">
                                        <li><Link href="/appointment">Appointment</Link></li>
                                        <li><Link href="/faq">FAQs</Link></li>
                                        <li><Link href="/blog">Blog</Link></li>
                                        <li><Link href="/contact">Privacy Policy</Link></li>
                                        <li><Link href="/contact">Terms & Conditions</Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bottom-inner pb_100">
                    <div className="row clearfix">
                        <div className="col-lg-6 col-md-12 col-sm-12 title-column">
                            <h2>Flexiva.</h2>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 copyright-column">
                            <p>Copyrights &copy; {new Date().getFullYear()} <Link href="/index-5">Flexiva</Link>. All <br />Rights Reserved.</p>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 social-column">
                            <ul className="social-links">
                                <li><Link href="/index-5"><i className="icon-facebook-app-symbol"></i></Link></li>
                                <li><Link href="/index-5"><i className="icon-instagram"></i></Link></li>
                                <li><Link href="/index-5"><i className="icon-twitter"></i></Link></li>
                                <li><Link href="/index-5"><i className="icon-youtube"></i></Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </footer>

        </>
    )
}
