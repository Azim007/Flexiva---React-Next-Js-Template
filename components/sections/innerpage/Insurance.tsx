"use client";
import Link from "next/link"
import Image from "next/image"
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

export default function Insurance() {
  return (
    <>
        <Swiper {...swiperOptions} className="three-item-carousel-2">
            <SwiperSlide>
                <div className="image-box">
                    <Link href="/appointment"><Image src="/assets/images/icons/insurance-4.png" alt="Image" width={141} height={40} priority /></Link>
                </div>
            </SwiperSlide>
            <SwiperSlide>
                <div className="image-box">
                    <Link href="/appointment"><Image src="/assets/images/icons/insurance-5.png" alt="Image" width={99} height={70} priority /></Link>
                </div>
            </SwiperSlide>
            <SwiperSlide>
                <div className="image-box">
                    <Link href="/appointment"><Image src="/assets/images/icons/insurance-6.png" alt="Image" width={133} height={40} priority /></Link>
                </div>
            </SwiperSlide>
            <SwiperSlide>
                <div className="image-box">
                    <Link href="/appointment"><Image src="/assets/images/icons/insurance-4.png" alt="Image" width={141} height={40} priority /></Link>
                </div>
            </SwiperSlide>
            <SwiperSlide>
                <div className="image-box">
                    <Link href="/appointment"><Image src="/assets/images/icons/insurance-5.png" alt="Image" width={99} height={70} priority /></Link>
                </div>
            </SwiperSlide>
            <SwiperSlide>
                <div className="image-box">
                    <Link href="/appointment"><Image src="/assets/images/icons/insurance-6.png" alt="Image" width={133} height={40} priority /></Link>
                </div>
            </SwiperSlide>
            <div className="three-item-pagination-2 pagination-style-one"></div>
        </Swiper>
    </>
  )
}
