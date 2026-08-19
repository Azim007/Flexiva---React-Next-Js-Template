
import Image from "next/image";
import Link from "next/link"
import Layout from "@/components/layout/Layout";
export default function Blog_Page_Three() {

    return (
        <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Blog List View" breadcrumbTitleTwo="Blog" breadcrumbTitleThree="List View">

            <section className="sidebar-page-container sec-pad-3">
                <div className="auto-container">
                    <div className="row clearfix">
                        <div className="col-lg-8 col-md-12 col-sm-12 content-side">
                            <div className="blog-list-content">
                                <div className="news-block-two mb_30">
                                    <div className="image-box">
                                        <figure className="image"><Link href="/blog-details"><Image src="/assets/images/news/news-4.jpg" alt="Image" width={350} height={328} priority /></Link></figure>
                                    </div>
                                    <div className="content-box">
                                        <div className="post-date"><i className="icon-calender"></i><span>6 Apr - 2026</span></div>
                                        <h5><Link href="/blog-details">Common Causes of Injuries and How to Avoid Them</Link></h5>
                                        <div className="post-category"><i className="icon-folder"></i><span>Injury &amp; Prevention</span></div>
                                        <div className="btn-box">
                                            <Link href="/blog-details" className="theme-btn style-two"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="news-block-two mb_30">
                                    <div className="image-box">
                                        <figure className="image"><Link href="/blog-details"><Image src="/assets/images/news/news-5.jpg" alt="Image" width={350} height={328} priority /></Link></figure>
                                    </div>
                                    <div className="content-box">
                                        <div className="post-date"><i className="icon-calender"></i><span>4 Apr - 2026</span></div>
                                        <h5><Link href="/blog-details">How Electrotherapy Helps in Pain Relief.</Link></h5>
                                        <div className="post-category"><i className="icon-folder"></i><span>Therapy &amp; Treatment</span></div>
                                        <div className="btn-box">
                                            <Link href="/blog-details" className="theme-btn style-two"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="news-block-two mb_30">
                                    <div className="image-box">
                                        <figure className="image"><Link href="/blog-details"><Image src="/assets/images/news/news-17.jpg" alt="Image" width={350} height={328} priority /></Link></figure>
                                    </div>
                                    <div className="content-box">
                                        <div className="post-date"><i className="icon-calender"></i><span>23 Mar - 2026</span></div>
                                        <h5><Link href="/blog-details">Providing Advanced Care for Long-Term Pain Relief.</Link></h5>
                                        <div className="post-category"><i className="icon-folder"></i><span>Injury &amp; Prevention</span></div>
                                        <div className="btn-box">
                                            <Link href="/blog-details" className="theme-btn style-two"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="news-block-two mb_30">
                                    <div className="image-box">
                                        <figure className="image"><Link href="/blog-details"><Image src="/assets/images/news/news-18.jpg" alt="Image" width={350} height={328} priority /></Link></figure>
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
                                <div className="news-block-two mb_30">
                                    <div className="image-box">
                                        <figure className="image"><Link href="/blog-details"><Image src="/assets/images/news/news-19.jpg" alt="Image" width={350} height={328} priority /></Link></figure>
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
                                <div className="news-block-two mb_30">
                                    <div className="image-box">
                                        <figure className="image"><Link href="/blog-details"><Image src="/assets/images/news/news-20.jpg" alt="Image" width={350} height={328} priority /></Link></figure>
                                    </div>
                                    <div className="content-box">
                                        <div className="post-date"><i className="icon-calender"></i><span>23 Mar - 2026</span></div>
                                        <h5><Link href="/blog-details">Providing Advanced Care for Long-Term Pain Relief.</Link></h5>
                                        <div className="post-category"><i className="icon-folder"></i><span>Injury & Prevention</span></div>
                                        <div className="btn-box">
                                            <Link href="/blog-details" className="theme-btn style-two"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-12 col-sm-12 sidebar-side">
                            <div className="blog-sidebar default-sidebar">
                                <div className="search-widget mb_30">
                                    <div className="search-form">
                                        <form action="/blog-3" method="post">
                                            <div className="form-group">
                                                <input type="search" name="search-field" placeholder="Search..." required />
                                                <button type="submit"><i className="icon-search"></i></button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                                <div className="category-widget sidebar-widget mb_30">
                                    <div className="widget-title mb_30">
                                        <h5>Categories</h5>
                                    </div>
                                    <div className="widget-content">
                                        <ul className="category-list clearfix">
                                            <li><Link href="/blog-details"><span>Injury & Prevention</span><i className="icon-right"></i></Link></li>
                                            <li><Link href="/blog-details"><span>Therapy & Treatment</span><i className="icon-right"></i></Link></li>
                                            <li><Link href="/blog-details"><span>Healthy Living</span><i className="icon-right"></i></Link></li>
                                            <li><Link href="/blog-details"><span>Stress Management</span><i className="icon-right"></i></Link></li>
                                            <li><Link href="/blog-details"><span>Addiction Recovery</span><i className="icon-right"></i></Link></li>
                                            <li><Link href="/blog-details"><span>Self-Care Tips</span><i className="icon-right"></i></Link></li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="post-widget sidebar-widget mb_30">
                                    <div className="widget-title mb_25">
                                        <h5>Popular Post</h5>
                                    </div>
                                    <div className="post-inner">
                                        <div className="post">
                                            <div className="inner">
                                                <div className="post-date"><i className="icon-calender"></i><span>6 Apr - 2026</span></div>
                                                <h6><Link href="/blog-details">Common Causes of Injuries & How to Avoid Them</Link></h6>
                                            </div>
                                            <figure className="image-box"><Link href="/blog-details"><Image src="/assets/images/news/post-1.jpg" alt="Image" width={70} height={70} priority /></Link></figure>
                                        </div>
                                        <div className="post">
                                            <div className="inner">
                                                <div className="post-date"><i className="icon-calender"></i><span>23 Mar - 2026</span></div>
                                                <h6><Link href="/blog-details">Providing Advanced Care for Long-Term Pain Relief.</Link></h6>
                                            </div>
                                            <figure className="image-box"><Link href="/blog-details"><Image src="/assets/images/news/post-2.jpg" alt="Image" width={70} height={70} priority /></Link></figure>
                                        </div>
                                        <div className="post">
                                            <div className="inner">
                                                <div className="post-date"><i className="icon-calender"></i><span>6 Apr - 2026</span></div>
                                                <h6><Link href="/blog-details">Common Causes of Injuries & How to Avoid Them</Link></h6>
                                            </div>
                                            <figure className="image-box"><Link href="/blog-details"><Image src="/assets/images/news/post-3.jpg" alt="Image" width={70} height={70} priority /></Link></figure>
                                        </div>
                                    </div>
                                </div>
                                <div className="tags-widget sidebar-widget mb_30">
                                    <div className="widget-title mb_30">
                                        <h5>Popular Tags</h5>
                                    </div>
                                    <div className="widget-content">
                                        <ul className="tags-list clearfix">
                                            <li><Link href="/blog-details">Recovery</Link></li>
                                            <li><Link href="/blog-details">Mental Health</Link></li>
                                            <li><Link href="/blog-details">Emotional Wellness</Link></li>
                                            <li><Link href="/blog-details">Therapy</Link></li>
                                            <li><Link href="/blog-details">Stress Relief</Link></li>
                                            <li><Link href="/blog-details">Mindfulness</Link></li>
                                            <li><Link href="/blog-details">Healthy Living</Link></li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="newsletter-widget sidebar-widget">
                                    <div className="widget-title mb_30">
                                        <h5>Newsletter</h5>
                                    </div>
                                    <div className="widget-content">
                                        <p>Get the latest updates &amp; insights.</p>
                                        <form action="/contact" method="post">
                                            <div className="form-group">
                                                <div className="icon-box"><i className="icon-email-1"></i></div>
                                                <input type="email" name="email" placeholder="Email Address" required />
                                            </div>
                                            <div className="form-group">
                                                <button className="theme-btn" type="submit"><span className="text">Subscribe Us</span><span className="icon"><i className="icon-right"></i></span></button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="pagination-wrapper centred pt_30">
                        <ul className="pagination">
                            <li><Link href="/blog-3"><i className="icon-right rotate-icon"></i></Link></li>
                            <li><Link href="/blog-3" className="current">01</Link></li>
                            <li><Link href="/blog-3">02</Link></li>
                            <li><Link href="/blog-3">03</Link></li>
                            <li><Link href="/blog-3"><i className="icon-right"></i></Link></li>
                        </ul>
                    </div>
                </div>
            </section>

        </Layout>
    )
}
