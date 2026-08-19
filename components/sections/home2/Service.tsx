"use client";

import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import Link from "next/link";
import Image from "next/image";

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 1,
    spaceBetween: 30,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    loop: true,

    // Pagination
    pagination: {
        el: '.single-item-pagination',
        clickable: true,
    },

    breakpoints: {
        320: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        575: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        767: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        991: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        1400: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        1920: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
    }
}

export default function Service() {
  return (
    <>
        <section className="service-style-two sec-pad">
            <div className="auto-container">
                <div className="title-box">
                    <div className="sec-title">
                        <span className="sub-title">Services</span>
                        <h2>Specialized Treatments for <br /><span>Pain Recovery</span></h2>
                    </div>
                    <div className="btn-box">
                        <Link href="/services-2" className="theme-btn"><span className="text">See All Services</span><span className="icon"><i className="icon-right"></i></span></Link>
                    </div>
                </div>
                <Swiper {...swiperOptions} className="single-item-carousel">
                    <SwiperSlide>
                        <div className="service-block-two">
                            <div className="content-box">
                                <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                                <h5><Link href="service-details.html">Cardiac & Pulmonary</Link></h5>
                                <span>Heart & Lung Recovery</span>
                                <div className="icon-box"><i className="icon-heart"></i></div>
                                <p>Care focused on improving heart and lung function for better endurance and breathing capacity.</p>
                            </div>
                            <div className="inner-box">
                                <div className="feature-box" style={{ backgroundImage: "url(/assets/images/service/service-1.jpg)" }}>
                                    <ul className="feature-list mb_50 clearfix">
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Post-heart attack rehab</span></li>
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Breathing exercises (COPD)</span></li>
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Post-COVID lung rehab</span></li>
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Asthma management</span></li>
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Cardiac fitness training</span></li>
                                    </ul>
                                    <div className="btn-box">
                                        <Link href="/index-2" className="theme-btn style-two"><span className="text">Book Now</span><span className="icon"><i className="icon-right"></i></span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="service-block-two">
                            <div className="content-box">
                                <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                                <h5><Link href="service-details.html">Muscle and Bone Care</Link></h5>
                                <span>Bones, Joints & Muscles</span>
                                <div className="icon-box"><i className="icon-muscles"></i></div>
                                <p>Treatment focused on improving strength, reducing pain, and supporting healthy body movement.</p>
                            </div>
                            <div className="inner-box">
                                <div className="feature-box" style={{ backgroundImage: "url(/assets/images/service/service-2.jpg)" }}>
                                    <ul className="feature-list mb_50 clearfix">
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Back & Neck Pain</span></li>
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Knee & Hip Pain</span></li>
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Shoulder & Elbow Disorders</span></li>
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Spondylosis & Disc Problems</span></li>
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Postural Correction</span></li>
                                    </ul>
                                    <div className="btn-box">
                                        <Link href="/index-2" className="theme-btn style-two"><span className="text">Book Now</span><span className="icon"><i className="icon-right"></i></span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="service-block-two">
                            <div className="content-box">
                                <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                                <h5><Link href="service-details.html">Sports & Fitness</Link></h5>
                                <span>IInjury & Performance</span>
                                <div className="icon-box"><i className="icon-accident"></i></div>
                                <p>Care focused on improving performance, preventing injuries, and supporting active lifestyles.</p>
                            </div>
                            <div className="inner-box">
                                <div className="feature-box" style={{ backgroundImage: "url(/assets/images/service/service-3.jpg)" }}>
                                    <ul className="feature-list mb_50 clearfix">
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Ligament & tendon injuries</span></li>
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Muscle strains & sprains</span></li>
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>ACL / PCL rehabilitation</span></li>
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Rotator cuff injuries</span></li>
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Shin splints & runner&apos;s knee</span></li>
                                    </ul>
                                    <div className="btn-box">
                                        <Link href="/index-2" className="theme-btn style-two"><span className="text">Book Now</span><span className="icon"><i className="icon-right"></i></span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="service-block-two">
                            <div className="content-box">
                                <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                                <h5><Link href="service-details.html">Cardiac & Pulmonary</Link></h5>
                                <span>Heart & Lung Recovery</span>
                                <div className="icon-box"><i className="icon-heart"></i></div>
                                <p>Care focused on improving heart and lung function for better endurance and breathing capacity.</p>
                            </div>
                            <div className="inner-box">
                                <div className="feature-box" style={{ backgroundImage: "url(/assets/images/service/service-1.jpg)" }}>
                                    <ul className="feature-list mb_50 clearfix">
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Post-heart attack rehab</span></li>
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Breathing exercises (COPD)</span></li>
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Post-COVID lung rehab</span></li>
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Asthma management</span></li>
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Cardiac fitness training</span></li>
                                    </ul>
                                    <div className="btn-box">
                                        <Link href="/index-2" className="theme-btn style-two"><span className="text">Book Now</span><span className="icon"><i className="icon-right"></i></span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="service-block-two">
                            <div className="content-box">
                                <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                                <h5><Link href="service-details.html">Muscle and Bone Care</Link></h5>
                                <span>Bones, Joints & Muscles</span>
                                <div className="icon-box"><i className="icon-muscles"></i></div>
                                <p>Treatment focused on improving strength, reducing pain, and supporting healthy body movement.</p>
                            </div>
                            <div className="inner-box">
                                <div className="feature-box" style={{ backgroundImage: "url(/assets/images/service/service-2.jpg)" }}>
                                    <ul className="feature-list mb_50 clearfix">
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Back & Neck Pain</span></li>
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Knee & Hip Pain</span></li>
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Shoulder & Elbow Disorders</span></li>
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Spondylosis & Disc Problems</span></li>
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Postural Correction</span></li>
                                    </ul>
                                    <div className="btn-box">
                                        <Link href="/index-2" className="theme-btn style-two"><span className="text">Book Now</span><span className="icon"><i className="icon-right"></i></span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="service-block-two">
                            <div className="content-box">
                                <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                                <h5><Link href="service-details.html">Sports & Fitness</Link></h5>
                                <span>IInjury & Performance</span>
                                <div className="icon-box"><i className="icon-accident"></i></div>
                                <p>Care focused on improving performance, preventing injuries, and supporting active lifestyles.</p>
                            </div>
                            <div className="inner-box">
                                <div className="feature-box" style={{ backgroundImage: "url(/assets/images/service/service-3.jpg)" }}>
                                    <ul className="feature-list mb_50 clearfix">
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Ligament & tendon injuries</span></li>
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Muscle strains & sprains</span></li>
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>ACL / PCL rehabilitation</span></li>
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Rotator cuff injuries</span></li>
                                        <li><Image src="/assets/images/icons/icon-16.png" alt="Icon" width={12} height={11} priority /><span>Shin splints & runner&apos;s knee</span></li>
                                    </ul>
                                    <div className="btn-box">
                                        <Link href="/index-2" className="theme-btn style-two"><span className="text">Book Now</span><span className="icon"><i className="icon-right"></i></span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <div className="single-item-pagination pagination-style-one"></div>
                </Swiper>
            </div>
        </section>
    </>
  )
}
