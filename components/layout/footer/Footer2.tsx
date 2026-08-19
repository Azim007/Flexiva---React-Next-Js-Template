
import Image from "next/image";
import Link from "next/link"
export default function Footer2(){


    return(
        <>
        <footer className="footer-style-two">
            <div className="bg-image" style={{ backgroundImage: "url(/assets/images/background/footer-bg.jpg)" }}></div>
            <div className="auto-container">
                <div className="widget-section">
                    <div className="row clearfix">
                        <div className="col-lg-6 col-md-12 col-sm-12 footer-column">
                            <div className="footer-widget logo-widget">
                                <figure className="footer-logo mb_35"><Link href="/index-2"><Image src="/assets/images/logo.png" alt="Logo" width={155} height={36} priority /></Link></figure>
                                <p>Evidence-based physiotherapy for every stage of life — from acute injury to long-term  recovery.</p>
                                <div className="links-widget">
                                    <h5>Useful Links</h5>
                                    <div className="row clearfix">
                                        <div className="col-lg-6 col-md-6 col-sm-12 links-column">
                                            <ul className="links-list clearfix p_relative">
                                                <li className="border"></li>
                                                <li><Link href="/about">About Us</Link></li>
                                                <li><Link href="/services">Our Services</Link></li>
                                                <li><Link href="/index-2">What We Treat</Link></li>
                                                <li><Link href="/index-2">Therapy Techniques</Link></li>
                                                <li><Link href="/case">Case Studies</Link></li>
                                            </ul>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-12 links-column">
                                            <ul className="links-list clearfix">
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
                        <div className="col-lg-6 col-md-12 col-sm-12 footer-column">
                            <div className="footer-widget contact-widget p_relative">
                                <div className="row clearfix">
                                    <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                        <div className="single-info">
                                            <div className="icon-box"><i className="icon-mail"></i></div>
                                            <h6>Mail us</h6>
                                            <div className="help-link"><Link href="mailto:helpteam@example.com">helpteam@example.com</Link></div>
                                            <div className="link"><Link href="/index-2"><span>Send Mail</span><i className="icon-right"></i></Link></div>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                        <div className="single-info">
                                            <div className="icon-box"><i className="icon-phone-call"></i></div>
                                            <h6>Call us</h6>
                                            <div className="help-link"><Link href="tel:8004567890102">+800 45 6789 01 & 02</Link></div>
                                            <div className="link"><Link href="/index-2"><span>Get Call Back</span><i className="icon-right"></i></Link></div>
                                        </div>
                                    </div>
                                </div>
                                <form action="/index-2" method="post">
                                    <div className="form-group">
                                        <input type="text" name="name" placeholder="Your Name" required />
                                    </div>
                                    <div className="form-group">
                                        <input type="text" name="phone" placeholder="Phone Numbere" required />
                                    </div>
                                    <div className="form-group">
                                        <div className="check-box-one">
                                            <input className="check" type="checkbox" id="checkbox1" />
                                            <label htmlFor="checkbox1">I agree to be contacted regarding my request.</label>
                                        </div>
                                    </div>
                                    <div className="message-btn">
                                        <button type="submit" className="theme-btn style-two light"><span className="text">Book Your Call</span><span className="icon"><i className="icon-right"></i></span></button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="auto-container">
                    <div className="bottom-inner">
                        <div className="copyright"><p>Copyrights &copy; {new Date().getFullYear()} <Link href="/index-2">Flexiva</Link>. All Rights Reserved.</p></div>
                        <ul className="footer-nav">
                            <li><Link href="/index-2">Privacy Statement</Link></li>
                            <li><Link href="/index-2">Terms & Conditions</Link></li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
        </>
    )
}