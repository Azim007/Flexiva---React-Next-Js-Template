import Image from "next/image";
import Layout from "@/components/layout/Layout";
import About from "@/components/sections/home3/About";
import Banner from "@/components/sections/innerpage/Banner";
import History from "@/components/sections/innerpage/History";
import Team from "@/components/sections/home3/Team";
export default function About_Page() {

    return (
        <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="About Us" breadcrumbTitleTwo="About" breadcrumbTitleThree="About Us">
            <About/>
            <Banner/>
            <History/>

            <section className="award-section sec-pad-3">
                <div className="auto-container">
                    <div className="row clearfix">
                        <div className="col-lg-4 col-md-12 col-sm-12 image-column">
                            <div className="image-box mr_20">
                                <figure className="image"><Image src="/assets/images/resource/about-5.jpg" alt="Image" width={350} height={532} priority /></figure>
                            </div>
                        </div>
                        <div className="col-lg-8 col-md-12 col-sm-12 content-column">
                            <div className="content-box">
                                <div className="sec-title light">
                                    <span className="sub-title">Awards & Achivements</span>
                                    <h2>Professional Certifications <br /><span>and Achievements</span></h2>
                                </div>
                                <div className="inner-box">
                                    <div className="award-block-one">
                                        <div className="left-column">
                                            <h6>2023</h6>
                                            <div className="text-box">
                                                <h5>Best Rehabilitation Center Award</h5>
                                                <span className="sub-title">National Wellness Association</span>
                                            </div>
                                        </div>
                                        <div className="award-image"><Image src="/assets/images/icons/award-1.png" alt="Image" width={40} height={34} priority /></div>
                                    </div>
                                    <div className="award-block-one">
                                        <div className="left-column">
                                            <h6>2024</h6>
                                            <div className="text-box">
                                                <h5>Excellence in Patient Care Recognition</h5>
                                                <span className="sub-title">Healthcare Service Council</span>
                                            </div>
                                        </div>
                                        <div className="award-image"><Image src="/assets/images/icons/award-2.png" alt="Image" width={30} height={30} priority /></div>
                                    </div>
                                    <div className="award-block-one">
                                        <div className="left-column">
                                            <h6>2025</h6>
                                            <div className="text-box">
                                                <h5>Community Care Excellence Award</h5>
                                                <span className="sub-title">Wellness & Recovery Network</span>
                                            </div>
                                        </div>
                                        <div className="award-image"><Image src="/assets/images/icons/award-1.png" alt="Image" width={40} height={34} priority /></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <div className="pb_110"></div>
            <Team/>
        </Layout>
    )
}
