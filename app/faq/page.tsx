'use client';
import { useEffect } from "react";
import Layout from "@/components/layout/Layout";
export default function Faq_Page() {

    // Optional: activate accordion behavior without jQuery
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
        <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Questions & Answers" breadcrumbTitleTwo="About" breadcrumbTitleThree="Faq's">
            <section className="faq-page-section sec-pad-3">
                <div className="auto-container">
                    <div className="inner-box pb_60">
                        <div className="row clearfix">
                            <div className="col-lg-4 col-md-12 col-sm-12 title-column">
                                <h5 className="mb_20">General Information</h5>
                            </div>
                            <div className="col-lg-8 col-md-12 col-sm-12 content-column">
                                <div className="content-box">
                                    <ul className="accordion-box">
                                        <li className="accordion block active-block">
                                            <div className="acc-btn active">
                                                <div className="icon-box"><i className="icon-right"></i></div>
                                                <h6>1. What services do you offer?</h6>
                                            </div>
                                            <div className="acc-content current">
                                                <div className="text">
                                                    <p>We provide therapy, counseling, wellness programs, and recovery support tailored to individual needs with care and compassion.</p>
                                                </div>
                                            </div>
                                        </li>
                                        <li className="accordion block">
                                            <div className="acc-btn">
                                                <div className="icon-box"><i className="icon-right"></i></div>
                                                <h6>2. How long does the recovery process take?</h6>
                                            </div>
                                            <div className="acc-content">
                                                <div className="text">
                                                    <p>We provide therapy, counseling, wellness programs, and recovery support tailored to individual needs with care and compassion.</p>
                                                </div>
                                            </div>
                                        </li>
                                        <li className="accordion block">
                                            <div className="acc-btn">
                                                <div className="icon-box"><i className="icon-right"></i></div>
                                                <h6>3. Do you offer personalized treatment plans?</h6>
                                            </div>
                                            <div className="acc-content">
                                                <div className="text">
                                                    <p>We provide therapy, counseling, wellness programs, and recovery support tailored to individual needs with care and compassion.</p>
                                                </div>
                                            </div>
                                        </li>
                                        <li className="accordion block">
                                            <div className="acc-btn">
                                                <div className="icon-box"><i className="icon-right"></i></div>
                                                <h6>4. Is your center confidential and safe?</h6>
                                            </div>
                                            <div className="acc-content">
                                                <div className="text">
                                                    <p>We provide therapy, counseling, wellness programs, and recovery support tailored to individual needs with care and compassion.</p>
                                                </div>
                                            </div>
                                        </li>
                                        <li className="accordion block">
                                            <div className="acc-btn">
                                                <div className="icon-box"><i className="icon-right"></i></div>
                                                <h6>5. How can I book an appointment?</h6>
                                            </div>
                                            <div className="acc-content">
                                                <div className="text">
                                                    <p>We provide therapy, counseling, wellness programs, and recovery support tailored to individual needs with care and compassion.</p>
                                                </div>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="inner-box pb_60">
                        <div className="row clearfix">
                            <div className="col-lg-4 col-md-12 col-sm-12 title-column">
                                <h5 className="mb_20">Programs & Services</h5>
                            </div>
                            <div className="col-lg-8 col-md-12 col-sm-12 content-column">
                                <div className="content-box">
                                    <ul className="accordion-box">
                                        <li className="accordion block">
                                            <div className="acc-btn">
                                                <div className="icon-box"><i className="icon-right"></i></div>
                                                <h6>1. Do you provide aftercare support?</h6>
                                            </div>
                                            <div className="acc-content">
                                                <div className="text">
                                                    <p>We provide therapy, counseling, wellness programs, and recovery support tailored to individual needs with care and compassion.</p>
                                                </div>
                                            </div>
                                        </li>
                                        <li className="accordion block">
                                            <div className="acc-btn">
                                                <div className="icon-box"><i className="icon-right"></i></div>
                                                <h6>2. Who can benefit from your programs?</h6>
                                            </div>
                                            <div className="acc-content">
                                                <div className="text">
                                                    <p>We provide therapy, counseling, wellness programs, and recovery support tailored to individual needs with care and compassion.</p>
                                                </div>
                                            </div>
                                        </li>
                                        <li className="accordion block">
                                            <div className="acc-btn">
                                                <div className="icon-box"><i className="icon-right"></i></div>
                                                <h6>3. Do I need a referral to join?</h6>
                                            </div>
                                            <div className="acc-content">
                                                <div className="text">
                                                    <p>We provide therapy, counseling, wellness programs, and recovery support tailored to individual needs with care and compassion.</p>
                                                </div>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="inner-box">
                        <div className="row clearfix">
                            <div className="col-lg-4 col-md-12 col-sm-12 title-column">
                                <h5 className="mb_20">Pricing & Payments</h5>
                            </div>
                            <div className="col-lg-8 col-md-12 col-sm-12 content-column">
                                <div className="content-box">
                                    <ul className="accordion-box">
                                        <li className="accordion block">
                                            <div className="acc-btn">
                                                <div className="icon-box"><i className="icon-right"></i></div>
                                                <h6>1. How much does the program cost?</h6>
                                            </div>
                                            <div className="acc-content">
                                                <div className="text">
                                                    <p>We provide therapy, counseling, wellness programs, and recovery support tailored to individual needs with care and compassion.</p>
                                                </div>
                                            </div>
                                        </li>
                                        <li className="accordion block">
                                            <div className="acc-btn">
                                                <div className="icon-box"><i className="icon-right"></i></div>
                                                <h6>2. Do you offer flexible payment options?</h6>
                                            </div>
                                            <div className="acc-content">
                                                <div className="text">
                                                    <p>We provide therapy, counseling, wellness programs, and recovery support tailored to individual needs with care and compassion.</p>
                                                </div>
                                            </div>
                                        </li>
                                        <li className="accordion block">
                                            <div className="acc-btn">
                                                <div className="icon-box"><i className="icon-right"></i></div>
                                                <h6>3. Are there any hidden charges?</h6>
                                            </div>
                                            <div className="acc-content">
                                                <div className="text">
                                                    <p>We provide therapy, counseling, wellness programs, and recovery support tailored to individual needs with care and compassion.</p>
                                                </div>
                                            </div>
                                        </li>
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
