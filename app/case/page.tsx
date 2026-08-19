
import Link from "next/link"
import Image from "next/image"
import Layout from "@/components/layout/Layout";
export default function Case_Page() {

    return (
        <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Case Studies" breadcrumbTitleTwo="Patients" breadcrumbTitleThree="Case Studies">

            <section className="cause-section sec-pad-3">
                <div className="auto-container">
                    <div className="row clearfix">
                        <div className="col-lg-4 col-md-6 col-sm-12 cause-block">
                            <div className="cause-block-one">
                                <div className="image-box">
                                    <figure className="image"><Image src="/assets/images/cause/cause-1.jpg" alt="Image" width={370} height={450} priority /></figure>
                                    <div className="link"><Link href="/case"><i className="icon-right"></i></Link></div>
                                </div>
                                <div className="lower-content">
                                    <h5><Link href="/case">Stroke Rehabilitation</Link></h5>
                                    <p>Stroke affecting movement and coordination.</p>
                                    <span className="sub-title">6-8 weeks // 24 Sessions</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 cause-block">
                            <div className="cause-block-one">
                                <div className="image-box">
                                    <figure className="image"><Image src="/assets/images/cause/cause-2.jpg" alt="Image" width={370} height={450} priority /></figure>
                                    <div className="link"><Link href="/case"><i className="icon-right"></i></Link></div>
                                </div>
                                <div className="lower-content">
                                    <h5><Link href="/case">Knee Injury Rehabilitation</Link></h5>
                                    <p>Knee pain from injury with limited.</p>
                                    <span className="sub-title">4 weeks // 8 Sessions</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 cause-block">
                            <div className="cause-block-one">
                                <div className="image-box">
                                    <figure className="image"><Image src="/assets/images/cause/cause-3.jpg" alt="Image" width={370} height={450} priority /></figure>
                                    <div className="link"><Link href="/case"><i className="icon-right"></i></Link></div>
                                </div>
                                <div className="lower-content">
                                    <h5><Link href="/case">ACL Rehabilitation</Link></h5>
                                    <p>ACL injury with weak knee movement.</p>
                                    <span className="sub-title">5 weeks // 12 Sessions</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 cause-block">
                            <div className="cause-block-one">
                                <div className="image-box">
                                    <figure className="image"><Image src="/assets/images/cause/cause-4.jpg" alt="Image" width={370} height={450} priority /></figure>
                                    <div className="link"><Link href="/case"><i className="icon-right"></i></Link></div>
                                </div>
                                <div className="lower-content">
                                    <h5><Link href="/case">Back Pain Recovery</Link></h5>
                                    <p>Long-term lower back pain affecting daily life.</p>
                                    <span className="sub-title">3 weeks // 6 Sessions</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 cause-block">
                            <div className="cause-block-one">
                                <div className="image-box">
                                    <figure className="image"><Image src="/assets/images/cause/cause-5.jpg" alt="Image" width={370} height={450} priority /></figure>
                                    <div className="link"><Link href="/case"><i className="icon-right"></i></Link></div>
                                </div>
                                <div className="lower-content">
                                    <h5><Link href="/case">Frozen Shoulder Treatment</Link></h5>
                                    <p>Severe shoulder stiffness with limited.</p>
                                    <span className="sub-title">5-6 weeks // 20 Sessions</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 cause-block">
                            <div className="cause-block-one">
                                <div className="image-box">
                                    <figure className="image"><Image src="/assets/images/cause/cause-6.jpg" alt="Image" width={370} height={450} priority /></figure>
                                    <div className="link"><Link href="/case"><i className="icon-right"></i></Link></div>
                                </div>
                                <div className="lower-content">
                                    <h5><Link href="/case">Stroke Rehabilitation</Link></h5>
                                    <p>Stroke affecting movement and coordination.</p>
                                    <span className="sub-title">6-8 weeks // 24 Sessions</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="pagination-wrapper pt_30">
                        <ul className="pagination"> 
                            <li><Link href="/case" className="current">01</Link></li>
                            <li><Link href="/case">02</Link></li>
                            <li><Link href="/case">03</Link></li>
                        </ul>
                    </div>
                </div>
            </section>

        </Layout>
    )
}
