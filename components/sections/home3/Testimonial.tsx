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

export default function Testimonial() {
  return (
    <>
        <section className="testimonial-style-three sec-pad">
            <div className="bg-image" style={{ backgroundImage: "url(/assets/images/background/testimonial-1.jpg)" }}></div>
            <div className="auto-container">
                <div className="title-box">
                    <div className="sec-title light">
                        <span className="sub-title">Testimonials</span>
                        <h2>Our Patient Experiences <br /><span>and Feedback</span></h2>
                    </div>
                    <div className="btn-box">
                        <Link href="/testimonials" className="theme-btn"><span className="text">Read All Feedback</span><span className="icon"><i className="icon-right"></i></span></Link>
                    </div>
                </div>
                <Swiper {...swiperOptions} className="three-item-carousel">
                    <SwiperSlide>
                        <div className="testimonial-block-one">
                            <div className="inner-box centred">
                                <h5 className="mb_18">Personalized Treatment</h5>
                                <ul className="rating-list">
                                    <li><i className="icon-star"></i></li>
                                    <li><i className="icon-star"></i></li>
                                    <li><i className="icon-star"></i></li>
                                    <li><i className="icon-star"></i></li>
                                    <li><i className="icon-star"></i></li>
                                </ul>
                                <p className="mb_35">I had a hamstring tear before my cricket trials, but they helped me recover quickly and get back on the field.</p>
                                <h5 className="mb_4">Lucas Benjamin</h5>
                                <p>Cricket Player . 33 Yrs . <span>California</span></p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="testimonial-block-one">
                            <div className="inner-box centred">
                                <h5 className="mb_18">Significant Improvement</h5>
                                <ul className="rating-list">
                                    <li><i className="icon-star"></i></li>
                                    <li><i className="icon-star"></i></li>
                                    <li><i className="icon-star"></i></li>
                                    <li><i className="icon-star"></i></li>
                                    <li><i className="icon-star"></i></li>
                                </ul>
                                <p className="mb_35">Our son has cerebral palsy, and we hadlost hope. This clinic gave him a better future. The team is patient and caring.</p>
                                <h5 className="mb_4">Luke Gallagher</h5>
                                <p>CParent . 48 Yrs . <span>Newyork</span></p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="testimonial-block-one">
                            <div className="inner-box centred">
                                <h5 className="mb_18">Supportive & Professional</h5>
                                <ul className="rating-list">
                                    <li><i className="icon-star"></i></li>
                                    <li><i className="icon-star"></i></li>
                                    <li><i className="icon-star"></i></li>
                                    <li><i className="icon-star"></i></li>
                                    <li><i className="icon-star"></i></li>
                                </ul>
                                <p className="mb_35">The therapist was kind and understanding. I&apos;ve seen real improve- ment in my mental wellbeing and overall life.</p>
                                <h5 className="mb_4">Ethan Walker</h5>
                                <p>Entrepreneur . 36 Yrs . <span>Chicago</span></p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="testimonial-block-one">
                            <div className="inner-box centred">
                                <h5 className="mb_18">Personalized Treatment</h5>
                                <ul className="rating-list">
                                    <li><i className="icon-star"></i></li>
                                    <li><i className="icon-star"></i></li>
                                    <li><i className="icon-star"></i></li>
                                    <li><i className="icon-star"></i></li>
                                    <li><i className="icon-star"></i></li>
                                </ul>
                                <p className="mb_35">I had a hamstring tear before my cricket trials, but they helped me recover quickly and get back on the field.</p>
                                <h5 className="mb_4">Lucas Benjamin</h5>
                                <p>Cricket Player . 33 Yrs . <span>California</span></p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="testimonial-block-one">
                            <div className="inner-box centred">
                                <h5 className="mb_18">Significant Improvement</h5>
                                <ul className="rating-list">
                                    <li><i className="icon-star"></i></li>
                                    <li><i className="icon-star"></i></li>
                                    <li><i className="icon-star"></i></li>
                                    <li><i className="icon-star"></i></li>
                                    <li><i className="icon-star"></i></li>
                                </ul>
                                <p className="mb_35">Our son has cerebral palsy, and we hadlost hope. This clinic gave him a better future. The team is patient and caring.</p>
                                <h5 className="mb_4">Luke Gallagher</h5>
                                <p>CParent . 48 Yrs . <span>Newyork</span></p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="testimonial-block-one">
                            <div className="inner-box centred">
                                <h5 className="mb_18">Supportive & Professional</h5>
                                <ul className="rating-list">
                                    <li><i className="icon-star"></i></li>
                                    <li><i className="icon-star"></i></li>
                                    <li><i className="icon-star"></i></li>
                                    <li><i className="icon-star"></i></li>
                                    <li><i className="icon-star"></i></li>
                                </ul>
                                <p className="mb_35">The therapist was kind and understanding. I&apos;ve seen real improve- ment in my mental wellbeing and overall life.</p>
                                <h5 className="mb_4">Ethan Walker</h5>
                                <p>Entrepreneur . 36 Yrs . <span>Chicago</span></p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <div className="three-item-pagination pagination-style-one pt_60 light"></div>
                </Swiper>
            </div>
        </section>
    </>
  )
}
