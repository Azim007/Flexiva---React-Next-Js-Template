"use client";

import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import Link from "next/link";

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
        el: '.three-item-pagination',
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
            slidesPerView: 2,
            spaceBetween: 30,
        },
        991: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        1400: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
        1920: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
    }
}

export default function Service() {
  return (
    <>
        <section className="service-style-two alternat-2 sec-pad">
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
                <Swiper {...swiperOptions} className="three-item-carousel">
                    <SwiperSlide>
                        <div className="service-block-two">
                            <div className="content-box">
                                <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                                <h5><Link href="/service-details">Cardiac & Pulmonary</Link></h5>
                                <span>Heart & Lung Recovery</span>
                                <div className="icon-box"><i className="icon-heart"></i></div>
                                <p>Care focused on improving heart and lung function for better endurance and breathing capacity.</p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="service-block-two">
                            <div className="content-box">
                                <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                                <h5><Link href="/service-details">Muscle and Bone Care</Link></h5>
                                <span>Bones, Joints & Muscles</span>
                                <div className="icon-box"><i className="icon-muscles"></i></div>
                                <p>Treatment focused on improving strength, reducing pain, and supporting healthy body movement.</p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="service-block-two">
                            <div className="content-box">
                                <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                                <h5><Link href="/service-details">Sports & Fitness</Link></h5>
                                <span>IInjury & Performance</span>
                                <div className="icon-box"><i className="icon-accident"></i></div>
                                <p>Care focused on improving performance, preventing injuries, and supporting active lifestyles.</p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="service-block-two">
                            <div className="content-box">
                                <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                                <h5><Link href="/service-details">Cardiac & Pulmonary</Link></h5>
                                <span>Heart & Lung Recovery</span>
                                <div className="icon-box"><i className="icon-heart"></i></div>
                                <p>Care focused on improving heart and lung function for better endurance and breathing capacity.</p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="service-block-two">
                            <div className="content-box">
                                <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                                <h5><Link href="/service-details">Muscle and Bone Care</Link></h5>
                                <span>Bones, Joints & Muscles</span>
                                <div className="icon-box"><i className="icon-muscles"></i></div>
                                <p>Treatment focused on improving strength, reducing pain, and supporting healthy body movement.</p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="service-block-two">
                            <div className="content-box">
                                <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                                <h5><Link href="/service-details">Sports & Fitness</Link></h5>
                                <span>IInjury & Performance</span>
                                <div className="icon-box"><i className="icon-accident"></i></div>
                                <p>Care focused on improving performance, preventing injuries, and supporting active lifestyles.</p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <div className="three-item-pagination pagination-style-one"></div>
                </Swiper>
            </div>
        </section>
    </>
  )
}
