
import Link from "next/link";
import Image from "next/image";

export default function About() {
  return (
    <>
        <section className="about-style-two bg-color-1 sec-pad">
            <div className="auto-container">
                <div className="row clearfix">
                    <div className="col-lg-3 col-md-12 col-sm-12 small-column">
                        <div className="small-block">
                            <span className="sub-title mb_55">About Flexiva</span>
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/resource/about-2.jpg" alt="Image" width={272} height={324} priority /></figure>
                            </div>
                            <div className="award-box bg-color-1">
                                <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-16.png)" }}></div>
                                <div className="inner">
                                    <h6>Best Rehabilitation Center</h6>
                                    <p>Award By Nach 2025</p>
                                </div>
                            </div>
                            <figure className="signature"><Image src="/assets/images/icons/signature-1.png" alt="Image" width={140} height={84} priority /></figure>
                            <div className="author-box centred">
                                <h6>Dr. Alexander Reed</h6>
                                <p>Founder & Advanced Rehabilitation Specialist.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-9 col-md-12 col-sm-12 big-column">
                        <div className="big-block ml_100">
                            <div className="sec-title">
                                <h2>Dedicated to Your Health <br /><span>and Recovery</span></h2>
                                <h3>Our Mission has always been simple to give every patient the confidence to move freely again, without pain, without fear.</h3>
                            </div>
                            <div className="row clearfix">
                                <div className="col-lg-6 col-md-6 col-sm-12 feature-column">
                                    <div className="feature-block">
                                        <div className="single-item">
                                            <div className="icon-box"><i className="icon-healthcare"></i></div>
                                            <h5><Link href="/index-4">Patient First Care</Link></h5>
                                            <p>Care focused on your needs, comfort, and goals for the best recovery.</p>
                                        </div>
                                    </div>
                                    <div className="feature-block">
                                        <div className="single-item">
                                            <div className="icon-box"><i className="icon-chiropractic-1"></i></div>
                                            <h5><Link href="/index-4">Evidence Based Therapy</Link></h5>
                                            <p>Treatments guided by proven methods and research for effective recovery.</p>
                                        </div>
                                    </div>
                                    <div className="btn-box">
                                        <Link href="/about" className="theme-btn style-two"><span className="text">More About Us</span><span className="icon"><i className="icon-right"></i></span></Link>
                                    </div>
                                </div>
                                <div className="col-lg-6 col-md-6 col-sm-12 image-column">
                                    <figure className="image-box"><Image src="/assets/images/resource/about-3.jpg" alt="Image" width={370} height={496} priority /></figure>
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
