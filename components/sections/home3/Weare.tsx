"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Weare() {

    const [activeIndex, setActiveIndex] = useState(1);

  return (
    <>
        <section className="weare-section sec-pad moving-section">
            <div className="auto-container">
                <div className="sec-title">
                    <span className="sub-title">Who We Serve</span>
                    <h2>Caring for You at Every <br /><span>Life Stage</span></h2>
                </div>
            </div>
            <div className="outer-container">
                <div className={`inner-block moving-item ${activeIndex === 1 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(1)}>
                    <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/shape-25.png)" }}></div>
                    <div className="inner-box">
                        <div className="content-box">
                            <h5>Individuals</h5>
                            <div className="overlay-content">
                                <p>Personalized support to manage stress, regulate emotions, build resilience, improve self-awareness, and achieve better mental wellbeing in daily life.</p>
                                <span className="sub-title">Specialist</span>
                                <div className="author-box">
                                    <figure className="author-image"><Image src="/assets/images/resource/author-2.jpg" alt="Image" width={60} height={60} priority /></figure>
                                    <div className="inner">
                                        <h5>K.Benjamin</h5>
                                        <span className="designation">Clinical Psychologist</span>
                                    </div>
                                </div>
                                <div className="lower-box">
                                    <div className="btn-box">
                                        <Link href="/index-3" className="theme-btn"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                                    </div>
                                    <div className="support-box">
                                        <div className="icon-box"><i className="icon-phone-call"></i></div>
                                        <div className="inner">
                                            <h6>Personal Support</h6>
                                            <Link href="tel:80045678901">+800 45 6789 01</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="image-box">
                            <div className="bg-image" style={{ backgroundImage: "url(/assets/images/resource/weare-1.jpg)" }}></div>
                            <figure className="image"><Image src="/assets/images/resource/weare-1.jpg" alt="Image" width={585} height={473} priority /></figure>
                        </div>
                    </div>
                </div>
                <div className={`inner-block moving-item ${activeIndex === 2 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(2)}>
                    <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/shape-25.png)" }}></div>
                    <div className="inner-box">
                        <div className="content-box">
                            <h5>Couples</h5>
                            <div className="overlay-content">
                                <p>Personalized support to manage stress, regulate emotions, build resilience, improve self-awareness, and achieve better mental wellbeing in daily life.</p>
                                <span className="sub-title">Specialist</span>
                                <div className="author-box">
                                    <figure className="author-image"><Image src="/assets/images/resource/author-2.jpg" alt="Image" width={60} height={60} priority /></figure>
                                    <div className="inner">
                                        <h5>K.Benjamin</h5>
                                        <span className="designation">Clinical Psychologist</span>
                                    </div>
                                </div>
                                <div className="lower-box">
                                    <div className="btn-box">
                                        <Link href="/index-3" className="theme-btn"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                                    </div>
                                    <div className="support-box">
                                        <div className="icon-box"><i className="icon-phone-call"></i></div>
                                        <div className="inner">
                                            <h6>Personal Support</h6>
                                            <Link href="tel:80045678901">+800 45 6789 01</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="image-box">
                            <div className="bg-image" style={{ backgroundImage: "url(/assets/images/resource/weare-2.jpg)" }}></div>
                            <figure className="image"><Image src="/assets/images/resource/weare-2.jpg" alt="Image" width={585} height={473} priority /></figure>
                        </div>
                    </div>
                </div>
                <div className={`inner-block moving-item ${activeIndex === 3 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(3)}>
                    <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/shape-25.png)" }}></div>
                    <div className="inner-box">
                        <div className="content-box">
                            <h5>Working Professionals</h5>
                            <div className="overlay-content">
                                <p>Personalized support to manage stress, regulate emotions, build resilience, improve self-awareness, and achieve better mental wellbeing in daily life.</p>
                                <span className="sub-title">Specialist</span>
                                <div className="author-box">
                                    <figure className="author-image"><Image src="/assets/images/resource/author-2.jpg" alt="Image" width={60} height={60} priority /></figure>
                                    <div className="inner">
                                        <h5>K.Benjamin</h5>
                                        <span className="designation">Clinical Psychologist</span>
                                    </div>
                                </div>
                                <div className="lower-box">
                                    <div className="btn-box">
                                        <Link href="/index-3" className="theme-btn"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                                    </div>
                                    <div className="support-box">
                                        <div className="icon-box"><i className="icon-phone-call"></i></div>
                                        <div className="inner">
                                            <h6>Personal Support</h6>
                                            <Link href="tel:80045678901">+800 45 6789 01</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="image-box">
                            <div className="bg-image" style={{ backgroundImage: "url(/assets/images/resource/weare-3.jpg)" }}></div>
                           <figure className="image"><Image src="/assets/images/resource/weare-3.jpg" alt="Image" width={585} height={473} priority /></figure>
                        </div>
                    </div>
                </div>
                <div className={`inner-block moving-item ${activeIndex === 4 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(4)}>
                    <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/shape-25.png)" }}></div>
                    <div className="inner-box">
                        <div className="content-box">
                            <h5>Seniors</h5>
                            <div className="overlay-content">
                                <p>Personalized support to manage stress, regulate emotions, build resilience, improve self-awareness, and achieve better mental wellbeing in daily life.</p>
                                <span className="sub-title">Specialist</span>
                                <div className="author-box">
                                    <figure className="author-image"><Image src="/assets/images/resource/author-2.jpg" alt="Image" width={60} height={60} priority /></figure>
                                    <div className="inner">
                                        <h5>K.Benjamin</h5>
                                        <span className="designation">Clinical Psychologist</span>
                                    </div>
                                </div>
                                <div className="lower-box">
                                    <div className="btn-box">
                                        <Link href="/index-3" className="theme-btn"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                                    </div>
                                    <div className="support-box">
                                        <div className="icon-box"><i className="icon-phone-call"></i></div>
                                        <div className="inner">
                                            <h6>Personal Support</h6>
                                            <Link href="tel:80045678901">+800 45 6789 01</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="image-box">
                            <div className="bg-image" style={{ backgroundImage: "url(/assets/images/resource/weare-4.jpg)" }}></div>
                            <figure className="image"><Image src="/assets/images/resource/weare-4.jpg" alt="Image" width={585} height={473} priority /></figure>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
