
import Image from "next/image";
import Link from "next/link"
import Layout from "@/components/layout/Layout";
import ContactForm from "@/components/elements/ContactForm";
export default function Contact_Page() {

    return (
        <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Contact Us" breadcrumbTitleTwo="Contact" breadcrumbTitleThree="Contact">


        <section className="contact-info-section">
            <div className="auto-container">
                <div className="row clearfix">
                    <div className="col-lg-3 col-md-6 col-sm-12 single-column">
                        <div className="info-block-one">
                            <div className="icon-box"><i className="icon-gps"></i></div>
                            <h6>Location</h6>
                            <p>34 Sunset Blvd, Los Angeles, CA 90015.</p>
                            <div className="link"><Link href="https://www.google.com/maps" target="_blank"><span className="sub-title">View On Map</span><i className="icon-right"></i></Link></div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-12 single-column">
                        <div className="info-block-one">
                            <div className="icon-box"><i className="icon-phone-call"></i></div>
                            <h6>Call us</h6>
                            <p><Link href="tel:8004567890102">+800 45 6789 01 & 02</Link></p>
                            <p className="mb-0">Whats app</p>
                            <p className="mb-0"><Link href="13055554821">+1 (305) 555-4821</Link></p>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-12 single-column">
                        <div className="info-block-one">
                            <div className="icon-box"><i className="icon-mail"></i></div>
                            <h6>Mail us</h6>
                            <p className="pb_25"><Link href="mailto:helpteam@example.com">helpteam@example.com</Link></p>
                            <div className="link"><Link href="/contact"><span className="sub-title">Send Mail</span><i className="icon-right"></i></Link></div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-12 single-column">
                        <div className="info-block-one">
                            <div className="icon-box"><i className="icon-timer"></i></div>
                            <h6>Off.Hours</h6>
                            <p>Mon - Sat: 9 am to 7 pm <br /><span>(Sun:Closed)</span></p>
                            <div className="link"><Link href="/contact"><span className="sub-title">Schedule</span><i className="icon-right"></i></Link></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        

        <section className="consultation-section">
            <div className="auto-container">
                <div className="row clearfix">
                    <div className="col-lg-6 col-md-12 col-sm-12 left-column">
                        <div className="content-box centred">
                            <div className="icon-box"><i className="icon-consulting"></i></div>
                            <span className="sub-title mb_12">BOOK A CONSULTATION</span>
                            <h2>Begin Healing <br /><span>With Expert Help</span></h2>
                            <p>Appointment Hours: Mon - Sat: 9:00 am - 7:00 pm</p>
                            <div className="support-box">
                                <h6><span className="sub-title">Support:</span><Link href="tel:80045678901">+800 45 6789 01</Link></h6>
                                <div className="icon"><i className="icon-phone-call"></i></div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-12 col-sm-12 right-column">
                        <figure className="image-box"><Image src="/assets/images/resource/consultation-1.jpg" alt="Image" width={585} height={651} priority /></figure>
                    </div>
                </div>
            </div>
        </section>
        

        <section className="contact-section sec-pad">
            <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/shape-33.png)" }}></div>
            <div className="auto-container">
                <div className="sec-title centred">
                    <span className="sub-title">Send Message</span>
                    <h2>Let&apos;s Start the <br /><span>Conversation Today</span></h2>
                    <p className="pt_20">We are here to answer your questions with care and support.</p>
                </div>
                <div className="form-inner">
                    <ContactForm/>
                </div>
            </div>
        </section>

        </Layout>
    )
}
