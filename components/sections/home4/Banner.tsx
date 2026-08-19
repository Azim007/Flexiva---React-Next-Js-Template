"use client";

import CountUp from "react-countup";
import Link from "next/link";
import Image from "next/image";
import RoundTextScript from "@/components/elements/CircleText";

export default function Banner() {
  return (
    <>
        <section className="banner-style-four">
            <RoundTextScript />
            <div className="outer-container">
                <div className="inner-box pb_110">
                    <h2>Helping Seniors Live <br />Happier Lives</h2>
                    <div className="text-box">
                        <p className="mb_35">Providing compassionate care, comfort, and support to improve <br />daily life and wellbeing.</p>
                        <div className="google-rating">
                            <div className="icon-box"><Image src="/assets/images/icons/icon-18.png" alt="Image" width={32} height={32} priority /></div>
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
                    <div className="circle-box">
                        <span id="curve_text_1" className="curve-text sub-title">Explore Our  Services   .   Explore Our  Services  .  </span>
                        <div className="link"><Link href="/index-4"><i className="icon-right"></i></Link></div>
                    </div>
                </div>
                <div className="lower-box">
                    <div className="bg-image" style={{ backgroundImage: "url(/assets/images/banner/banner-3.jpg)" }}></div>
                    <div className="auto-container">
                        <div className="row clearfix">
                            <div className="col-lg-4 col-md-6 col-sm-12 funfact-block">
                                <div className="funfact-block-one">
                                    <div className="inner-box">
                                        <div className="text-box">
                                            <span className="sub-title">Clinical Experience</span>
                                            <div className="count-outer">
                                                <span className="odometer"><CountUp end={10} duration={2.5} /></span><span className="symble">+</span>
                                            </div>
                                            <p>Years of expertise</p>
                                        </div>
                                        <div className="icon-box"><i className="icon-physical-therapy"></i></div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12 funfact-block">
                                <div className="funfact-block-one">
                                    <div className="inner-box">
                                        <div className="text-box">
                                            <span className="sub-title">Locations Served</span>
                                            <div className="count-outer">
                                                <span className="odometer"><CountUp end={16} duration={2.5} /></span>
                                            </div>
                                            <p>Across major areas</p>
                                        </div>
                                        <div className="icon-box"><i className="icon-world-map"></i></div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12 funfact-block">
                                <div className="funfact-block-one">
                                    <div className="inner-box">
                                        <div className="text-box">
                                            <span className="sub-title">Branches</span>
                                            <div className="count-outer">
                                                <span className="odometer"><CountUp end={30} duration={2.5} /></span><span className="symble">+</span>
                                            </div>
                                            <p>Across key areas</p>
                                        </div>
                                        <div className="icon-box"><i className="icon-location"></i></div>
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
