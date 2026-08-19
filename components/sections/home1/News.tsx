'use client'
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function News() {

    // lightbox
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);
    const slides = [
        { src: "/assets/images/news/news-1.jpg" },
        { src: "/assets/images/news/news-2.jpg" },
        { src: "/assets/images/news/news-3.jpg" },
    ];

  return (
    <>
        <section className="news-section sec-pad">
            <div className="auto-container">
                <div className="sec-title centred">
                    <span className="sub-title">Blog Post</span>
                    <h2>Read Latest Articles and <br /><span>Helpful Insights</span></h2>
                </div>
                <div className="row">
                    <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                        <div className="news-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/news/news-1.jpg" alt="Image" width={370} height={300} priority /></figure>
                                <div className="view-btn"><Link onClick={() => { setIndex(0); setOpen(true); }} className="lightbox-image" href=""><i className="icon-zoom-in-1"></i></Link></div>
                            </div>
                            <div className="lower-content">
                                <div className="post-date"><i className="icon-calender"></i><span>6 Apr - 2026</span></div>
                                <h5><Link href="/blog-details">Support Systems That Improve Recovery Outcomes.</Link></h5>
                                <div className="lower-box">
                                    <div className="post-category"><i className="icon-folder"></i><span>Injury & Prevention</span></div>
                                    <div className="link-box">
                                        <Link href="/blog-details"><i className="icon-right"></i></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                        <div className="news-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/news/news-2.jpg" alt="Image" width={370} height={300} priority /></figure>
                                <div className="view-btn"><Link onClick={() => { setIndex(1); setOpen(true); }} className="lightbox-image" href=""><i className="icon-zoom-in-1"></i></Link></div>
                            </div>
                            <div className="lower-content">
                                <div className="post-date"><i className="icon-calender"></i><span>4 Apr - 2026</span></div>
                                <h5><Link href="/blog-details">How Electrotherapy Helps in Pain Relief.</Link></h5>
                                <div className="lower-box">
                                    <div className="post-category"><i className="icon-folder"></i><span>Therapy & Treatment</span></div>
                                    <div className="link-box">
                                        <Link href="/blog-details"><i className="icon-right"></i></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                        <div className="news-block-one">
                            <div className="image-box">
                                <figure className="image"><Image src="/assets/images/news/news-3.jpg" alt="Image" width={370} height={300} priority /></figure>
                                <div className="view-btn"><Link onClick={() => { setIndex(2); setOpen(true); }} className="lightbox-image" href=""><i className="icon-zoom-in-1"></i></Link></div>
                            </div>
                            <div className="lower-content">
                                <div className="post-date"><i className="icon-calender"></i><span>23 Mar - 2026</span></div>
                                <h5><Link href="/blog-details">Providing Advanced Care for Long-Term Pain Relief.</Link></h5>
                                <div className="lower-box">
                                    <div className="post-category"><i className="icon-folder"></i><span>Injury & Prevention</span></div>
                                    <div className="link-box">
                                        <Link href="/blog-details"><i className="icon-right"></i></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="more-btn centred pt_30">
                    <Link href="/blog" className="theme-btn"><span className="text">Read All Blog</span><span className="icon"><i className="icon-right"></i></span></Link>
                </div>
            </div>
            <Lightbox
            open={open}
            index={index}
            close={() => setOpen(false)}
            slides={slides}
            />
        </section>
    </>
  )
}
