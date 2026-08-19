"use client";
import { useEffect } from "react";

import Link from "next/link";
import Image from "next/image";

export default function About() {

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
    <>
        <section className="about-style-three sec-pad-3">
            <div className="auto-container">
                <div className="row clearfix">
                    <div className="col-lg-6 col-md-12 col-sm-12 left-column">
                        <div className="left-content">
                            <div className="sec-title light">
                                <span className="sub-title">About Us</span>
                                <h2>Creating a Safe Space for <span>Mental Healing</span></h2>
                            </div>
                            <ul className="accordion-box">
                                <li className="accordion block active-block">
                                    <div className="acc-btn active">
                                        <div className="icon-box"><i className="icon-right"></i></div>
                                        <h6>Our Experience</h6>
                                    </div>
                                    <div className="acc-content current">
                                        <div className="text">
                                            <p>Our highly trained specialists bring years of clinical experience, using advanced techniques and personalized approaches to ensure safe, effective, and long-lasting recovery for every patient.</p>
                                        </div>
                                    </div>
                                </li>
                                <li className="accordion block">
                                    <div className="acc-btn">
                                        <div className="icon-box"><i className="icon-right"></i></div>
                                        <h6>Our Expertise</h6>
                                    </div>
                                    <div className="acc-content">
                                        <div className="text">
                                            <p>Our highly trained specialists bring years of clinical experience, using advanced techniques and personalized approaches to ensure safe, effective, and long-lasting recovery for every patient.</p>
                                        </div>
                                    </div>
                                </li>
                                <li className="accordion block">
                                    <div className="acc-btn">
                                        <div className="icon-box"><i className="icon-right"></i></div>
                                        <h6>Our Mission</h6>
                                    </div>
                                    <div className="acc-content">
                                        <div className="text">
                                            <p>Our highly trained specialists bring years of clinical experience, using advanced techniques and personalized approaches to ensure safe, effective, and long-lasting recovery for every patient.</p>
                                        </div>
                                    </div>
                                </li>
                                <li className="accordion block">
                                    <div className="acc-btn">
                                        <div className="icon-box"><i className="icon-right"></i></div>
                                        <h6>What Drives Us</h6>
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
                    <div className="col-lg-6 col-md-12 col-sm-12 right-column">
                        <div className="right-content">
                            <figure className="image-box"><Image src="/assets/images/resource/about-4.jpg" alt="Image" width={570} height={393} priority /></figure>
                            <div className="text-box">
                                <p>Our team of experienced therapists is dedicated to offering personalized carefor every individual. We focus on understanding your unique needs and creating therapy plans that support your healing and growth.</p>
                            </div>
                            <div className="inner-box">
                                <div className="row clearfix">
                                    <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                        <div className="single-item">
                                            <div className="icon-box"><Image src="/assets/images/icons/icon-17.png" alt="Icon" width={32} height={30} priority /></div>
                                            <h5>Supportive</h5>
                                            <p>Providing care, guidance, and understanding at every step.</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                        <div className="single-item">
                                            <div className="icon-box"><Image src="/assets/images/icons/icon-17.png" alt="Icon" width={32} height={30} priority /></div>
                                            <h5>Confidential</h5>
                                            <p>Personal information and sessions are kept completely private.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="btn-box">
                                <Link href="/about" className="theme-btn"><span className="text">More About Us</span><span className="icon"><i className="icon-right"></i></span></Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
