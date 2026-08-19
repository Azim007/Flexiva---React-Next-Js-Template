'use client';
import { useEffect } from "react";

import Image from "next/image";
import Link from "next/link";

export default function Faq() {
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
        <section className="faq-section pb_120">
            <div className="auto-container">
                <div className="row clearfix">
                    <div className="col-lg-6 col-md-12 col-sm-12 chooseus-column">
                        <div className="chooseus-block mr_30">
                            <div className="sec-title">
                                <span className="sub-title">Why Choose Us</span>
                                <h2>The Preferred Choice for <span>Quality Treatment</span></h2>
                            </div>
                            <div className="text-box mb_40">
                                <p>Our approach combines experienced specialists, modern techniques, and personalized treatment plans to ensure effective results. We focus on understanding your condition and providing the right care at every step of your recovery journey.</p>
                            </div>
                            <div className="google-rating mb_100">
                                <div className="icon-box"><Image src="/assets/images/icons/icon-18.png" alt="Image" width={32} height={32} priority /></div>
                                <div className="inner">
                                    <ul className="rating-list">
                                        <li><span>4.9</span></li>
                                        <li><i className="icon-star"></i></li>
                                        <li><i className="icon-star"></i></li>
                                        <li><i className="icon-star"></i></li>
                                        <li><i className="icon-star"></i></li>
                                        <li><i className="icon-star"></i></li>
                                    </ul>
                                    <p>Reviewed by 5K+ Customers</p>
                                </div>
                            </div>
                            <div className="btn-box">
                                <Link href="/about" className="theme-btn"><span className="text">Get Relief Today</span><span className="icon"><i className="icon-right"></i></span></Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-12 col-sm-12 accordion-block">
                        <ul className="accordion-box">
                            <li className="accordion block active-block">
                                <div className="acc-btn active">
                                    <span>01</span>
                                    <h6>Trained Specialists</h6>
                                </div>
                                <div className="acc-content current">
                                    <div className="text">
                                        <p>Our highly trained specialists bring years of clinical experience, using advanced techniques and personalized approaches to ensure safe, effective, and long-lasting recovery for every patient.</p>
                                    </div>
                                </div>
                            </li>
                            <li className="accordion block">
                                <div className="acc-btn">
                                    <span>02</span>
                                    <h6>Personalized Care</h6>
                                </div>
                                <div className="acc-content">
                                    <div className="text">
                                        <p>Our highly trained specialists bring years of clinical experience, using advanced techniques and personalized approaches to ensure safe, effective, and long-lasting recovery for every patient.</p>
                                    </div>
                                </div>
                            </li>
                            <li className="accordion block">
                                <div className="acc-btn">
                                    <span>03</span>
                                    <h6>Modern Therapy</h6>
                                </div>
                                <div className="acc-content">
                                    <div className="text">
                                        <p>Our highly trained specialists bring years of clinical experience, using advanced techniques and personalized approaches to ensure safe, effective, and long-lasting recovery for every patient.</p>
                                    </div>
                                </div>
                            </li>
                            <li className="accordion block">
                                <div className="acc-btn">
                                    <span>04</span>
                                    <h6>Patient-First Care</h6>
                                </div>
                                <div className="acc-content">
                                    <div className="text">
                                        <p>Our highly trained specialists bring years of clinical experience, using advanced techniques and personalized approaches to ensure safe, effective, and long-lasting recovery for every patient.</p>
                                    </div>
                                </div>
                            </li>
                            <li className="accordion block">
                                <div className="acc-btn">
                                    <span>05</span>
                                    <h6>Patient-First Care</h6>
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
  );
}
