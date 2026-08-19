'use client'
import { useState } from "react";
import Image from "next/image";
import Link from "next/link"
import Layout from "@/components/layout/Layout";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
export default function Blog_Page_Two() {

    // lightbox
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);
    const slides = [
        { src: "/assets/images/news/news-1.jpg" },
        { src: "/assets/images/news/news-2.jpg" },
        { src: "/assets/images/news/news-3.jpg" },
        { src: "/assets/images/news/news-11.jpg" },
        { src: "/assets/images/news/news-12.jpg" },
        { src: "/assets/images/news/news-13.jpg" },
        { src: "/assets/images/news/news-14.jpg" },
        { src: "/assets/images/news/news-15.jpg" },
        { src: "/assets/images/news/news-16.jpg" },
    ];

    return (
        <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Blog 3 Columns" breadcrumbTitleTwo="Blog" breadcrumbTitleThree="3 Columns">

            <section className="news-section sec-pad-3">
                <div className="auto-container">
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
                        <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                            <div className="news-block-one">
                                <div className="image-box">
                                    <figure className="image"><Image src="/assets/images/news/news-11.jpg" alt="Image" width={370} height={300} priority /></figure>
                                    <div className="view-btn"><Link onClick={() => { setIndex(3); setOpen(true); }} className="lightbox-image" href=""><i className="icon-zoom-in-1"></i></Link></div>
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
                                    <figure className="image"><Image src="/assets/images/news/news-12.jpg" alt="Image" width={370} height={300} priority /></figure>
                                    <div className="view-btn"><Link onClick={() => { setIndex(4); setOpen(true); }} className="lightbox-image" href=""><i className="icon-zoom-in-1"></i></Link></div>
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
                        <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                            <div className="news-block-one">
                                <div className="image-box">
                                    <figure className="image"><Image src="/assets/images/news/news-13.jpg" alt="Image" width={370} height={300} priority /></figure>
                                    <div className="view-btn"><Link onClick={() => { setIndex(5); setOpen(true); }} className="lightbox-image" href=""><i className="icon-zoom-in-1"></i></Link></div>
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
                                    <figure className="image"><Image src="/assets/images/news/news-14.jpg" alt="Image" width={370} height={300} priority /></figure>
                                    <div className="view-btn"><Link onClick={() => { setIndex(6); setOpen(true); }} className="lightbox-image" href=""><i className="icon-zoom-in-1"></i></Link></div>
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
                        <div className="col-lg-4 col-md-6 col-sm-12 news-block">
                            <div className="news-block-one">
                                <div className="image-box">
                                    <figure className="image"><Image src="/assets/images/news/news-15.jpg" alt="Image" width={370} height={300} priority /></figure>
                                    <div className="view-btn"><Link onClick={() => { setIndex(7); setOpen(true); }} className="lightbox-image" href=""><i className="icon-zoom-in-1"></i></Link></div>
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
                                    <figure className="image"><Image src="/assets/images/news/news-16.jpg" alt="Image" width={370} height={300} priority /></figure>
                                    <div className="view-btn"><Link onClick={() => { setIndex(8); setOpen(true); }} className="lightbox-image" href=""><i className="icon-zoom-in-1"></i></Link></div>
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
                    </div>
                    <div className="pagination-wrapper centred pt_30">
                        <ul className="pagination">
                            <li><Link href="/blog-2"><i className="icon-right rotate-icon"></i></Link></li>
                            <li><Link href="/blog-2" className="current">01</Link></li>
                            <li><Link href="/blog-2">02</Link></li>
                            <li><Link href="/blog-2">03</Link></li>
                            <li><Link href="/blog-2"><i className="icon-right"></i></Link></li>
                        </ul>
                    </div>
                </div>
                <Lightbox
                    open={open}
                    index={index}
                    close={() => setOpen(false)}
                    slides={slides}
                />
            </section>

        </Layout>
    )
}
