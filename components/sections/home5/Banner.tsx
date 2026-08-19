"use client";

import CountUp from "react-countup";
import Link from "next/link";
import Image from "next/image";
import RoundTextScript from "@/components/elements/CircleText";

export default function Banner() {
  return (
    <>
        <section className="banner-style-five bg-color-1 pt_100 pb_100">
            <RoundTextScript/>
            <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/shape-30.png)" }}></div>
            <div className="outer-container">
                <div className="inner-box">
                    <div className="content-box">
                        <span className="sub-title">Welcome to Flexiva</span>
                        <h2>Balance your <span>mind and body</span> naturally</h2>
                        <ul className="list-item">
                            <li><Image src="/assets/images/icons/icon-17.png" alt="Icon" width={32} height={30} priority /><h5>Supportive</h5></li>
                            <li><Image src="/assets/images/icons/icon-17.png" alt="Icon" width={32} height={30} priority /><h5>Confidential</h5></li>
                            <li><Image src="/assets/images/icons/icon-17.png" alt="Icon" width={32} height={30} priority /><h5>Trusted</h5></li>
                        </ul>
                        <p>Promote harmony through gentle therapies, mindful practices, and personalized wellness support.</p>
                        <Link href="index-5.html" className="theme-btn"><span className="text">Start Your Journey</span><span className="icon"><i className="icon-right"></i></span></Link>
                    </div>
                    <div className="image-column">
                        <div className="image-box">
                            <figure className="image"><Image src="/assets/images/banner/banner-image-1.png" alt="Image" width={570} height={800} priority /></figure>
                        </div>
                        <div className="circle-box">
                            <div className="count-outer">
                                <span className="odometer"><CountUp end={28} duration={2.5} /></span><span className="symble">+</span>
                            </div>
                            <span id="curve_text_2" className="curve-text">years of experience, we provide trusted and compassionate care    .</span>
                        </div>
                    </div>
                </div>
                <ul className="social-links clearfix">
                    <li><Link href="/index-5"><i className="icon-facebook-app-symbol"></i></Link></li>
                    <li><Link href="/index-5"><i className="icon-instagram"></i></Link></li>
                    <li><Link href="/index-5"><i className="icon-twitter"></i></Link></li>
                    <li><Link href="/index-5"><i className="icon-youtube"></i></Link></li>
                </ul>
            </div>
        </section>
    </>
  )
}
