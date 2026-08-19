import Image from "next/image";
import Link from "next/link";
import Marquee from "@/components/elements/Marquee";

export default function History() {
  return (
    <>
        <section className="history-section sec-pad">
            <div className="auto-container">
                <div className="sec-title">
                    <span className="sub-title">History</span>
                    <h2>Our Story of Dedicated <br /><span>Care & Support</span></h2>
                </div>
            </div>
            <div className="outer-container">
                <div className="inner-box">
                    <Marquee speed={50} direction="right" pauseOnHover>
                        <div className="inner-container">
                            <div className="history-block-one pb_40 border_b">
                                <span className="years-text">1998</span>
                                <div className="icon-box"><Image src="/assets/images/icons/icon-20.png" alt="Icon" width={25} height={56} priority /></div>
                                <div className="title-box">
                                    <h5>Foundation and Vision</h5>
                                    <p>Started with a mission to provide caring support for recovery.</p>
                                </div>
                            </div>
                            <div className="history-block-one pb_40 border_b">
                                <span className="years-text">2006</span>
                                <div className="icon-box"><Image src="/assets/images/icons/icon-20.png" alt="Icon" width={25} height={56} priority /></div>
                                <div className="title-box">
                                    <h5>Building a Trusted Team</h5>
                                    <p>Expanded our skilled team to deliver better care and support.</p>
                                </div>
                            </div>
                            <div className="history-block-one pb_40 border_b">
                                <span className="years-text">2015</span>
                                <div className="icon-box"><Image src="/assets/images/icons/icon-20.png" alt="Icon" width={25} height={56} priority /></div>
                                <div className="title-box">
                                    <h5>Community Recognition</h5>
                                    <p>Recognized as a trusted center helping more people</p>
                                </div>
                            </div>
                        </div>
                    </Marquee>
                </div>
                <div className="inner-box">
                    <Marquee speed={50} direction="left" pauseOnHover>
                        <div className="inner-container">
                            <div className="history-block-one pt_40">
                                <span className="years-text">1994</span>
                                <div className="icon-box"><Image src="/assets/images/icons/icon-20.png" alt="Icon" width={25} height={56} priority /></div>
                                <div className="title-box">
                                    <h5>Expanding Our Services</h5>
                                    <p>Added new therapy and wellness programs for better recovery care.</p>
                                </div>
                            </div>
                            <div className="history-block-one pt_40">
                                <span className="years-text">2000</span>
                                <div className="icon-box"><Image src="/assets/images/icons/icon-20.png" alt="Icon" width={25} height={56} priority /></div>
                                <div className="title-box">
                                    <h5>Expanding Our Services</h5>
                                    <p>Added new therapy and wellness programs for better recovery care.</p>
                                </div>
                            </div>
                            <div className="history-block-one pt_40">
                                <span className="years-text">2010</span>
                                <div className="icon-box"><Image src="/assets/images/icons/icon-20.png" alt="Icon" width={25} height={56} priority /></div>
                                <div className="title-box">
                                    <h5>Advanced Treatment Programs</h5>
                                    <p>Used modern methods and better facilities to improve recovery and care.</p>
                                </div>
                            </div>
                        </div>
                    </Marquee>
                </div>
            </div>
            <div className="btn-box centred pt_55">
                <Link href="/about" className="theme-btn"><span className="text">More About Us</span><span className="icon"><i className="icon-right"></i></span></Link>
            </div>
        </section>
    </>
  )
}
