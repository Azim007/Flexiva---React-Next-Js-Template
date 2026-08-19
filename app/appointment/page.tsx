'use client'
import { logger } from "@/lib/logger";
import Link from "next/link"
import Image from "next/image"
import Layout from "@/components/layout/Layout";
import CustomSelect from "@/components/elements/CustomSelect";
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import Insurance from "@/components/sections/innerpage/Insurance";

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
        el: '.three-item-pagination-2',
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
export default function Appointment_Page() {

    const options = [
        { value: "0", label: "Movement & Therapy" },
        { value: "1", label: "Injury & Sports Care" },
        { value: "2", label: "Pain & Recovery" },
        { value: "3", label: "Spine & Posture" },
        { value: "4", label: "Electrotherapy Treatment" },
    ];

    const options2 = [
        { value: "0", label: "8 AM to 10 AM" },
        { value: "1", label: "10 AM to 12 PM" },
        { value: "2", label: "12 PM to 2 PM" },
        { value: "3", label: "6 PM to 8 PM" },
        { value: "4", label: "8 PM to 10 PM" },
    ];

    const options3 = [
        { value: "0", label: "Yes" },
        { value: "1", label: "No" },
    ];

    const handleSelectChange = (value: string) => {
        logger.log("Selected value:", value);
    };

    return (
        <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Appointment" breadcrumbTitleTwo="Patients" breadcrumbTitleThree="Appointment">

            <section className="appointment-style-two">
                <div className="auto-container">
                    <div className="row main-row">
                        <div className="col-lg-6 col-md-12 col-sm-12 left-column">
                            <div className="service-sidebar">
                                <div className="contact-widget">
                                    <div className="icon-box"><i className="icon-appointment"></i></div>
                                    <span className="sub-title">Plan Your Visit</span>
                                    <h2>Schedule Your <br /><span>Consultation Now</span></h2>
                                    <p>Complimentary Assessment for New Patients.</p>
                                    <div className="support-box">
                                        <h6><span className="sub-title">Support:</span><Link href="tel:80045678901">+800 45 6789 01</Link></h6>
                                        <div className="icon"><i className="icon-phone-call"></i></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12 right-column">
                            <div className="form-block">
                                <form action="/appointment" method="post">
                                    <div className="row clearfix">
                                        <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                            <div className="form-group">
                                                <input type="text" name="name" placeholder="Your Name" required />
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                            <div className="form-group">
                                                <input type="text" name="phone" placeholder="Ph" required />
                                            </div>
                                        </div>
                                        <div className="col-lg-12 col-md-12 col-sm-12 single-column">
                                            <div className="form-group">
                                                <input type="email" name="email" placeholder="Email Address" required />
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                            <div className="form-group">
                                                <div className="select-box">
                                                    <CustomSelect options={options} placeholder="Select Service" onChange={handleSelectChange} />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                            <div className="form-group">
                                                <input type="text" name="date" placeholder="Preferred Date" id="datepicker" />
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                            <div className="form-group">
                                                <div className="select-box">
                                                    <CustomSelect options={options2} placeholder="Preferred Time" onChange={handleSelectChange} />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                            <div className="form-group">
                                                <div className="select-box">
                                                    <CustomSelect options={options3} placeholder="New Patient" onChange={handleSelectChange} />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-12 col-md-12 col-sm-12 single-column">
                                            <div className="form-group">
                                                <textarea name="message" placeholder="Write Your Messge..."></textarea>
                                            </div>
                                        </div>
                                        <div className="col-lg-12 col-md-12 col-sm-12 single-column">
                                            <div className="message-btn centred pt_20">
                                                <button className="theme-btn" type="submit"><span className="text">Book a Seesion</span><span className="icon"><i className="icon-right"></i></span></button>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                    <div className="feature-box bg-color-1 mt_60">
                        <ul className="feature-list">
                            <li><i className="icon-asterisk"></i><span className="sub-title">Please arrive 15 minutes early</span></li>
                            <li><i className="icon-asterisk"></i><span className="sub-title">Bring required documents and ID</span></li>
                            <li><i className="icon-asterisk"></i><span className="sub-title">Contact us for urgent assistance</span></li>
                        </ul>
                    </div>
                </div>
            </section>
            

            <section className="insurance-section pb_120 centred">
                <div className="auto-container">
                    <div className="row clearfix">
                        <div className="col-lg-6 col-md-12 col-sm-12 insurance-block">
                            <div className="insurance-content">
                                <div className="sec-title">
                                    <span className="sub-title">Insurance</span>
                                    <h2>Accepted <br /><span>Insurance Plans</span></h2>
                                    <p className="mt_20">We accept selected insurance plans to help make your treatment and recovery care more affordable</p>
                                </div>
                                <Swiper {...swiperOptions} className="three-item-carousel-2">
                                    <SwiperSlide>
                                        <div className="image-box">
                                            <Link href="/appointment"><Image src="/assets/images/icons/insurance-1.png" alt="Image" width={86} height={70} priority /></Link>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="image-box">
                                            <Link href="/appointment"><Image src="/assets/images/icons/insurance-2.png" alt="Image" width={122} height={60} priority /></Link>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="image-box">
                                            <Link href="/appointment"><Image src="/assets/images/icons/insurance-3.png" alt="Image" width={150} height={46} priority /></Link>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="image-box">
                                            <Link href="/appointment"><Image src="/assets/images/icons/insurance-1.png" alt="Image" width={86} height={70} priority /></Link>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="image-box">
                                            <Link href="/appointment"><Image src="/assets/images/icons/insurance-2.png" alt="Image" width={122} height={60} priority /></Link>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="image-box">
                                            <Link href="/appointment"><Image src="/assets/images/icons/insurance-3.png" alt="Image" width={150} height={46} priority /></Link>
                                        </div>
                                    </SwiperSlide>
                                    <div className="dots-style-one">
                                        <div className="swiper-pagination"></div>
                                    </div>
                                    <div className="three-item-pagination-2 pagination-style-one"></div>
                                </Swiper>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12 payment-block">
                            <div className="payment-content">
                                <div className="sec-title">
                                    <span className="sub-title">Payments</span>
                                    <h2>Secure Billing <br /><span>& Payments</span></h2>
                                    <p className="mt_20">Safe, simple, and reliable billing and payment solutions designed for your convenience and peace of mind.</p>
                                </div>
                                <Insurance/>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    )
}
