"use client";

import CountUp from "react-countup";

export default function Banner() {
  return (
    <>
        <section className="banner-style-four">
            <div className="outer-container">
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
