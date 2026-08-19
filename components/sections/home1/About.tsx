import Image from "next/image";
import Link from "next/link";
import RoundTextScript from "@/components/elements/CircleText";

export default function About() {
  return (
    <>
        <section className="about-section sec-pad">
            <RoundTextScript />
            <div className="auto-container">
                <div className="title-box">
                    <div className="sec-title">
                        <span className="sub-title">About Us</span>
                        <h2>Leading Trusted Experts in <br /><span>Pain Recovery</span></h2>
                    </div>
                    <div className="btn-box">
                        <Link href="/about" className="theme-btn"><span className="text">More About Us</span><span className="icon"><i className="icon-right"></i></span></Link>
                    </div>
                </div>
                <div className="row clearfix">
                    <div className="col-lg-4 col-md-6 col-sm-12 feature-block">
                        <div className="feature-block-one">
                            <div className="icon-box"><Image src="/assets/images/icons/icon-11.png" alt="Icon" width={32} height={30} priority /></div>
                            <div className="inner-box">
                                <h4>Experienced</h4>
                                <p>Professionals trained to deliver safe and reliable electrical work.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 feature-block">
                        <div className="feature-block-one">
                            <div className="icon-box"><Image src="/assets/images/icons/icon-11.png" alt="Icon" width={32} height={30} priority /></div>
                            <div className="inner-box">
                                <h4>Advanced Therapy</h4>
                                <p>Modern techniques designed to improve recovery and reduce pain.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 feature-block">
                        <div className="feature-block-one">
                            <div className="icon-box"><Image src="/assets/images/icons/icon-11.png" alt="Icon" width={32} height={30} priority /></div>
                            <div className="inner-box">
                                <h4>Safe & Comfortable</h4>
                                <p>Ensuring a smooth and relaxing recovery experience for patients.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 image-block">
                        <figure className="image-box"><Image src="/assets/images/resource/about-1.jpg" alt="Image" width={370} height={436} priority /></figure>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 experience-block">
                        <div className="experience-inner centred">
                            <div className="upper-inner">
                                <h5>Experience</h5>
                                <h2>28<span>+</span></h2>
                                <p>Years of Excellence in Rehabilitation Services</p>
                            </div>
                            <div className="customer-box">
                                <ul className="customer-list">
                                    <li><Image src="/assets/images/resource/customer-1.jpg" alt="Image" width={50} height={50} priority /></li>
                                    <li><Image src="/assets/images/resource/customer-2.jpg" alt="Image" width={50} height={50} priority /></li>
                                    <li className="z_2"><span>30+</span></li>
                                    <li className="z_1"><Image src="/assets/images/resource/customer-3.jpg" alt="Image" width={50} height={50} priority /></li>
                                    <li><Image src="/assets/images/resource/customer-4.jpg" alt="Image" width={50} height={50} priority /></li>
                                </ul>
                                <p>Rehabilitation Specialists</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-12 col-sm-12 author-block">
                        <div className="author-box">
                            <div className="circle-box">
                                <div className="icon-box"><Image src="/assets/images/icons/icon-12.png" alt="Image" width={50} height={50} priority /></div>
                                <span id="curve_text_1" className="curve-text">Helping People Move Better Every Day .</span>
                            </div>
                            <p>At Pain-Free Living Rehabilitation, we focus on delivering effective, patient-centered care designed to relieve pain and restore mobility. Our experiencedteam uses modern techniques and tailored treatment plans to support your recovery journey every step of the way.</p>
                            <h6>Dr. Alexander Reed</h6>
                            <span className="designation">Founder & Advanced Rehabilitation Specialist</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
