"use client";

import CountUp from "react-countup";
import Link from "next/link";
import Image from "next/image";
import RoundTextScript from "@/components/elements/CircleText";
import VideoModal from "@/components/elements/VideoPopup";

export default function Banner() {
  return (
    <>
        <section className="banner-style-three">
            <RoundTextScript />
            <div className="bg-color bg-color-1"></div>
            <div className="outer-container">
                <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/shape-23.png)" }}></div>
                <div className="inner-box">
                    <div className="image-box">
                        <figure className="image"><Image src="/assets/images/banner/banner-image-1.jpg" alt="Image" width={756} height={858} priority /></figure>
                    </div>
                    <div className="content-box">
                        <span className="sub-title">Mental Wellness Care</span>
                        <h2>Healing Starts with a Calm Mind</h2>
                        <div className="content-inner">
                            <div className="content-column">
                                <p>Find peace, reduce stress, and begin your journey toward better mental wellbeing.</p>
                                <div className="customer-box">
                                    <ul className="customer-list">
                                        <li><Image src="/assets/images/resource/customer-1.jpg" alt="Image" width={50} height={50} priority /></li>
                                        <li><Image src="/assets/images/resource/customer-2.jpg" alt="Image" width={50} height={50} priority /></li>
                                        <li><Image src="/assets/images/resource/customer-3.jpg" alt="Image" width={50} height={50} priority /></li>
                                        <li><Image src="/assets/images/resource/customer-4.jpg" alt="Image" width={50} height={50} priority /></li>
                                        <li><span>+</span></li>
                                    </ul>
                                    <div className="inner">
                                        <h5>Certified <br />Professionals</h5>
                                        <div className="count-outer">
                                            <span className="odometer" data-count="10"><CountUp end={10} duration={2.5} /></span><span className="symble">+</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="btn-box">
                                    <Link href="/services" className="theme-btn"><span className="text">All Services</span><span className="icon"><i className="icon-right"></i></span></Link>
                                </div>
                            </div>
                            <div className="video-column">
                                <div className="video-inner">
                                    <div className="bg-image" style={{ backgroundImage: "url(/assets/images/resource/video-1.jpg)" }}></div>
                                    <div className="circle-box">
                                        <span id="curve_text_2" className="curve-text">Posture correction techniques .</span>
                                        <div className="video-btn">
                                            <VideoModal/>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
