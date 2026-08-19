import Link from "next/link"
import Image from "next/image"
import Layout from "@/components/layout/Layout";
export default function Service_Page_Two() {

    return (
        <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Services 01" breadcrumbTitleTwo="Services" breadcrumbTitleThree="Services 01">
            <section className="service-section bg-color-1 sec-pad-2 centred">
                <div className="bg-pattern-2" style={{ backgroundImage: "url(/assets/images/shape/shape-2.jpg)" }}></div>
                <div className="auto-container">
                    <div className="row clearfix">
                        <div className="col-lg-3 col-md-6 col-sm-12 service-block">
                            <div className="service-block-one">
                                <h5><Link href="/service-details">Pain & Recovery</Link></h5>
                                <div className="image-box">
                                    <div className="icon-box"><i className="icon-thigh"></i></div>
                                    <figure className="image"><Link href="/service-details"><Image src="/assets/images/resource/service-1.jpg" alt="Image" width={250} height={170} priority /></Link></figure>
                                </div>
                                <div className="text-box">
                                    <p>Simple care to reduce pain & help your body heal so you can move comfortably.</p>
                                    <div className="link p_relative">
                                        <Link href="/service-details" className="static-link"><i className="icon-right-arrow"></i></Link>
                                        <Link href="/service-details" className="overlay-link"><span className="text">Read&nbsp;More</span><i className="icon-right-arrow"></i></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 service-block">
                            <div className="service-block-one">
                                <h5><Link href="/service-details-2">Movement & Therapy</Link></h5>
                                <div className="image-box">
                                    <div className="icon-box"><i className="icon-pilates"></i></div>
                                    <figure className="image"><Link href="/service-details-2"><Image src="/assets/images/resource/service-2.jpg" alt="Image" width={250} height={170} priority /></Link></figure>
                                </div>
                                <div className="text-box">
                                    <p>Guided exercises and hands-on care to improve overall body function.</p>
                                    <div className="link p_relative">
                                        <Link href="/service-details-2" className="static-link"><i className="icon-right-arrow"></i></Link>
                                        <Link href="/service-details-2" className="overlay-link"><span className="text">Read&nbsp;More</span><i className="icon-right-arrow"></i></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 service-block">
                            <div className="service-block-one">
                                <h5><Link href="/service-details-3">Injury & Sports Care</Link></h5>
                                <div className="image-box">
                                    <div className="icon-box"><i className="icon-healthcare"></i></div>
                                    <figure className="image"><Link href="/service-details-3"><Image src="/assets/images/resource/service-3.jpg" alt="Image" width={250} height={170} priority /></Link></figure>
                                </div>
                                <div className="text-box">
                                    <p>Targeted treatment to heal injuries, restore strength, and help you return to activity</p>
                                    <div className="link p_relative">
                                        <Link href="/service-details-3" className="static-link"><i className="icon-right-arrow"></i></Link>
                                        <Link href="/service-details-3" className="overlay-link"><span className="text">Read&nbsp;More</span><i className="icon-right-arrow"></i></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 service-block">
                            <div className="service-block-one">
                                <h5><Link href="/service-details-4">Spine & Posture</Link></h5>
                                <div className="image-box">
                                    <div className="icon-box"><i className="icon-chiropractic-1"></i></div>
                                    <figure className="image"><Link href="/service-details-4"><Image src="/assets/images/resource/service-4.jpg" alt="Image" width={250} height={170} priority /></Link></figure>
                                </div>
                                <div className="text-box">
                                    <p>Simple care to reduce pain and help your body heal so you can move comfortably.</p>
                                    <div className="link p_relative">
                                        <Link href="/service-details-4" className="static-link"><i className="icon-right-arrow"></i></Link>
                                        <Link href="/service-details-4" className="overlay-link"><span className="text">Read&nbsp;More</span><i className="icon-right-arrow"></i></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 service-block">
                            <div className="service-block-one">
                                <h5><Link href="/service-details">Electrotherapy</Link></h5>
                                <div className="image-box">
                                    <div className="icon-box"><i className="icon-healthcare"></i></div>
                                    <figure className="image"><Link href="/service-details"><Image src="/assets/images/resource/service-7.jpg" alt="Image" width={250} height={170} priority /></Link></figure>
                                </div>
                                <div className="text-box">
                                    <p>Targeted treatment to heal injuries, restore strength, and help you return to activity</p>
                                    <div className="link p_relative">
                                        <Link href="/service-details" className="static-link"><i className="icon-right-arrow"></i></Link>
                                        <Link href="/service-details" className="overlay-link"><span className="text">Read&nbsp;More</span><i className="icon-right-arrow"></i></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 service-block">
                            <div className="service-block-one">
                                <h5><Link href="/service-details-2">Chiropractic</Link></h5>
                                <div className="image-box">
                                    <div className="icon-box"><i className="icon-chiropractic-1"></i></div>
                                    <figure className="image"><Link href="/service-details-2"><Image src="/assets/images/resource/service-8.jpg" alt="Image" width={250} height={170} priority /></Link></figure>
                                </div>
                                <div className="text-box">
                                    <p>Simple care to reduce pain and help your body heal so you can move comfortably.</p>
                                    <div className="link p_relative">
                                        <Link href="/service-details-2" className="static-link"><i className="icon-right-arrow"></i></Link>
                                        <Link href="/service-details-2" className="overlay-link"><span className="text">Read&nbsp;More</span><i className="icon-right-arrow"></i></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 service-block">
                            <div className="service-block-one">
                                <h5><Link href="/service-details-3">Pain & Recovery</Link></h5>
                                <div className="image-box">
                                    <div className="icon-box"><i className="icon-thigh"></i></div>
                                    <figure className="image"><Link href="/service-details-3"><Image src="/assets/images/resource/service-9.jpg" alt="Image" width={250} height={170} priority /></Link></figure>
                                </div>
                                <div className="text-box">
                                    <p>Simple care to reduce pain & help your body heal so you can move comfortably.</p>
                                    <div className="link p_relative">
                                        <Link href="/service-details-3" className="static-link"><i className="icon-right-arrow"></i></Link>
                                        <Link href="/service-details-3" className="overlay-link"><span className="text">Read&nbsp;More</span><i className="icon-right-arrow"></i></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 service-block">
                            <div className="service-block-one">
                                <h5><Link href="/service-details-4">Movement & Therapy</Link></h5>
                                <div className="image-box">
                                    <div className="icon-box"><i className="icon-pilates"></i></div>
                                    <figure className="image"><Link href="/service-details-4"><Image src="/assets/images/resource/service-10.jpg" alt="Image" width={250} height={170} priority /></Link></figure>
                                </div>
                                <div className="text-box">
                                    <p>Guided exercises and hands-on care to improve overall body function.</p>
                                    <div className="link p_relative">
                                        <Link href="/service-details-4" className="static-link"><i className="icon-right-arrow"></i></Link>
                                        <Link href="/service-details-4" className="overlay-link"><span className="text">Read&nbsp;More</span><i className="icon-right-arrow"></i></Link>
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
