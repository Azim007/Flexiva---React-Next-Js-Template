"use client";
import { useState } from "react";
import Link from "next/link";
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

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

    const [activeIndex, setActiveIndex] = useState(1);

  return (
    <>
        <section className="service-style-three sec-pad">
            <div className="auto-container">
                <div className="sec-title light centred">
                    <span className="sub-title">Services</span>
                    <h2>Specialized Treatments for <br /><span>Pain Recovery</span></h2>
                </div>
                <Swiper {...swiperOptions} className="single-item-carousel">
                    <SwiperSlide>
                        <div className="inner-container moving-section">
                            <div className={`service-block-three moving-item ${activeIndex === 1 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(1)}>
                                <div className="static-content">
                                    <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-24.png)" }}></div>
                                    <div className="icon-box"><i className="icon-stress"></i></div>
                                    <h5>Stress <br />Management</h5>
                                </div>
                                <div className="overlay-content">
                                    <div className="bg-image" style={{ backgroundImage: "url(/assets/images/service/service-4.jpg)" }}></div>
                                    <div className="icon-box"><i className="icon-stress"></i></div>
                                    <h5><Link href="/service-details">Stress Management</Link></h5>
                                    <p>Techniques and guidance to reduce stress and improve emotional balance.</p>
                                    <div className="btn-box">
                                        <Link href="/service-details" className="theme-btn"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                                    </div>
                                </div>
                            </div>
                            <div className={`service-block-three moving-item ${activeIndex === 2 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(2)}>
                                <div className="static-content">
                                    <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-24.png)" }}></div>
                                    <div className="icon-box"><i className="icon-stress-management"></i></div>
                                    <h5>Clinical Depression <br />Therapy</h5>
                                </div>
                                <div className="overlay-content">
                                    <div className="bg-image" style={{ backgroundImage: "url(/assets/images/service/service-5.jpg)" }}></div>
                                    <div className="icon-box"><i className="icon-stress-management"></i></div>
                                    <h5><Link href="/service-details">Clinical Depression Therapy</Link></h5>
                                    <p>Techniques and guidance to reduce stress and improve emotional balance.</p>
                                    <div className="btn-box">
                                        <Link href="/service-details" className="theme-btn"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                                    </div>
                                </div>
                            </div>
                            <div className={`service-block-three moving-item ${activeIndex === 3 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(3)}>
                                <div className="static-content">
                                    <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-24.png)" }}></div>
                                    <div className="icon-box"><i className="icon-hypnosis"></i></div>
                                    <h5>Mental Wellness <br />Programs</h5>
                                </div>
                                <div className="overlay-content">
                                    <div className="bg-image" style={{ backgroundImage: "url(/assets/images/service/service-6.jpg)" }}></div>
                                    <div className="icon-box"><i className="icon-hypnosis"></i></div>
                                    <h5><Link href="/service-details">Mental Wellness Programs</Link></h5>
                                    <p>Techniques and guidance to reduce stress and improve emotional balance.</p>
                                    <div className="btn-box">
                                        <Link href="/service-details" className="theme-btn"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="inner-container moving-section">
                            <div className={`service-block-three moving-item ${activeIndex === 4 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(4)}>
                                <div className="static-content">
                                    <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-24.png)" }}></div>
                                    <div className="icon-box"><i className="icon-stress"></i></div>
                                    <h5>Stress <br />Management</h5>
                                </div>
                                <div className="overlay-content">
                                    <div className="bg-image" style={{ backgroundImage: "url(/assets/images/service/service-4.jpg)" }}></div>
                                    <div className="icon-box"><i className="icon-stress"></i></div>
                                    <h5><Link href="/service-details">Stress Management</Link></h5>
                                    <p>Techniques and guidance to reduce stress and improve emotional balance.</p>
                                    <div className="btn-box">
                                        <Link href="/service-details" className="theme-btn"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                                    </div>
                                </div>
                            </div>
                            <div className={`service-block-three moving-item ${activeIndex === 5 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(5)}>
                                <div className="static-content">
                                    <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-24.png)" }}></div>
                                    <div className="icon-box"><i className="icon-stress-management"></i></div>
                                    <h5>Clinical Depression <br />Therapy</h5>
                                </div>
                                <div className="overlay-content">
                                    <div className="bg-image" style={{ backgroundImage: "url(/assets/images/service/service-5.jpg)" }}></div>
                                    <div className="icon-box"><i className="icon-stress-management"></i></div>
                                    <h5><Link href="/service-details">Clinical Depression Therapy</Link></h5>
                                    <p>Techniques and guidance to reduce stress and improve emotional balance.</p>
                                    <div className="btn-box">
                                        <Link href="/service-details" className="theme-btn"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                                    </div>
                                </div>
                            </div>
                            <div className={`service-block-three moving-item ${activeIndex === 6 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(6)}>
                                <div className="static-content">
                                    <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-24.png)" }}></div>
                                    <div className="icon-box"><i className="icon-hypnosis"></i></div>
                                    <h5>Mental Wellness <br />Programs</h5>
                                </div>
                                <div className="overlay-content">
                                    <div className="bg-image" style={{ backgroundImage: "url(/assets/images/service/service-6.jpg)" }}></div>
                                    <div className="icon-box"><i className="icon-hypnosis"></i></div>
                                    <h5><Link href="/service-details">Mental Wellness Programs</Link></h5>
                                    <p>Techniques and guidance to reduce stress and improve emotional balance.</p>
                                    <div className="btn-box">
                                        <Link href="/service-details" className="theme-btn"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="inner-container moving-section">
                            <div className={`service-block-three moving-item ${activeIndex === 7 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(7)}>
                                <div className="static-content">
                                    <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-24.png)" }}></div>
                                    <div className="icon-box"><i className="icon-stress"></i></div>
                                    <h5>Stress <br />Management</h5>
                                </div>
                                <div className="overlay-content">
                                    <div className="bg-image" style={{ backgroundImage: "url(/assets/images/service/service-4.jpg)" }}></div>
                                    <div className="icon-box"><i className="icon-stress"></i></div>
                                    <h5><Link href="/service-details">Stress Management</Link></h5>
                                    <p>Techniques and guidance to reduce stress and improve emotional balance.</p>
                                    <div className="btn-box">
                                        <Link href="/service-details" className="theme-btn"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                                    </div>
                                </div>
                            </div>
                            <div className={`service-block-three moving-item active ${activeIndex === 8 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(8)}>
                                <div className="static-content">
                                    <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-24.png)" }}></div>
                                    <div className="icon-box"><i className="icon-stress-management"></i></div>
                                    <h5>Clinical Depression <br />Therapy</h5>
                                </div>
                                <div className="overlay-content">
                                    <div className="bg-image" style={{ backgroundImage: "url(/assets/images/service/service-5.jpg)" }}></div>
                                    <div className="icon-box"><i className="icon-stress-management"></i></div>
                                    <h5><Link href="/service-details">Clinical Depression Therapy</Link></h5>
                                    <p>Techniques and guidance to reduce stress and improve emotional balance.</p>
                                    <div className="btn-box">
                                        <Link href="/service-details" className="theme-btn"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                                    </div>
                                </div>
                            </div>
                            <div className={`service-block-three moving-item ${activeIndex === 9 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(9)}>
                                <div className="static-content">
                                    <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-24.png)" }}></div>
                                    <div className="icon-box"><i className="icon-hypnosis"></i></div>
                                    <h5>Mental Wellness <br />Programs</h5>
                                </div>
                                <div className="overlay-content">
                                    <div className="bg-image" style={{ backgroundImage: "url(/assets/images/service/service-6.jpg)" }}></div>
                                    <div className="icon-box"><i className="icon-hypnosis"></i></div>
                                    <h5><Link href="/service-details">Mental Wellness Programs</Link></h5>
                                    <p>Techniques and guidance to reduce stress and improve emotional balance.</p>
                                    <div className="btn-box">
                                        <Link href="/service-details" className="theme-btn"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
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
