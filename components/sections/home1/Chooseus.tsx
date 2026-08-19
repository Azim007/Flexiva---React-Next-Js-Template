

import Image from "next/image";
import Link from "next/link";

export default function Chooseus() {

  return (
    <>
        <section className="chooseus-section sec-pad-2 bg-color-1">
            <div className="auto-container">
                <div className="inner-container p_relative">
                    <div className="sec-title">
                        <span className="sub-title">Why Choose Us</span>
                        <h2>The Preferred Choice for <span>Quality Treatment</span></h2>
                        <p>Delivering trusted, high-quality care focused on effective results and long-term recovery.</p>
                        <Link href="/" className="theme-btn style-two"><span className="text">Get Relief Today</span><span className="icon"><i className="icon-right"></i></span></Link>
                    </div>
                    <figure className="image-box"><Image src="/assets/images/resource/chooseus-1.png" alt="Image" width={700} height={438} priority /></figure>
                    <div className="row clearfix">
                        <div className="col-lg-3 col-md-6 col-sm-12 chooseus-block">
                            <div className="chooseus-block-one">
                                <div className="static-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-7.png)" }}></div>
                                <div className="overlay-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-8.png)" }}></div>
                                <div className="icon-box"><i className="icon-therapist"></i></div>
                                <h5><Link href="/">Trained Specialists</Link></h5>
                                <p>Certified therapists bring years of hands-on experience in treating a wide range of conditions.</p>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 chooseus-block">
                            <div className="chooseus-block-one">
                                <div className="static-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-7.png)" }}></div>
                                <div className="overlay-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-8.png)" }}></div>
                                <div className="icon-box"><i className="icon-massage"></i></div>
                                <h5><Link href="/">Personalized Care</Link></h5>
                                <p>Treatment tailored to yours pecific needs, ensuring the best possible recovery  and comfort.</p>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 chooseus-block">
                            <div className="chooseus-block-one">
                                <div className="static-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-7.png)" }}></div>
                                <div className="overlay-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-8.png)" }}></div>
                                <div className="icon-box"><i className="icon-electrotherapy"></i></div>
                                <h5><Link href="/">Modern Therapy</Link></h5>
                                <p>Advanced techniques and up-to-date treatments designed to improve recovery and  overall results.</p>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 chooseus-block">
                            <div className="chooseus-block-one">
                                <div className="static-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-7.png)" }}></div>
                                <div className="overlay-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-8.png)" }}></div>
                                <div className="icon-box"><i className="icon-insurance"></i></div>
                                <h5><Link href="/">Patient-First Care</Link></h5>
                                <p>Care focused on your comfort, needs, and recovery at every step of your treatment.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
