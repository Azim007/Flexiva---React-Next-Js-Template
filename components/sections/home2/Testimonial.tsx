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
        el: '.two-column-pagination',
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
            slidesPerView: 2,
            spaceBetween: 30,
        },
        1400: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        1920: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
    }
}

export default function Testimonial() {
  return (
    <>
        <section className="testimonial-style-two sec-pad">
            <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/shape-20.png)" }}></div>
            <div className="auto-container">
                <div className="title-box">
                    <div className="sec-title">
                        <span className="sub-title">Testimonials</span>
                        <h2>Our Patient Experiences <br /><span>and Feedback</span></h2>
                    </div>
                    <div className="btn-box">
                        <Link href="/testimonials" className="theme-btn"><span className="text">Read All Feedback</span><span className="icon"><i className="icon-right"></i></span></Link>
                    </div>
                </div>
                <Swiper {...swiperOptions} className="theme_carousel testimonial-carousel">
                    <SwiperSlide>
                        <div className="testimonial-block-one">
                            <figure className="image-box"><Image src="/assets/images/resource/testimonial-2.jpg" alt="Image" width={100} height={100} priority /></figure>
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
                                <p>Cricket Player . 33 Yrs . California</p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="testimonial-block-one">
                            <figure className="image-box hidden-image"><Image src="/assets/images/resource/testimonial-3.jpg" alt="Image" width={100} height={100} priority /></figure>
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
                                <p>Parent . 48 Yrs . Newyork</p>
                            </div>
                            <figure className="image-box"><Image src="/assets/images/resource/testimonial-3.jpg" alt="Image" width={100} height={100} priority /></figure>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="testimonial-block-one">
                            <figure className="image-box"><Image src="/assets/images/resource/testimonial-2.jpg" alt="Image" width={100} height={100} priority /></figure>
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
                                <p>Cricket Player . 33 Yrs . California</p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="testimonial-block-one">
                            <figure className="image-box hidden-image"><Image src="/assets/images/resource/testimonial-3.jpg" alt="Image" width={100} height={100} priority /></figure>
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
                                <p>Parent . 48 Yrs . Newyork</p>
                            </div>
                            <figure className="image-box"><Image src="/assets/images/resource/testimonial-3.jpg" alt="Image" width={100} height={100} priority /></figure>
                        </div>
                    </SwiperSlide>
                    <div className="two-column-pagination pagination-style-one"></div>
                </Swiper>
            </div>
        </section>
    </>
  )
}
