import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/layout/Layout";
export default function Team_Page() {

    return (
        <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Our Team" breadcrumbTitleTwo="About" breadcrumbTitleThree="Team">
            <section className="team-section centred sec-pad-2">
                <div className="auto-container">
                    <div className="row clearfix">
                        <div className="col-lg-4 col-md-6 col-sm-12 team-block">
                            <div className="team-block-one">
                                <div className="title-box">
                                    <h5><Link href="/team">Michael <span>Brown</span></Link></h5>
                                    <span className="designation">Founder & Clinical Director</span>
                                </div>
                                <div className="image-box">
                                    <figure className="image"><Link href="/team"><Image src="/assets/images/team/team-1.jpg" alt="Image" width={370} height={370} priority /></Link></figure>
                                </div>
                                <div className="text-box">
                                    <p>Specializes in anxiety, depression, and emotional wellbeing.</p>
                                    <ul className="social-links">
                                        <li><Link href="/team"><i className="icon-instagram"></i></Link></li>
                                        <li><span className="bar"></span></li>
                                        <li><Link href="/team"><i className="icon-twitter"></i></Link></li>
                                        <li><span className="bar"></span></li>
                                        <li><Link href="/team"><i className="icon-youtube"></i></Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 team-block">
                            <div className="team-block-one">
                                <div className="title-box">
                                    <h5><Link href="/team">James <span>Wilson</span></Link></h5>
                                    <span className="designation">Head of Rehabilitation</span>
                                </div>
                                <div className="image-box">
                                    <figure className="image"><Link href="/team"><Image src="/assets/images/team/team-2.jpg" alt="Image" width={370} height={370} priority /></Link></figure>
                                </div>
                                <div className="text-box">
                                    <p>Focused on stress management and personal growth.</p>
                                    <ul className="social-links">
                                        <li><Link href="/team"><i className="icon-instagram"></i></Link></li>
                                        <li><span className="bar"></span></li>
                                        <li><Link href="/team"><i className="icon-twitter"></i></Link></li>
                                        <li><span className="bar"></span></li>
                                        <li><Link href="/team"><i className="icon-youtube"></i></Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 team-block">
                            <div className="team-block-one">
                                <div className="title-box">
                                    <h5><Link href="/team">David <span>Miller</span></Link></h5>
                                    <span className="designation">Care Coordinator Lead</span>
                                </div>
                                <div className="image-box">
                                    <figure className="image"><Link href="/team"><Image src="/assets/images/team/team-3.jpg" alt="Image" width={370} height={370} priority /></Link></figure>
                                </div>
                                <div className="text-box">
                                    <p>Manages patient care, scheduling, and coordination for treatment.</p>
                                    <ul className="social-links">
                                        <li><Link href="/team"><i className="icon-instagram"></i></Link></li>
                                        <li><span className="bar"></span></li>
                                        <li><Link href="/team"><i className="icon-twitter"></i></Link></li>
                                        <li><span className="bar"></span></li>
                                        <li><Link href="/team"><i className="icon-youtube"></i></Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 team-block">
                            <div className="team-block-one">
                                <div className="title-box">
                                    <h5><Link href="/team">Noah <span>Carter</span></Link></h5>
                                    <span className="designation">Recovery Specialist</span>
                                </div>
                                <div className="image-box">
                                    <figure className="image"><Link href="/team"><Image src="/assets/images/team/team-4.jpg" alt="Image" width={370} height={370} priority /></Link></figure>
                                </div>
                                <div className="text-box">
                                    <p>Supports patients through rehabilitation to restore daily function.</p>
                                    <ul className="social-links">
                                        <li><Link href="/team"><i className="icon-instagram"></i></Link></li>
                                        <li><span className="bar"></span></li>
                                        <li><Link href="/team"><i className="icon-twitter"></i></Link></li>
                                        <li><span className="bar"></span></li>
                                        <li><Link href="/team"><i className="icon-youtube"></i></Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 team-block">
                            <div className="team-block-one">
                                <div className="title-box">
                                    <h5><Link href="/team">Liam <span>Harris</span></Link></h5>
                                    <span className="designation">Rehabilitation Consultant</span>
                                </div>
                                <div className="image-box">
                                    <figure className="image"><Link href="/team"><Image src="/assets/images/team/team-5.jpg" alt="Image" width={370} height={370} priority /></Link></figure>
                                </div>
                                <div className="text-box">
                                    <p>Provides expert guidance to improve overall physical function.</p>
                                    <ul className="social-links">
                                        <li><Link href="/team"><i className="icon-instagram"></i></Link></li>
                                        <li><span className="bar"></span></li>
                                        <li><Link href="/team"><i className="icon-twitter"></i></Link></li>
                                        <li><span className="bar"></span></li>
                                        <li><Link href="/team"><i className="icon-youtube"></i></Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 team-block">
                            <div className="team-block-one">
                                <div className="title-box">
                                    <h5><Link href="/team">Michael <span>Brown</span></Link></h5>
                                    <span className="designation">Founder & Clinical Director</span>
                                </div>
                                <div className="image-box">
                                    <figure className="image"><Link href="/team"><Image src="/assets/images/team/team-6.jpg" alt="Image" width={370} height={370} priority /></Link></figure>
                                </div>
                                <div className="text-box">
                                    <p>Specializes in anxiety, depression, and emotional wellbeing.</p>
                                    <ul className="social-links">
                                        <li><Link href="/team"><i className="icon-instagram"></i></Link></li>
                                        <li><span className="bar"></span></li>
                                        <li><Link href="/team"><i className="icon-twitter"></i></Link></li>
                                        <li><span className="bar"></span></li>
                                        <li><Link href="/team"><i className="icon-youtube"></i></Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    )
}
