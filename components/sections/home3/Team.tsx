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

export default function Team() {
  return (
    <>
        <section className="team-section centred pb_120">
            <div className="auto-container">
                <div className="sec-title">
                    <span className="sub-title">Our team</span>
                    <h2>Meet Our Expert Therapy <br /><span>Professionals</span></h2>
                </div>
                <Swiper {...swiperOptions} className="three-item-carousel">
                    <SwiperSlide>
                        <div className="team-block-one">
                            <div className="title-box">
                                <h5><Link href="/index-3">Michael <span>Brown</span></Link></h5>
                                <span className="designation">Founder & Clinical Director</span>
                            </div>
                            <div className="image-box">
                                <figure className="image"><Link href="/index-3"><Image src="/assets/images/team/team-1.jpg" alt="Image" width={370} height={370} priority /></Link></figure>
                            </div>
                            <div className="text-box">
                                <p>Specializes in anxiety, depression, and emotional wellbeing.</p>
                                <ul className="social-links">
                                    <li><Link href="/index-3"><i className="icon-instagram"></i></Link></li>
                                    <li><span className="bar"></span></li>
                                    <li><Link href="/index-3"><i className="icon-twitter"></i></Link></li>
                                    <li><span className="bar"></span></li>
                                    <li><Link href="/index-3"><i className="icon-youtube"></i></Link></li>
                                </ul>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="team-block-one">
                            <div className="title-box">
                                <h5><Link href="/index-3">James <span>Wilson</span></Link></h5>
                                <span className="designation">Head of Rehabilitation</span>
                            </div>
                            <div className="image-box">
                                <figure className="image"><Link href="/index-3"><Image src="/assets/images/team/team-2.jpg" alt="Image" width={370} height={370} priority /></Link></figure>
                            </div>
                            <div className="text-box">
                                <p>Focused on stress management and personal growth.</p>
                                <ul className="social-links">
                                    <li><Link href="/index-3"><i className="icon-instagram"></i></Link></li>
                                    <li><span className="bar"></span></li>
                                    <li><Link href="/index-3"><i className="icon-twitter"></i></Link></li>
                                    <li><span className="bar"></span></li>
                                    <li><Link href="/index-3"><i className="icon-youtube"></i></Link></li>
                                </ul>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="team-block-one">
                            <div className="title-box">
                                <h5><Link href="/index-3">David <span>Miller</span></Link></h5>
                                <span className="designation">Care Coordinator Lead</span>
                            </div>
                            <div className="image-box">
                                <figure className="image"><Link href="/index-3"><Image src="/assets/images/team/team-3.jpg" alt="Image" width={370} height={370} priority /></Link></figure>
                            </div>
                            <div className="text-box">
                                <p>Manages patient care, scheduling, and coordination for treatment.</p>
                                <ul className="social-links">
                                    <li><Link href="/index-3"><i className="icon-instagram"></i></Link></li>
                                    <li><span className="bar"></span></li>
                                    <li><Link href="/index-3"><i className="icon-twitter"></i></Link></li>
                                    <li><span className="bar"></span></li>
                                    <li><Link href="/index-3"><i className="icon-youtube"></i></Link></li>
                                </ul>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="team-block-one">
                            <div className="title-box">
                                <h5><Link href="/index-3">Noah <span>Carter</span></Link></h5>
                                <span className="designation">Recovery Specialist</span>
                            </div>
                            <div className="image-box">
                                <figure className="image"><Link href="/index-3"><Image src="/assets/images/team/team-4.jpg" alt="Image" width={370} height={370} priority /></Link></figure>
                            </div>
                            <div className="text-box">
                                <p>Supports patients through rehabilitation to restore daily function.</p>
                                <ul className="social-links">
                                    <li><Link href="/index-3"><i className="icon-instagram"></i></Link></li>
                                    <li><span className="bar"></span></li>
                                    <li><Link href="/index-3"><i className="icon-twitter"></i></Link></li>
                                    <li><span className="bar"></span></li>
                                    <li><Link href="/index-3"><i className="icon-youtube"></i></Link></li>
                                </ul>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="team-block-one">
                            <div className="title-box">
                                <h5><Link href="/index-3">Liam <span>Harris</span></Link></h5>
                                <span className="designation">Rehabilitation Consultant</span>
                            </div>
                            <div className="image-box">
                                <figure className="image"><Link href="/index-3"><Image src="/assets/images/team/team-5.jpg" alt="Image" width={370} height={370} priority /></Link></figure>
                            </div>
                            <div className="text-box">
                                <p>Provides expert guidance to improve overall physical function.</p>
                                <ul className="social-links">
                                    <li><Link href="/index-3"><i className="icon-instagram"></i></Link></li>
                                    <li><span className="bar"></span></li>
                                    <li><Link href="/index-3"><i className="icon-twitter"></i></Link></li>
                                    <li><span className="bar"></span></li>
                                    <li><Link href="/index-3"><i className="icon-youtube"></i></Link></li>
                                </ul>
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
