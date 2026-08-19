

import Link from "next/link";

export default function Pricing() {

  return (
    <>
        <section className="pricing-section sec-pad-2">
            <div className="bg-image" style={{ backgroundImage: "url(/assets/images/background/pricing-bg.jpg)" }}></div>
            <div className="auto-container">
                <div className="sec-title light">
                    <span className="sub-title">our pricing</span>
                    <h2>Start Your Journey with <br /><span>the Right Plan</span></h2>
                </div>
                <div className="row clearfix">
                    <div className="col-lg-4 col-md-6 col-sm-12 pricing-block">
                        <div className="pricing-block-one">
                            <div className="shape"></div>
                            <div className="pricing-header centred">
                                <h5>Basic Plan</h5>
                                <p>Best for individuals seeking occasional counseling support.</p>
                                <h2>$49 <br /><span>/ session</span></h2>
                            </div>
                            <div className="pricing-content">
                                <ul className="feature-list clearfix">
                                    <li><i className="icon-star-1"></i><span>30-Minute Consultation</span></li>
                                    <li><i className="icon-star-1"></i><span>One-on-One Support</span></li>
                                    <li><i className="icon-star-1"></i><span>Basic Guidance</span></li>
                                    <li><i className="icon-star-1"></i><span>Email Support</span></li>
                                </ul>
                                <Link href="/index-3" className="theme-btn"><span className="text">Get Relief Today</span><span className="icon"><i className="icon-right"></i></span></Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 pricing-block">
                        <div className="pricing-block-one active-block">
                            <div className="shape"></div>
                            <div className="pricing-header centred">
                                <h5>Standard Plan</h5>
                                <p>Ideal for individuals needing consistent weekly therapy sessions.</p>
                                <h2>$149 <br /><span>/ session</span></h2>
                            </div>
                            <div className="pricing-content">
                                <ul className="feature-list clearfix">
                                    <li><i className="icon-star-1"></i><span>4 Therapy Sessions</span></li>
                                    <li><i className="icon-star-1"></i><span>Personalized Treatment Plan</span></li>
                                    <li><i className="icon-star-1"></i><span>Progress Tracking</span></li>
                                    <li><i className="icon-star-1"></i><span>Priority Support</span></li>
                                </ul>
                                <Link href="/index-3" className="theme-btn"><span className="text">Get Relief Today</span><span className="icon"><i className="icon-right"></i></span></Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 pricing-block">
                        <div className="pricing-block-one">
                            <div className="shape"></div>
                            <div className="pricing-header centred">
                                <h5>Premium Plan</h5>
                                <p>Comprehensive care for families, couples, or intensive treatment needs.</p>
                                <h2>$199 <br /><span>/ session</span></h2>
                            </div>
                            <div className="pricing-content">
                                <ul className="feature-list clearfix">
                                    <li><i className="icon-star-1"></i><span>8 Therapy Sessions</span></li>
                                    <li><i className="icon-star-1"></i><span>Dedicated Therapist</span></li>
                                    <li><i className="icon-star-1"></i><span>Advanced Therapy Techniques</span></li>
                                    <li><i className="icon-star-1"></i><span>24/7 Support</span></li>
                                </ul>
                                <Link href="/index-3" className="theme-btn"><span className="text">Get Relief Today</span><span className="icon"><i className="icon-right"></i></span></Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section> 
    </>
  )
}
