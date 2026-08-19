"use client";

import CountUp from "react-countup";

export default function Funfact() {
  return (
    <>
        <section className="funfact-section sec-pad-2">
            <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/shape-18.png)" }}></div>
            <div className="auto-container">
                <div className="sec-title light centred">
                    <span className="sub-title">Interesting Facts</span>
                    <h2>Real Impact Backed by <br /><span>Numbers</span></h2>
                </div>
                <div className="row clearfix">
                    <div className="col-lg-4 col-md-6 col-sm-12 funfact-block">
                        <div className="funfact-block-one">
                            <div className="inner-box">
                                <div className="text-box">
                                    <span className="sub-title">Clinical Experience</span>
                                    <div className="count-outer">
                                        <span className="odometer"><CountUp end={10} duration={2.5} /></span><span className="symble">+</span>
                                    </div>
                                    <p>Years of proven expertise</p>
                                </div>
                                <div className="icon-box"><i className="icon-physical-therapy"></i></div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 funfact-block">
                        <div className="funfact-block-one">
                            <div className="inner-box">
                                <div className="text-box">
                                    <span className="sub-title">Pain Reduction Rate</span>
                                    <div className="count-outer">
                                        <span className="odometer"><CountUp end={98} duration={2.5} /></span><span className="symble">%</span>
                                    </div>
                                    <p>within 4-6 weeks</p>
                                </div>
                                <div className="icon-box"><i className="icon-jump"></i></div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 funfact-block">
                        <div className="funfact-block-one">
                            <div className="inner-box">
                                <div className="text-box">
                                    <span className="sub-title">Recoveries</span>
                                    <div className="count-outer">
                                        <span className="odometer"><CountUp end={1245} duration={2.5} /></span><span className="symble">+</span>
                                    </div>
                                    <p>50 this month</p>
                                </div>
                                <div className="icon-box"><i className="icon-chiropractic"></i></div>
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
        </section>
    </>
  )
}
