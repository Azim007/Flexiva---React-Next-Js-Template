
import Link from "next/link"
import Layout from "@/components/layout/Layout";
export default function Blog_Page_One() {

    return (
        <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Blog 2 Columns" breadcrumbTitleTwo="Blog" breadcrumbTitleThree="2 Columns">

            <section className="news-style-three sec-pad-3">
                <div className="auto-container">
                    <div className="row clearfix">
                        <div className="col-lg-6 col-md-12 col-sm-12 news-block">
                            <div className="news-block-three">
                                <div className="bg-image" style={{ backgroundImage: "url(/assets/images/news/news-7.jpg)" }}></div>
                                <div className="post-date"><i className="icon-calender"></i><span>6 Apr - 2026</span></div>
                                <h3><Link href="/blog-details">Common Causes of Injuries and How to Avoid Them</Link></h3>
                                <div className="lower-box">
                                    <ul className="post-info">
                                        <li><i className="icon-folder"></i><span>Injury & Prevention</span></li>
                                        <li><i className="icon-edit"></i><Link href="/blog-details">Daniel Clark</Link></li>
                                    </ul>
                                    <div className="link-box">
                                        <Link href="/blog-details"><i className="icon-right"></i></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12 news-block">
                            <div className="news-block-three">
                                <div className="bg-image" style={{ backgroundImage: "url(/assets/images/news/news-8.jpg)" }}></div>
                                <div className="post-date"><i className="icon-calender"></i><span>4 Apr - 2026</span></div>
                                <h3><Link href="/blog-details">How Electrotherapy Helps in Pain Relief.</Link></h3>
                                <div className="lower-box">
                                    <ul className="post-info">
                                        <li><i className="icon-folder"></i><span>Therapy &amp; Treatment</span></li>
                                        <li><i className="icon-edit"></i><Link href="/blog-details">Lucas Turner</Link></li>
                                    </ul>
                                    <div className="link-box">
                                        <Link href="/blog-details"><i className="icon-right"></i></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12 news-block">
                            <div className="news-block-three">
                                <div className="bg-image" style={{ backgroundImage: "url(/assets/images/news/news-9.jpg)" }}></div>
                                <div className="post-date"><i className="icon-calender"></i><span>23 Mar - 2026</span></div>
                                <h3><Link href="/blog-details">Providing Advanced Care for Long - Term Pain Relief.</Link></h3>
                                <div className="lower-box">
                                    <ul className="post-info">
                                        <li><i className="icon-folder"></i><span>Injury & Prevention</span></li>
                                        <li><i className="icon-edit"></i><Link href="/blog-details">Ryan Mitchell</Link></li>
                                    </ul>
                                    <div className="link-box">
                                        <Link href="/blog-details"><i className="icon-right"></i></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12 news-block">
                            <div className="news-block-three">
                                <div className="bg-image" style={{ backgroundImage: "url(/assets/images/news/news-10.jpg)" }}></div>
                                <div className="post-date"><i className="icon-calender"></i><span>15 Mar - 2026</span></div>
                                <h3><Link href="/blog-details">Breaking the Stigma Around Mental Health Conversations</Link></h3>
                                <div className="lower-box">
                                    <ul className="post-info">
                                        <li><i className="icon-folder"></i><span>Therapy & Treatment</span></li>
                                        <li><i className="icon-edit"></i><Link href="/blog-details">Daniel Clark</Link></li>
                                    </ul>
                                    <div className="link-box">
                                        <Link href="/blog-details"><i className="icon-right"></i></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12 news-block">
                            <div className="news-block-three">
                                <div className="bg-image" style={{ backgroundImage: "url(/assets/images/news/news-7.jpg)" }}></div>
                                <div className="post-date"><i className="icon-calender"></i><span>6 Apr - 2026</span></div>
                                <h3><Link href="/blog-details">Common Causes of Injuries and How to Avoid Them</Link></h3>
                                <div className="lower-box">
                                    <ul className="post-info">
                                        <li><i className="icon-folder"></i><span>Injury & Prevention</span></li>
                                        <li><i className="icon-edit"></i><Link href="/blog-details">Daniel Clark</Link></li>
                                    </ul>
                                    <div className="link-box">
                                        <Link href="/blog-details"><i className="icon-right"></i></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12 news-block">
                            <div className="news-block-three">
                                <div className="bg-image" style={{ backgroundImage: "url(/assets/images/news/news-8.jpg)" }}></div>
                                <div className="post-date"><i className="icon-calender"></i><span>4 Apr - 2026</span></div>
                                <h3><Link href="/blog-details">How Electrotherapy Helps in Pain Relief.</Link></h3>
                                <div className="lower-box">
                                    <ul className="post-info">
                                        <li><i className="icon-folder"></i><span>Therapy &amp; Treatment</span></li>
                                        <li><i className="icon-edit"></i><Link href="/blog-details">Lucas Turner</Link></li>
                                    </ul>
                                    <div className="link-box">
                                        <Link href="/blog-details"><i className="icon-right"></i></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12 news-block">
                            <div className="news-block-three">
                                <div className="bg-image" style={{ backgroundImage: "url(/assets/images/news/news-9.jpg)" }}></div>
                                <div className="post-date"><i className="icon-calender"></i><span>23 Mar - 2026</span></div>
                                <h3><Link href="/blog-details">Providing Advanced Care for Long - Term Pain Relief.</Link></h3>
                                <div className="lower-box">
                                    <ul className="post-info">
                                        <li><i className="icon-folder"></i><span>Injury & Prevention</span></li>
                                        <li><i className="icon-edit"></i><Link href="/blog-details">Ryan Mitchell</Link></li>
                                    </ul>
                                    <div className="link-box">
                                        <Link href="/blog-details"><i className="icon-right"></i></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12 news-block">
                            <div className="news-block-three">
                                <div className="bg-image" style={{ backgroundImage: "url(/assets/images/news/news-10.jpg)" }}></div>
                                <div className="post-date"><i className="icon-calender"></i><span>15 Mar - 2026</span></div>
                                <h3><Link href="/blog-details">Breaking the Stigma Around Mental Health Conversations</Link></h3>
                                <div className="lower-box">
                                    <ul className="post-info">
                                        <li><i className="icon-folder"></i><span>Therapy & Treatment</span></li>
                                        <li><i className="icon-edit"></i><Link href="/blog-details">Daniel Clark</Link></li>
                                    </ul>
                                    <div className="link-box">
                                        <Link href="/blog-details"><i className="icon-right"></i></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="more-btn centred pt_30">
                        <button type="button" className="theme-btn"><span className="text">Load More</span><span className="icon"><i className="icon-right"></i></span></button>
                    </div>
                </div>
            </section>

        </Layout>
    )
}
