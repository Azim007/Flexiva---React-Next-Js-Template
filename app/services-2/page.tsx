import Link from "next/link"
import Image from "next/image"
import Layout from "@/components/layout/Layout";
export default function Service_Page_Two() {

    return (
        <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Services 02" breadcrumbTitleTwo="Services" breadcrumbTitleThree="Services 02">
            <section className="service-page2-section sec-pad-2">
                <div className="auto-container">
                    <div className="row clearfix">
                        <div className="col-lg-8 col-md-12 col-sm-12 content-column">
                            <div className="content-inner">
                                <div className="service-block-two mb_30">
                                    <div className="content-box">
                                        <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                                        <h5><Link href="/service-details">Cardiac & Pulmonary</Link></h5>
                                        <span>Heart & Lung Recovery</span>
                                        <div className="icon-box"><i className="icon-heart"></i></div>
                                        <p>Care focused on improving heart and lung function for better endurance and breathing capacity.</p>
                                    </div>
                                    <div className="inner-box">
                                        <div className="feature-box" style={{ backgroundImage: "url(/assets/images/service/service-1.jpg)" }}>
                                            <ul className="feature-list mb_50 clearfix">
                                                <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Post-heart attack rehab</span></li>
                                                <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Breathing exercises (COPD)</span></li>
                                                <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Post-COVID lung rehab</span></li>
                                                <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Asthma management</span></li>
                                                <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Cardiac fitness training</span></li>
                                            </ul>
                                            <div className="btn-box">
                                                <Link href="/index-2" className="theme-btn style-two"><span className="text">Book Now</span><span className="icon"><i className="icon-right"></i></span></Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="service-block-two mb_30">
                                    <div className="content-box">
                                        <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                                        <h5><Link href="/service-details">Muscle and Bone Care</Link></h5>
                                        <span>Bones, Joints & Muscles</span>
                                        <div className="icon-box"><i className="icon-muscles"></i></div>
                                        <p>Treatment focused on improving strength, reducing pain, and supporting healthy body movement.</p>
                                    </div>
                                    <div className="inner-box">
                                        <div className="feature-box" style={{ backgroundImage: "url(/assets/images/service/service-2.jpg)" }}>
                                            <ul className="feature-list mb_50 clearfix">
                                                <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Back & Neck Pain</span></li>
                                                <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Knee & Hip Pain</span></li>
                                                <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Shoulder & Elbow Disorders</span></li>
                                                <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Spondylosis & Disc Problems</span></li>
                                                <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Postural Correction</span></li>
                                            </ul>
                                            <div className="btn-box">
                                                <Link href="/index-2" className="theme-btn style-two"><span className="text">Book Now</span><span className="icon"><i className="icon-right"></i></span></Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="service-block-two mb_30">
                                    <div className="content-box">
                                        <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                                        <h5><Link href="/service-details">Sports & Fitness</Link></h5>
                                        <span>IInjury & Performance</span>
                                        <div className="icon-box"><i className="icon-accident"></i></div>
                                        <p>Care focused on improving performance, preventing injuries, and supporting active lifestyles.</p>
                                    </div>
                                    <div className="inner-box">
                                        <div className="feature-box" style={{ backgroundImage: "url(/assets/images/service/service-3.jpg)" }}>
                                            <ul className="feature-list mb_50 clearfix">
                                                <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Ligament & tendon injuries</span></li>
                                                <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Muscle strains & sprains</span></li>
                                                <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>ACL / PCL rehabilitation</span></li>
                                                <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Rotator cuff injuries</span></li>
                                                <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Shin splints & runner&apos;s knee</span></li>
                                            </ul>
                                            <div className="btn-box">
                                                <Link href="/index-2" className="theme-btn style-two"><span className="text">Book Now</span><span className="icon"><i className="icon-right"></i></span></Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="service-block-two mb_30">
                                    <div className="content-box">
                                        <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                                        <h5><Link href="/service-details">Cardiac & Pulmonary</Link></h5>
                                        <span>Heart & Lung Recovery</span>
                                        <div className="icon-box"><i className="icon-heart"></i></div>
                                        <p>Care focused on improving heart and lung function for better endurance and breathing capacity.</p>
                                    </div>
                                    <div className="inner-box">
                                        <div className="feature-box" style={{ backgroundImage: "url(/assets/images/service/service-1.jpg)" }}>
                                            <ul className="feature-list mb_50 clearfix">
                                                <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Post-heart attack rehab</span></li>
                                                <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Breathing exercises (COPD)</span></li>
                                                <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Post-COVID lung rehab</span></li>
                                                <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Asthma management</span></li>
                                                <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Cardiac fitness training</span></li>
                                            </ul>
                                            <div className="btn-box">
                                                <Link href="/index-2" className="theme-btn style-two"><span className="text">Book Now</span><span className="icon"><i className="icon-right"></i></span></Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="service-block-two mb_30">
                                    <div className="content-box">
                                        <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                                        <h5><Link href="/service-details">Muscle and Bone Care</Link></h5>
                                        <span>Bones, Joints & Muscles</span>
                                        <div className="icon-box"><i className="icon-muscles"></i></div>
                                        <p>Treatment focused on improving strength, reducing pain, and supporting healthy body movement.</p>
                                    </div>
                                    <div className="inner-box">
                                        <div className="feature-box" style={{ backgroundImage: "url(/assets/images/service/service-2.jpg)" }}>
                                            <ul className="feature-list mb_50 clearfix">
                                                <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Back & Neck Pain</span></li>
                                                <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Knee & Hip Pain</span></li>
                                                <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Shoulder & Elbow Disorders</span></li>
                                                <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Spondylosis & Disc Problems</span></li>
                                                <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Postural Correction</span></li>
                                            </ul>
                                            <div className="btn-box">
                                                <Link href="/index-2" className="theme-btn style-two"><span className="text">Book Now</span><span className="icon"><i className="icon-right"></i></span></Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-12 col-sm-12 sidebar-column">
                            <div className="service-sidebar">
                                <div className="contact-widget">
                                    <div className="icon-box"><i className="icon-consulting"></i></div>
                                    <span className="sub-title">BOOK A CONSULTATION</span>
                                    <h2>Begin Healing <span>With Expert Help</span></h2>
                                    <p>Hours: Mon - Sat: 9:00 am - 7:00 pm</p>
                                    <div className="support-box">
                                        <h6><span className="sub-title">Support:</span><Link href="tel:80045678901">+800 45 6789 01</Link></h6>
                                        <div className="icon"><i className="icon-phone-call"></i></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    )
}
