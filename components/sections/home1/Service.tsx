"use client";

import CountUp from "react-countup";
import Image from "next/image";
import Link from "next/link";

export default function Service() {
  return (
    <>
        <section className="service-section bg-color-1">
            <div className="bg-pattern" style={{ backgroundImage: "url(/assets/images/shape/shape-1.jpg)" }}></div>
            <div className="bg-color"></div>
            <div className="auto-container">
                <div className="upper-content p_relative sec-pad centred">
                    <div className="sec-title">
                        <span className="sub-title">Services</span>
                        <h2>Specialized Treatments for <br /><span>Pain Recovery</span></h2>
                    </div>
                    <div className="row clearfix">
                        <div className="col-lg-3 col-md-6 col-sm-12 service-block">
                            <div className="service-block-one">
                                <h5><Link href="/service-details">Pain & Recovery</Link></h5>
                                <div className="image-box">
                                    <div className="icon-box"><i className="icon-thigh"></i></div>
                                    <figure className="image"><Link href="/service-details"><Image src="/assets/images/resource/service-1.jpg" alt="Image" width={250} height={170} priority /></Link></figure>
                                </div>
                                <div className="text-box">
                                    <p>Simple care to reduce pain & help your body heal so you can move comfortably.</p>
                                    <div className="link p_relative">
                                        <Link href="/service-details" className="static-link"><i className="icon-right-arrow"></i></Link>
                                        <Link href="/service-details" className="overlay-link"><span className="text">Read&nbsp;More</span><i className="icon-right-arrow"></i></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 service-block">
                            <div className="service-block-one">
                                <h5><Link href="service-details-2.html">Movement & Therapy</Link></h5>
                                <div className="image-box">
                                    <div className="icon-box"><i className="icon-pilates"></i></div>
                                    <figure className="image"><Link href="service-details-2.html"><Image src="/assets/images/resource/service-2.jpg" alt="Image" width={250} height={170} priority /></Link></figure>
                                </div>
                                <div className="text-box">
                                    <p>Guided exercises and hands-on care to improve overall body function.</p>
                                    <div className="link p_relative">
                                        <Link href="service-details-2.html" className="static-link"><i className="icon-right-arrow"></i></Link>
                                        <Link href="service-details-2.html" className="overlay-link"><span className="text">Read&nbsp;More</span><i className="icon-right-arrow"></i></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 service-block">
                            <div className="service-block-one">
                                <h5><Link href="service-details-3.html">Injury & Sports Care</Link></h5>
                                <div className="image-box">
                                    <div className="icon-box"><i className="icon-healthcare"></i></div>
                                    <figure className="image"><Link href="service-details-3.html"><Image src="/assets/images/resource/service-3.jpg" alt="Image" width={250} height={170} priority /></Link></figure>
                                </div>
                                <div className="text-box">
                                    <p>Targeted treatment to heal injuries, restore strength, and help you return to activity</p>
                                    <div className="link p_relative">
                                        <Link href="service-details-3.html" className="static-link"><i className="icon-right-arrow"></i></Link>
                                        <Link href="service-details-3.html" className="overlay-link"><span className="text">Read&nbsp;More</span><i className="icon-right-arrow"></i></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 service-block">
                            <div className="service-block-one">
                                <h5><Link href="service-details-4.html">Spine & Posture</Link></h5>
                                <div className="image-box">
                                    <div className="icon-box"><i className="icon-chiropractic-1"></i></div>
                                    <figure className="image"><Link href="service-details-4.html"><Image src="/assets/images/resource/service-4.jpg" alt="Image" width={250} height={170} priority /></Link></figure>
                                </div>
                                <div className="text-box">
                                    <p>Simple care to reduce pain and help your body heal so you can move comfortably.</p>
                                    <div className="link p_relative">
                                        <Link href="service-details-4.html" className="static-link"><i className="icon-right-arrow"></i></Link>
                                        <Link href="service-details-4.html" className="overlay-link"><span className="text">Read&nbsp;More</span><i className="icon-right-arrow"></i></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="more-box pt_30">
                        <Link href="/services" className="theme-btn style-two"><span className="text">All Services</span><span className="icon"><i className="icon-right"></i></span></Link>
                    </div>
                </div>
                <div className="lower-content">
                    <div className="bg-image" style={{ backgroundImage: "url(/assets/images/background/service-bg.jpg)" }}></div>
                    <div className="content-box">
                        <div className="sec-title light">
                            <span className="sub-title">Interesting Numbers</span>
                            <h2>Real Impact Backed by <span>Numbers</span></h2>
                        </div>
                        <div className="inner-box">
                            <div className="author-box single-box mb_10">
                                <span className="sub-title">Pain Reduction Rate</span>
                                <div className="count-outer">
                                    <span className="odometer"></span><CountUp end={98} duration={2.5} /><span className="symble">%</span>
                                </div>
                                <p>within 4-6 weeks</p>
                                <div className="author-image">
                                    <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-5.png)" }}></div>
                                    <figure className="image"><Image src="/assets/images/resource/author-1.jpg" alt="Image" width={70} height={70} priority /></figure>
                                </div>
                            </div>
                            <div className="two-box mb_10">
                                <div className="single-box">
                                    <span className="sub-title">Monthly Visits</span>
                                    <div className="count-outer">
                                        <span className="odometer"><CountUp end={300} duration={2.5} /></span><span className="symble">+</span>
                                    </div>
                                    <p>25 this week</p>
                                </div>
                                <div className="single-box">
                                    <span className="sub-title">Therapists</span>
                                    <div className="count-outer">
                                        <span className="odometer"><CountUp end={10} duration={2.5} /></span><span className="symble">+</span>
                                    </div>
                                    <p>6 on duty now</p>
                                </div>
                            </div>
                            <div className="graph-box single-box">
                                <span className="sub-title">Recoveries</span>
                                <div className="count-outer">
                                    <span className="odometer"><CountUp end={1245} duration={2.5} /></span><span className="symble">+</span>
                                </div>
                                <p>50 this month</p>
                                <figure className="graph-image"><Image src="/assets/images/icons/graph-1.png" alt="Image" width={138} height={70} priority /></figure>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
