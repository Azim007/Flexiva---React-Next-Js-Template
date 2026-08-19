'use client';
import { useEffect } from "react";
import Link from "next/link"
import Image from "next/image"
import Layout from "@/components/layout/Layout";
import Marquee from "@/components/elements/Marquee";
export default function Patients_Page() {

    useEffect(() => {
        const accBtns = document.querySelectorAll<HTMLDivElement>(".acc-btn");
    
        accBtns.forEach((btn) => {
          btn.addEventListener("click", () => {
            const parent = btn.closest(".accordion.block");
            const content = parent?.querySelector(".acc-content");
    
            // close all
            document.querySelectorAll(".accordion.block").forEach((block) => {
              block.classList.remove("active-block");
              block
                .querySelector(".acc-btn")
                ?.classList.remove("active");
              (block.querySelector(".acc-content") as HTMLElement)?.classList.remove("current");
            });
    
            // open selected
            if (parent && content) {
              parent.classList.add("active-block");
              btn.classList.add("active");
              content.classList.add("current");
            }
          });
        });
    
        return () => {
          accBtns.forEach((btn) => {
            btn.replaceWith(btn.cloneNode(true)); // remove event listeners cleanly
          });
        };
    }, []);

    return (
        <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="New Patient" breadcrumbTitleTwo="Patients" breadcrumbTitleThree="New Patient">
            <section className="recovery-section sec-pad-2">
                <div className="auto-container">
                    <div className="sec-title centred">
                        <span className="sub-title">Your Recovery Begins Here</span>
                        <h2>Welcome to Your <span>Recovery Journey</span></h2>
                        <p>We are here to provide compassionate care, professional guidance, and a comfortable healing experience from your very first visit.</p>
                    </div>
                    <div className="row">
                        <div className="col-lg-3 col-md-6 col-sm-12 recovery-block">
                            <div className="recovery-block-one">
                                <div className="icon-box"><Image src="/assets/images/icons/icon-21.png" alt="Icon" width={35} height={40} priority /></div>
                                <h5>Patient Registration Form</h5>
                                <p>File Size: 2.5 Mb</p>
                                <button className="theme-btn" type="button"><span className="text">Download</span><span className="icon"><i className="icon-right"></i></span></button>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-12 recovery-block">
                            <div className="recovery-block-one">
                                <div className="icon-box"><Image src="/assets/images/icons/icon-21.png" alt="Icon" width={35} height={40} priority /></div>
                                <h5>Medical History Form</h5>
                                <p>File Size: 1.5 Mb</p>
                                <button className="theme-btn" type="button"><span className="text">Download</span><span className="icon"><i className="icon-right"></i></span></button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            

            <section className="steps-section-one">
                <div className="outer-container">
                    <div className="inner-container bg-color-1">
                        <div className="steps-block-one pt_120">
                            <div className="bg-image" style={{ backgroundImage: "url(/assets/images/background/steps-1.jpg)" }}></div>
                            <div className="bg-color bg-color-1"></div>
                            <div className="auto-container">
                                <div className="row clearfix">
                                    <div className="col-lg-8 col-md-12 col-sm-12 content-column">
                                        <div className="content-box">
                                            <h3>01</h3>
                                            <div className="sec-title light">
                                                <span className="sub-title">Before Your Appointment</span>
                                                <h2>Consultation <br /><span>Preparation Guide</span></h2>
                                            </div>
                                            <div className="text-box">
                                                <p>Helpful information, required documents, and important preparation steps to help you feelready, comfortable, and fully prepared for your consultation and appointment experience.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4 col-md-12 col-sm-12 inner-column">
                                        <div className="inner-box">
                                            <div className="feature-content">
                                                <div className="text-box centred">
                                                    <h5>Before Your Visit</h5>
                                                    <p>Please review these important guidelines before your appointment.</p>
                                                </div>
                                                <ul className="feature-list clearfix">
                                                    <li><i className="icon-check-2"></i><span>Bring a valid ID</span></li>
                                                    <li><i className="icon-check-2"></i><span>Complete all required documents</span></li>
                                                    <li><i className="icon-check-2"></i><span>Arrive 15 minutes early</span></li>
                                                    <li><i className="icon-check-2"></i><span>Bring insurance details if available.</span></li>
                                                    <li><i className="icon-check-2"></i><span>Bring insurance details if available.</span></li>
                                                </ul>
                                            </div>
                                            <div className="lower-content">
                                                <Link href="/patients" className="theme-btn light"><span className="text">Make an Appointment</span><span className="icon"><i className="icon-right"></i></span></Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="steps-block-two">
                            <div className="sliding-text">
                                <Marquee speed={60} direction="left" pauseOnHover>
                                <div className="marquee_mode-rightToLeft">
                                    <ul className="text-list">
                                        <li>Expert Therapy </li>
                                        <li><span className="decore"></span></li>
                                        <li>Better Wellness</li>
                                        <li><span className="decore"></span></li>
                                        <li>Supportive Care</li>
                                        <li><span className="decore"></span></li>
                                        <li>Recovery With Confidence</li>
                                    </ul>
                                </div>
                                </Marquee>
                            </div>
                            <div className="auto-container">
                                <div className="inner-box">
                                    <div className="row align-items-center">
                                        <div className="col-lg-6 col-md-12 col-sm-12 title-column">
                                            <div className="sec-title centred light">
                                                <h3>02</h3>
                                                <span className="sub-title">During Your Appointment</span>
                                                <h2>What to Expect <span>During Your <br />Visit</span></h2>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-12 col-sm-12 inner-column">
                                            <div className="content-box">
                                                <div className="single-item">
                                                    <h5>Consultation & Assessment</h5>
                                                    <p>A complete evaluation of your health condition, medical history, symptoms, and recovery.</p>
                                                </div>
                                                <div className="single-item">
                                                    <h5>Personalized Treatment Planning</h5>
                                                    <p>Customized treatment plans designed to match your health needs, recovery goals, lifestyle, medical condition.</p>
                                                </div>
                                                <div className="single-item">
                                                    <h5>Recovery Support Guidance</h5>
                                                    <p>A complete evaluation of your health condition, medical history, symptoms, and recovery needs.</p>
                                                </div>
                                                <div className="single-item">
                                                    <h5>Therapy and Wellness Consultation</h5>
                                                    <p>Professional consultation sessions focused on therapy, wellness guidance, recovery support, and improving.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            

            <section className="steps-section-two sec-pad-3">
                <div className="auto-container">
                    <div className="sec-title centred">
                        <h3>03</h3>
                        <span className="sub-title">After Your Appointment</span>
                        <h2>Next Steps <span>After Consultation</span></h2>
                    </div>
                    <div className="row clearfix">
                        <div className="col-lg-6 col-md-12 col-sm-12 accordion-column">
                            <ul className="accordion-box">
                                <li className="accordion block active-block">
                                    <div className="acc-btn active">
                                        <h6>Continued Care and Recovery Support</h6>
                                    </div>
                                    <div className="acc-content current">
                                        <div className="text">
                                            <p>Our highly trained specialists bring years of clinical experience, using advanced techniques and personalized approaches to ensure safe, effective, and long-lasting recovery for every patient.</p>
                                        </div>
                                    </div>
                                </li>
                                <li className="accordion block">
                                    <div className="acc-btn">
                                        <h6>Medication and Care Instructions</h6>
                                    </div>
                                    <div className="acc-content">
                                        <div className="text">
                                            <p>Our highly trained specialists bring years of clinical experience, using advanced techniques and personalized approaches to ensure safe, effective, and long-lasting recovery for every patient.</p>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12 accordion-column">
                            <ul className="accordion-box">
                                <li className="accordion block active-block">
                                    <div className="acc-btn active">
                                        <h6>Treatment Recommendations</h6>
                                    </div>
                                    <div className="acc-content current">
                                        <div className="text">
                                            <p>Our highly trained specialists bring years of clinical experience, using advanced techniques and personalized approaches to ensure safe, effective, and long-lasting recovery for every patient.</p>
                                        </div>
                                    </div>
                                </li>
                                <li className="accordion block">
                                    <div className="acc-btn">
                                        <h6>Follow-Up Appointments</h6>
                                    </div>
                                    <div className="acc-content">
                                        <div className="text">
                                            <p>Our highly trained specialists bring years of clinical experience, using advanced techniques and personalized approaches to ensure safe, effective, and long-lasting recovery for every patient.</p>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    )
}
