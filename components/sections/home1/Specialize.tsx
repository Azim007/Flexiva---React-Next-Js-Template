"use client";
import { useState } from 'react';

import Image from "next/image";
import Link from "next/link";

export default function Specialize() {

    // tab
    const [activeTab, setActiveTab] = useState("tab-1");

  return (
    <>
        <section className="specialize-section sec-pad">
            <div className="auto-container">
                <div className="sec-title centred">
                    <span className="sub-title">Conditions We Specialize</span>
                    <h2>Supporting Recovery from <br /><span>Every Condition</span></h2>
                </div>
                <div className="inner-container tabs-box p_relative">
                    <div className="row align-items-center">
                        <div className="col-lg-4 col-md-6 col-sm-12 left-column">
                            <ul className="service-list tab-btns tab-buttons clearfix mr_30">
                                <li className={`tab-btn ${activeTab === "tab-1" ? "active-btn" : ""}`} onClick={() => setActiveTab("tab-1")}>Muscle Strains</li>
                                <li className={`tab-btn ${activeTab === "tab-2" ? "active-btn" : ""}`} onClick={() => setActiveTab("tab-2")}>Sprains</li>
                                <li className={`tab-btn ${activeTab === "tab-3" ? "active-btn" : ""}`} onClick={() => setActiveTab("tab-3")}>Shoulder Pain</li>
                                <li className={`tab-btn ${activeTab === "tab-4" ? "active-btn" : ""}`} onClick={() => setActiveTab("tab-4")}>Hip Pain</li>
                                <li className={`tab-btn ${activeTab === "tab-5" ? "active-btn" : ""}`} onClick={() => setActiveTab("tab-5")}>Joint Stiffness</li>
                            </ul>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 image-column">
                            <div className="tabs-content">
                                {activeTab === "tab-1" && (
                                <div className="tab active-tab" id="tab-1">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/specialize-1.png" alt="Image" width={370} height={519} priority /></figure>
                                        <div className="text-box text-center">
                                            <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-6.png)" }}></div>
                                            <p>A muscle strain is an injury to a muscle or a tendon. Tendons are fibrous tissues that connect muscles to bones.</p>
                                        </div>
                                    </div>
                                </div>
                                )}
                                {activeTab === "tab-2" && (
                                <div className="tab active-tab" id="tab-2">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/specialize-1.png" alt="Image" width={370} height={519} priority /></figure>
                                        <div className="text-box text-center">
                                            <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-6.png)" }}></div>
                                            <p>Injuries caused by overstretching or tearing of muscles or ligaments,  leading to pain, swelling, and limited movement.</p>
                                        </div>
                                    </div>
                                </div>
                                )}
                                {activeTab === "tab-3" && (
                                <div className="tab active-tab" id="tab-3">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/specialize-1.png" alt="Image" width={370} height={519} priority /></figure>
                                        <div className="text-box text-center">
                                            <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-6.png)" }}></div>
                                            <p>Shoulder pain encompasses a diverse array of pathologies and can affect as many as one quarter of the population.</p>
                                        </div>
                                    </div>
                                </div>
                                )}
                                {activeTab === "tab-4" && (
                                <div className="tab active-tab" id="tab-4">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/specialize-1.png" alt="Image" width={370} height={519} priority /></figure>
                                        <div className="text-box text-center">
                                            <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-6.png)" }}></div>
                                            <p>Front-of-hip and groin pain often signals arthritis or labral tears, outer hip pain may indicate bursitis.</p>
                                        </div>
                                    </div>
                                </div>
                                )}
                                {activeTab === "tab-5" && (
                                <div className="tab active-tab" id="tab-5">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/specialize-1.png" alt="Image" width={370} height={519} priority /></figure>
                                        <div className="text-box text-center">
                                            <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-6.png)" }}></div>
                                            <p>Joint stiffness is the feeling that the motion of a joint is limited or difficult. A stiff-feeling joint is not caused.</p>
                                        </div>
                                    </div>
                                </div>
                                )}
                                {activeTab === "tab-6" && (
                                <div className="tab active-tab" id="tab-6">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/specialize-1.png" alt="Image" width={370} height={519} priority /></figure>
                                        <div className="text-box text-center">
                                            <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-6.png)" }}></div>
                                            <p>Golfer&nbsp;s elbow, also known as medial epicondylitis, is a condition that causes pain on the inner elbow.</p>
                                        </div>
                                    </div>
                                </div>
                                )}
                                {activeTab === "tab-7" && (
                                <div className="tab active-tab" id="tab-7">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/specialize-1.png" alt="Image" width={370} height={519} priority /></figure>
                                        <div className="text-box text-center">
                                            <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-6.png)" }}></div>
                                            <p>causes soreness or tenderness of the sole of the foot under the heel, which sometimes extends into the medial arch.</p>
                                        </div>
                                    </div>
                                </div>
                                )}
                                {activeTab === "tab-8" && (
                                <div className="tab active-tab" id="tab-8">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/specialize-1.png" alt="Image" width={370} height={519} priority /></figure>
                                        <div className="text-box text-center">
                                            <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-6.png)" }}></div>
                                            <p>A sprained ankle happens when you roll, twist or turn your ankle in an awkward way. This can stretch or tear the tough bands of tissue</p>
                                        </div>
                                    </div>
                                </div>
                                )}
                                {activeTab === "tab-9" && (
                                <div className="tab active-tab" id="tab-9">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/specialize-1.png" alt="Image" width={370} height={519} priority /></figure>
                                        <div className="text-box text-center">
                                            <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-6.png)" }}></div>
                                            <p>Poor posture causes imbalances in the body, which we then fight. Some muscles are getting stretched and weakened.</p>
                                        </div>
                                    </div>
                                </div>
                                )}
                                {activeTab === "tab-10" && (
                                <div className="tab active-tab" id="tab-10">
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/specialize-1.png" alt="Image" width={370} height={519} priority /></figure>
                                        <div className="text-box text-center">
                                            <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-6.png)" }}></div>
                                            <p>This study was conducted in order to investigate the effects of an aerobic exercise program on mobility, fall efficacy, balance, and stress.</p>
                                        </div>
                                    </div>
                                </div>
                                )}
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 right-column">
                            <ul className="service-list tab-btns tab-buttons align-3 clearfix ml_30">
                                <li className={`tab-btn ${activeTab === "tab-6" ? "active-btn" : ""}`} onClick={() => setActiveTab("tab-6")}>Golfer&apos;s Elbow</li>
                                <li className={`tab-btn ${activeTab === "tab-7" ? "active-btn" : ""}`} onClick={() => setActiveTab("tab-7")}>Heel Pain / Plantar Fasciitis</li>
                                <li className={`tab-btn ${activeTab === "tab-8" ? "active-btn" : ""}`} onClick={() => setActiveTab("tab-8")}>Ankle Sprains</li>
                                <li className={`tab-btn ${activeTab === "tab-9" ? "active-btn" : ""}`} onClick={() => setActiveTab("tab-9")}>Posture Issues</li>
                                <li className={`tab-btn ${activeTab === "tab-10" ? "active-btn" : ""}`} onClick={() => setActiveTab("tab-10")}>Mobility & Balance Problems</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="more-btn">
                    <Link href="/" className="theme-btn"><span className="text">See All Conditions</span><span className="icon"><i className="icon-right"></i></span></Link>
                    <Link href="/" className="theme-btn"><span className="text">Book a Seesion</span><span className="icon"><i className="icon-right"></i></span></Link>
                </div>
            </div>
        </section>
    </>
  )
}
