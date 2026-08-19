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

    navigation: {
        nextEl: '.single-item-prev-btn',
        prevEl: '.single-item-next-btn',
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

export default function News() {
  return (
    <>
        <section className="news-style-two sec-pad">
            <div className="auto-container">
                <div className="sec-title centred">
                    <span className="sub-title">Blog Post</span>
                    <h2>Read Latest Articles and <br /><span>Helpful Insights</span></h2>
                </div>
                <div className="row clearfix">
                    <div className="col-lg-8 col-md-12 col-sm-12 big-column">
                        <Swiper {...swiperOptions} className="theme_carousel testimonial-carousel">
                            <SwiperSlide>
                                <div className="news-block-two mb_30">
                                    <div className="image-box">
                                        <figure className="image"><Link href="/blog-details"><Image src="/assets/images/news/news-4.jpg" alt="Image" width={350} height={328} priority /></Link></figure>
                                    </div>
                                    <div className="content-box">
                                        <div className="post-date"><i className="icon-calender"></i><span>6 Apr - 2026</span></div>
                                        <h5><Link href="/blog-details">Common Causes of Injuries and How to Avoid Them</Link></h5>
                                        <div className="post-category"><i className="icon-folder"></i><span>Injury & Prevention</span></div>
                                        <div className="btn-box">
                                            <Link href="/blog-details" className="theme-btn style-two"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="news-block-two">
                                    <div className="image-box">
                                        <figure className="image"><Link href="/blog-details"><Image src="/assets/images/news/news-5.jpg" alt="Image" width={350} height={328} priority /></Link></figure>
                                    </div>
                                    <div className="content-box">
                                        <div className="post-date"><i className="icon-calender"></i><span>4 Apr - 2026</span></div>
                                        <h5><Link href="/blog-details">How Electrotherapy Helps in Pain Relief.</Link></h5>
                                        <div className="post-category"><i className="icon-folder"></i><span>Therapy & Treatment</span></div>
                                        <div className="btn-box">
                                            <Link href="/blog-details" className="theme-btn style-two"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="news-block-two mb_30">
                                    <div className="image-box">
                                        <figure className="image"><Link href="/blog-details"><Image src="/assets/images/news/news-4.jpg" alt="Image" width={350} height={328} priority /></Link></figure>
                                    </div>
                                    <div className="content-box">
                                        <div className="post-date"><i className="icon-calender"></i><span>6 Apr - 2026</span></div>
                                        <h5><Link href="/blog-details">Common Causes of Injuries and How to Avoid Them</Link></h5>
                                        <div className="post-category"><i className="icon-folder"></i><span>Injury & Prevention</span></div>
                                        <div className="btn-box">
                                            <Link href="/blog-details" className="theme-btn style-two"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="news-block-two">
                                    <div className="image-box">
                                        <figure className="image"><Link href="/blog-details"><Image src="/assets/images/news/news-5.jpg" alt="Image" width={350} height={328} priority /></Link></figure>
                                    </div>
                                    <div className="content-box">
                                        <div className="post-date"><i className="icon-calender"></i><span>4 Apr - 2026</span></div>
                                        <h5><Link href="/blog-details">How Electrotherapy Helps in Pain Relief.</Link></h5>
                                        <div className="post-category"><i className="icon-folder"></i><span>Therapy & Treatment</span></div>
                                        <div className="btn-box">
                                            <Link href="/blog-details" className="theme-btn style-two"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        </Swiper>
                    </div>
                    <div className="col-lg-4 col-md-12 col-sm-12 small-column">
                        <div className="newsletter-box">
                            <div className="content-box">
                                <h5>Newsletter</h5>
                                <p>Get the latest updates & insights.</p>
                                <form action="/contact" method="post">
                                    <div className="form-group">
                                        <div className="icon-box"><i className="icon-email-1"></i></div>
                                        <input type="email" name="email" placeholder="Email Address" required />
                                    </div>
                                    <div className="message-btn">
                                        <button type="submit" className="theme-btn style-two"><span className="text">Subscribe Us</span><span className="icon"><i className="icon-right"></i></span></button>
                                    </div>
                                </form>
                            </div>
                            <figure className="image-box"><Image src="/assets/images/news/news-6.jpg" alt="Image" width={370} height={413} priority /></figure>
                        </div>
                    </div>
                </div>
                <div className="lower-box mt_60">
                    <div className="nav-style-one">
                        <button className="single-item-prev-btn"><i className="icon-right"></i></button>
                        <button className="single-item-next-btn"><i className="icon-right"></i></button>
                    </div>
                    <div className="border-line"></div>
                    <div className="link">
                        <Link href="/blog-2"><span>Read&nbsp;All&nbsp;Blogs</span><i className="icon-right"></i></Link>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
