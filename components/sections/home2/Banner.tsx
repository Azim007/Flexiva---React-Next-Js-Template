"use client";

import CountUp from "react-countup";
import { Autoplay, Navigation, Pagination, EffectFade } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import Link from "next/link";

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation, EffectFade],

    slidesPerView: 1,
    spaceBetween: 0,

    loop: true,

    speed: 1800, // 👈 smooth transition duration

    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },

    effect: "fade",

    fadeEffect: {
        crossFade: true, // 👈 smoother fade blending
    },

    navigation: {
        nextEl: '.banner-next-btn',
        prevEl: '.banner-prev-btn',
    },

    breakpoints: {
        320: {
            slidesPerView: 1,
        },
        575: {
            slidesPerView: 1,
        },
        767: {
            slidesPerView: 1,
        },
        991: {
            slidesPerView: 1,
        },
        1199: {
            slidesPerView: 1,
        },
        1350: {
            slidesPerView: 1,
        },
    }
}

export default function Banner() {
  return (
    <>
        <section className="banner-style-two pl_40 pr_40">
            <Swiper {...swiperOptions} className="banner-carousel p_relative">
                <SwiperSlide>
                    <div className="slide-item">
                        <div className="bg-image" style={{ backgroundImage: "url(/assets/images/banner/banner-1.jpg)" }}></div>
                        <div className="content-box">
                            <h2>Effective Physiotherapy for Pain-Free Living.</h2>
                            <div className="inner-box">
                                <div className="text-box mb_35">
                                    <p>Simple treatments that reduce pain and help you move comfortably every day.</p>
                                </div>
                                <div className="counter-box mb_20">
                                    <div className="single-box">
                                        <span className="sub-title">Monthly Visits</span>
                                        <div className="count-outer">
                                            <span className="odometer"><CountUp end={300} duration={2.5} /></span><span className="symble">+</span>
                                        </div>
                                        <p>25 this week</p>
                                    </div>
                                    <div className="single-box">
                                        <span className="sub-title">Therapists</span>
                                        <div className="count-outer">
                                            <span className="odometer"><CountUp end={10} duration={2.5} /></span><span className="symble">+</span>
                                        </div>
                                        <p>6 on duty now</p>
                                    </div>
                                </div>
                                <div className="btn-box">
                                    <Link href="/index-2" className="theme-btn style-two"><span className="text">Book Now</span><span className="icon"><i className="icon-right"></i></span></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="slide-item">
                        <div className="bg-image" style={{ backgroundImage: "url(/assets/images/banner/banner-2.jpg)" }}></div>
                        <div className="content-box">
                            <h2>Dedicated Professionals Supporting Your Recovery.</h2>
                            <div className="inner-box">
                                <div className="text-box mb_35">
                                    <p>Experienced specialists providing personalized care for safe & effective recovery.</p>
                                </div>
                                <div className="counter-box mb_20">
                                    <div className="single-box">
                                        <span className="sub-title">Monthly Visits</span>
                                        <div className="count-outer">
                                            <span className="odometer"><CountUp end={300} duration={2.5} /></span><span className="symble">+</span>
                                        </div>
                                        <p>25 this week</p>
                                    </div>
                                    <div className="single-box">
                                        <span className="sub-title">Therapists</span>
                                        <div className="count-outer">
                                            <span className="odometer"><CountUp end={10} duration={2.5} /></span><span className="symble">+</span>
                                        </div>
                                        <p>6 on duty now</p>
                                    </div>
                                </div>
                                <div className="btn-box">
                                    <Link href="/index-2" className="theme-btn style-two"><span className="text">Book Now</span><span className="icon"><i className="icon-right"></i></span></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="slide-item">
                        <div className="bg-image" style={{ backgroundImage: "url(/assets/images/banner/banner-1.jpg)" }}></div>
                        <div className="content-box">
                            <h2>Personalized Treatments for Pain Relief.</h2>
                            <div className="inner-box">
                                <div className="text-box mb_35">
                                    <p>Customized therapy solutions focused on reducing pain & improving daily movement.</p>
                                </div>
                                <div className="counter-box mb_20">
                                    <div className="single-box">
                                        <span className="sub-title">Monthly Visits</span>
                                        <div className="count-outer">
                                            <span className="odometer"><CountUp end={300} duration={2.5} /></span><span className="symble">+</span>
                                        </div>
                                        <p>25 this week</p>
                                    </div>
                                    <div className="single-box">
                                        <span className="sub-title">Therapists</span>
                                        <div className="count-outer">
                                            <span className="odometer"><CountUp end={10} duration={2.5} /></span><span className="symble">+</span>
                                        </div>
                                        <p>6 on duty now</p>
                                    </div>
                                </div>
                                <div className="btn-box">
                                    <Link href="/index-2" className="theme-btn style-two"><span className="text">Book Now</span><span className="icon"><i className="icon-right"></i></span></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="slide-item">
                        <div className="bg-image" style={{ backgroundImage: "url(/assets/images/banner/banner-2.jpg)" }}></div>
                        <div className="content-box">
                            <h2>Dedicated Professionals Supporting Your Recovery.</h2>
                            <div className="inner-box">
                                <div className="text-box mb_35">
                                    <p>Experienced specialists providing personalized care for safe & effective recovery.</p>
                                </div>
                                <div className="counter-box mb_20">
                                    <div className="single-box">
                                        <span className="sub-title">Monthly Visits</span>
                                        <div className="count-outer">
                                            <span className="odometer"><CountUp end={300} duration={2.5} /></span><span className="symble">+</span>
                                        </div>
                                        <p>25 this week</p>
                                    </div>
                                    <div className="single-box">
                                        <span className="sub-title">Therapists</span>
                                        <div className="count-outer">
                                            <span className="odometer"><CountUp end={10} duration={2.5} /></span><span className="symble">+</span>
                                        </div>
                                        <p>6 on duty now</p>
                                    </div>
                                </div>
                                <div className="btn-box">
                                    <Link href="/index-2" className="theme-btn style-two"><span className="text">Book Now</span><span className="icon"><i className="icon-right"></i></span></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <div className="swiper-nav">
                    <div className="banner-prev-btn"><i className="icon-right"></i></div>
                    <div className="banner-next-btn"><i className="icon-right"></i></div>
                </div>
            </Swiper>
        </section>
    </>
  )
}
