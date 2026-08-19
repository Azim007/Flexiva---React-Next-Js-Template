

import Link from "next/link";

export default function Chooseus() {

  return (
    <>
        <section className="chooseus-section alternat-2 pb_120">
            <div className="auto-container">
                <div className="sec-title centred">
                    <span className="sub-title">Why Choose Us</span>
                    <h2>The Preferred Choice for <br /><span>Quality Treatment</span></h2>
                </div>
                <div className="inner-container p_relative">
                    <div className="row clearfix">
                        <div className="col-lg-3 col-md-6 col-sm-12 chooseus-block">
                            <div className="chooseus-block-one">
                                <div className="static-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-7.png)" }}></div>
                                <div className="overlay-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-8.png)" }}></div>
                                <div className="icon-box"><i className="icon-therapist"></i></div>
                                <h5><Link href="/index-3">Trained Specialists</Link></h5>
                                <p>Certified therapists bring years of hands-on experience in treating a wide range of conditions.</p>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 chooseus-block">
                            <div className="chooseus-block-one">
                                <div className="static-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-7.png)" }}></div>
                                <div className="overlay-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-8.png)" }}></div>
                                <div className="icon-box"><i className="icon-massage"></i></div>
                                <h5><Link href="/index-3">Personalized Care</Link></h5>
                                <p>Treatment tailored to yours pecific needs, ensuring the best possible recovery  and comfort.</p>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 chooseus-block">
                            <div className="chooseus-block-one">
                                <div className="static-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-7.png)" }}></div>
                                <div className="overlay-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-8.png)" }}></div>
                                <div className="icon-box"><i className="icon-electrotherapy"></i></div>
                                <h5><Link href="/index-3">Modern Therapy</Link></h5>
                                <p>Advanced techniques and up-to-date treatments designed to improve recovery and  overall results.</p>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 chooseus-block">
                            <div className="chooseus-block-one">
                                <div className="static-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-7.png)" }}></div>
                                <div className="overlay-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-8.png)" }}></div>
                                <div className="icon-box"><i className="icon-insurance"></i></div>
                                <h5><Link href="/index-3">Patient-First Care</Link></h5>
                                <p>Care focused on your comfort, needs, and recovery at every step of your treatment.</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="more-btn centred pt_30">
                    <Link href="/index-3" className="theme-btn"><span className="text">Get Relief Today</span><span className="icon"><i className="icon-right"></i></span></Link>
                </div>
            </div>
        </section>
    </>
  )
}
