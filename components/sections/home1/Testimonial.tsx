'use client'
import Image from "next/image";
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

export default function Testimonial() {

  return (
    <>
        <section className="testimonial-section bg-color-1 sec-pad">
            <div className="testimonial-pattern" style={{ backgroundImage: "url(/assets/images/shape/shape-14.png)" }}></div>
            <div className="auto-container">
                <div className="title-box">
                    <div className="sec-title">
                        <span className="sub-title">Testimonials</span>
                        <h2>Our Patient Experiences <br /><span>and Feedback</span></h2>
                    </div>
                    <div className="btn-box">
                        <Link href="/testimonials" className="theme-btn style-two"><span className="text">Read All Feedback</span><span className="icon"><i className="icon-right"></i></span></Link>
                    </div>
                </div>
                <div className="row clearfix">
                    <div className="col-lg-4 col-md-12 col-sm-12 rating-column">
                        <div className="rating-block centred">
                            <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-12.png)" }}></div>
                            <div className="icon-box"><Image src="/assets/images/icons/icon-15.png" alt="Icon" width={50} height={50} priority /></div>
                            <h5>Google Review</h5>
                            <span className="rating">4.9/5</span>
                            <ul className="rating-list">
                                <li><i className="icon-star"></i></li>
                                <li><i className="icon-star"></i></li>
                                <li><span>Best Rated</span></li>
                                <li><i className="icon-star"></i></li>
                                <li><i className="icon-star"></i></li>
                            </ul>
                            <p>From 1500+ Patients</p>
                        </div>
                    </div>
                    <div className="col-lg-8 col-md-12 col-sm-12 content-column">
                        <div className="testimonial-content">
                            <Swiper {...swiperOptions} className="theme_carousel testimonial-carousel">
                                <SwiperSlide>
                                    
                                </SwiperSlide>
                                <SwiperSlide>
                                    
                                </SwiperSlide>
                                <SwiperSlide>
                                    
                                </SwiperSlide>

                                <div className="dots-style-one">
                                    <div className="swiper-pagination"></div>
                                </div>

                            </Swiper>
                            <Swiper {...swiperOptions} className="single-item-carousel">
                                <SwiperSlide>
                                    <div className="inner-box">
                                        <div className="text-box">
                                            <div className="icon-box"><i className="icon-quote"></i></div>
                                            <p>I had severe back pain, but after a few sessions, I feel much better and more comfortable in my daily activities. The team is very supportive, professional, and always attentive to my needs throughout the treatment.</p>
                                            <h5>Lucas Benjamin</h5>
                                            <span className="designation">California</span>
                                        </div>
                                        <figure className="image-box"><Image src="/assets/images/resource/testimonial-1.jpg" alt="Image" width={270} height={270} priority /></figure>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="inner-box">
                                        <div className="text-box">
                                            <div className="icon-box"><i className="icon-quote"></i></div>
                                            <p>I had severe back pain, but after a few sessions, I feel much better and more comfortable in my daily activities. The team is very supportive, professional, and always attentive to my needs throughout the treatment.</p>
                                            <h5>Lucas Benjamin</h5>
                                            <span className="designation">California</span>
                                        </div>
                                        <figure className="image-box"><Image src="/assets/images/resource/testimonial-1.jpg" alt="Image" width={270} height={270} priority /></figure>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="inner-box">
                                        <div className="text-box">
                                            <div className="icon-box"><i className="icon-quote"></i></div>
                                            <p>I had severe back pain, but after a few sessions, I feel much better and more comfortable in my daily activities. The team is very supportive, professional, and always attentive to my needs throughout the treatment.</p>
                                            <h5>Lucas Benjamin</h5>
                                            <span className="designation">California</span>
                                        </div>
                                        <figure className="image-box"><Image src="/assets/images/resource/testimonial-1.jpg" alt="Image" width={270} height={270} priority /></figure>
                                    </div>
                                </SwiperSlide>

                                <div className="dots-style-one">
                                    <div className="swiper-pagination"></div>
                                </div>

                            </Swiper>
                            <div className="single-item-pagination pagination-style-one"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
