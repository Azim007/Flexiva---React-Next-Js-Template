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

export default function Cause() {
  return (
    <>
        <section className="cause-section sec-pad-2 bg-color-1">
            <div className="auto-container">
                <div className="sec-title centred">
                    <span className="sub-title">Case Studies</span>
                    <h2>Detailed Case Studies of <br /><span>Patient Recovery</span></h2>
                </div>
                <Swiper {...swiperOptions} className="three-item-carousel">
                    <SwiperSlide>
                        <div className="cause-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/cause/cause-1.jpg" alt="Image" width={370} height={450} priority /></figure>
                                <div className="link"><Link href="/index-2"><i className="icon-right"></i></Link></div>
                            </div>
                            <div className="lower-content">
                                <h5><Link href="/index-2">Stroke Rehabilitation</Link></h5>
                                <p>Stroke affecting movement and coordination.</p>
                                <span className="sub-title">6-8 weeks // 24 Sessions</span>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="cause-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/cause/cause-2.jpg" alt="Image" width={370} height={450} priority /></figure>
                                <div className="link"><Link href="/index-2"><i className="icon-right"></i></Link></div>
                            </div>
                            <div className="lower-content">
                                <h5><Link href="/index-2">Knee Injury Rehabilitation</Link></h5>
                                <p>Knee pain from injury with limited.</p>
                                <span className="sub-title">4 weeks // 8 Sessions</span>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="cause-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/cause/cause-3.jpg" alt="Image" width={370} height={450} priority /></figure>
                                <div className="link"><Link href="/index-2"><i className="icon-right"></i></Link></div>
                            </div>
                            <div className="lower-content">
                                <h5><Link href="/index-2">ACL Rehabilitation</Link></h5>
                                <p>ACL injury with weak knee movement.</p>
                                <span className="sub-title">5 weeks // 12 Sessions</span>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="cause-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/cause/cause-4.jpg" alt="Image" width={370} height={450} priority /></figure>
                                <div className="link"><Link href="/index-2"><i className="icon-right"></i></Link></div>
                            </div>
                            <div className="lower-content">
                                <h5><Link href="/index-2">Back Pain Recovery</Link></h5>
                                <p>Long-term lower back pain affecting daily life.</p>
                                <span className="sub-title">3 weeks // 6 Sessions</span>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="cause-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/cause/cause-5.jpg" alt="Image" width={370} height={450} priority /></figure>
                                <div className="link"><Link href="/index-2"><i className="icon-right"></i></Link></div>
                            </div>
                            <div className="lower-content">
                                <h5><Link href="/index-2">Frozen Shoulder Treatment</Link></h5>
                                <p>Severe shoulder stiffness with limited.</p>
                                <span className="sub-title">5-6 weeks // 20 Sessions</span>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="cause-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/cause/cause-1.jpg" alt="Image" width={370} height={450} priority /></figure>
                                <div className="link"><Link href="/index-2"><i className="icon-right"></i></Link></div>
                            </div>
                            <div className="lower-content">
                                <h5><Link href="/index-2">Stroke Rehabilitation</Link></h5>
                                <p>Stroke affecting movement and coordination.</p>
                                <span className="sub-title">6-8 weeks // 24 Sessions</span>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="cause-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/cause/cause-2.jpg" alt="Image" width={370} height={450} priority /></figure>
                                <div className="link"><Link href="/index-2"><i className="icon-right"></i></Link></div>
                            </div>
                            <div className="lower-content">
                                <h5><Link href="/index-2">Knee Injury Rehabilitation</Link></h5>
                                <p>Knee pain from injury with limited.</p>
                                <span className="sub-title">4 weeks // 8 Sessions</span>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="cause-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/cause/cause-3.jpg" alt="Image" width={370} height={450} priority /></figure>
                                <div className="link"><Link href="/index-2"><i className="icon-right"></i></Link></div>
                            </div>
                            <div className="lower-content">
                                <h5><Link href="/index-2">ACL Rehabilitation</Link></h5>
                                <p>ACL injury with weak knee movement.</p>
                                <span className="sub-title">5 weeks // 12 Sessions</span>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="cause-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/cause/cause-4.jpg" alt="Image" width={370} height={450} priority /></figure>
                                <div className="link"><Link href="/index-2"><i className="icon-right"></i></Link></div>
                            </div>
                            <div className="lower-content">
                                <h5><Link href="/index-2">Back Pain Recovery</Link></h5>
                                <p>Long-term lower back pain affecting daily life.</p>
                                <span className="sub-title">3 weeks // 6 Sessions</span>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="cause-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/cause/cause-5.jpg" alt="Image" width={370} height={450} priority /></figure>
                                <div className="link"><Link href="/index-2"><i className="icon-right"></i></Link></div>
                            </div>
                            <div className="lower-content">
                                <h5><Link href="/index-2">Frozen Shoulder Treatment</Link></h5>
                                <p>Severe shoulder stiffness with limited.</p>
                                <span className="sub-title">5-6 weeks // 20 Sessions</span>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>
        </section>
    </>
  )
}
