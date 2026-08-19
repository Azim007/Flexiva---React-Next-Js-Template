import Link from "next/link"
import Image from "next/image"
import Layout from "@/components/layout/Layout";
import Faq from "@/components/sections/innerpage/Faq";
export default function Service_Details_Six() {

    return (
        <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Chiropractic Rehabilitation" breadcrumbTitleTwo="Services" breadcrumbTitleThree="Service Details">
            <section className="service-details sec-pad-3">
                <div className="auto-container">
                    <div className="row clearfix">
                        <div className="col-lg-8 col-md-12 col-sm-12 content-side">
                            <div className="service-details-content">
                                <figure className="image-box mb_45"><Image src="/assets/images/service/service-17.jpg" alt="Image" width={770} height={500} priority /></figure>
                                <p className="mb_45">Muscle and bone care rehabilitation helps individuals recover from injuries, pain, surgeries, and mobility challenges through personalized therapy and treatment programs. Our specialists focus on reducing discomfort, improving movement, restoring strength and flexibility, and supporting long-term wellness and overall physical health.</p>
                                <div className="feature-box mb_40">
                                    <h3 className="mb_30">Conditions We Treat</h3>
                                    <ul className="list-row">
                                        <li><i className="icon-check-2"></i><span>Muscle Pain & Stiffness</span></li>
                                        <li><i className="icon-check-2"></i><span>Post-surgery rehabilitation</span></li>
                                    </ul>
                                    <ul className="list-row">
                                        <li><i className="icon-check-2"></i><span>Joint pain and arthritis</span></li>
                                        <li><i className="icon-check-2"></i><span>Mobility and balance issues</span></li>
                                    </ul>
                                    <ul className="list-row">
                                        <li><i className="icon-check-2"></i><span>Back and neck pain</span></li>
                                        <li><i className="icon-check-2"></i><span>Chronic muscle pain conditions</span></li>
                                    </ul>
                                    <ul className="list-row">
                                        <li><i className="icon-check-2"></i><span>Bone fractures and recovery</span></li>
                                        <li><i className="icon-check-2"></i><span>Joint swelling and inflammation</span></li>
                                    </ul>
                                </div>
                                <div className="service-box mb_40">
                                    <h3 className="mb_18">Our Rehabilitation Services</h3>
                                    <p className="mb_30">We provide specialized rehabilitation treatments and therapy programs designed to improve mobility, reduce pain, restore strength, and support long-term recovery.</p>
                                    <div className="inner-box">
                                        <div className="single-item">
                                            <div className="title-box">
                                                <div className="icon-box"><Image src="/assets/images/icons/icon-17.png" alt="Icon" width={32} height={30} priority /></div>
                                                <h5>Physical Therapy</h5>
                                            </div>
                                            <div className="text-box">
                                                <p>Customized exercises and therapy techniques to improve movement, strength, and flexibility.</p>
                                            </div>
                                        </div>
                                        <div className="single-item">
                                            <div className="title-box">
                                                <div className="icon-box"><Image src="/assets/images/icons/icon-17.png" alt="Icon" width={32} height={30} priority /></div>
                                                <h5>Strength & Mobility Training</h5>
                                            </div>
                                            <div className="text-box">
                                                <p>Programs focused on restoring balance, coordination, and daily physical function.</p>
                                            </div>
                                        </div>
                                        <div className="single-item">
                                            <div className="title-box">
                                                <div className="icon-box"><Image src="/assets/images/icons/icon-17.png" alt="Icon" width={32} height={30} priority /></div>
                                                <h5>Pain Management Therapy</h5>
                                            </div>
                                            <div className="text-box">
                                                <p>Treatments designed to reduce pain, inflammation, and muscle discomfort with effective therapy solutions.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="benefits-box mb_35">
                                    <h3 className="mb_30">Benefits Of Service</h3>
                                    <div className="row align-items-center">
                                        <div className="col-lg-6 col-md-6 col-sm-12 image-column">
                                            <figure className="image-box mr_10"><Image src="/assets/images/service/service-12.jpg" alt="Image" width={360} height={395} priority /></figure>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-12 text-column">
                                            <div className="text-box">
                                                <p>Our rehabilitation services help improve recovery, reduce pain, and support better movement and wellness.Ipsum</p>
                                                <ul className="list-item">
                                                    <li><i className="icon-shape"></i><span>Improved mobility and flexibility</span></li>
                                                    <li><i className="icon-shape"></i><span>Reduced pain and muscle tension</span></li>
                                                    <li><i className="icon-shape"></i><span>Faster recovery and healing</span></li>
                                                    <li><i className="icon-shape"></i><span>Better posture and body</span></li>
                                                    <li><i className="icon-shape"></i><span>movement</span></li>
                                                    <li><i className="icon-shape"></i><span>Support for long-term wellness</span></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="process-box">
                                    <h3 className="mb_35">Treatment Process</h3>
                                    <Faq/>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-12 col-sm-12 sidebar-side">
                            <div className="service-sidebar default-sidebar">
                                <div className="category-widget mb_30">
                                    <div className="widget-title mb_30">
                                        <h5>Our Services</h5>
                                    </div>
                                    <div className="widget-content">
                                        <ul className="category-list clearfix">
                                            <li><Link href="/service-details"><h6>Pain & Recovery</h6><i className="icon-right-1"></i></Link></li>
                                            <li><Link href="/service-details-2"><h6>Movement & Therapy</h6><i className="icon-right-1"></i></Link></li>
                                            <li><Link href="/service-details-3"><h6>Injury & Sports Care</h6><i className="icon-right-1"></i></Link></li>
                                            <li><Link href="/service-details-4"><h6>Spine & Posture</h6><i className="icon-right-1"></i></Link></li>
                                            <li><Link href="/service-details-5"><h6>Electrotherapy Treatment</h6><i className="icon-right-1"></i></Link></li>
                                            <li><Link href="/service-details-6" className="current"><h6>Chiropractic Rehabilitation</h6><i className="icon-right-1"></i></Link></li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="brochures-widget mb_30">
                                    <div className="widget-title mb_30">
                                        <h5>Brochures</h5>
                                    </div>
                                    <div className="widget-content">
                                        <ul className="brochures-list clearfix">
                                            <li><h6><i className="icon-pdf"></i><span>Service Details</span></h6><button type="button"><i className="icon-download"></i></button></li>
                                            <li><h6><i className="icon-pdf"></i><span>Pricing Details</span></h6><button type="button"><i className="icon-download"></i></button></li>
                                        </ul>
                                    </div>
                                </div>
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
