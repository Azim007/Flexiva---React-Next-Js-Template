
import Image from "next/image";
import Link from "next/link"
import Layout from "@/components/layout/Layout";
export default function Blog_Details() {

    return (
        <Layout headerStyle={1} footerStyle={1}>

        <section className="page-title centred">
            <div className="bg-image" style={{ backgroundImage: "url(/assets/images/background/page-title.jpg)" }}></div>
            <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-1.png)" }}></div>
            <div className="auto-container">
                <div className="content-box">
                    <div className="post-date"><i className="icon-calender"></i><span>4 Apr - 2026</span></div>
                    <h1>How Electrotherapy Helps <br />in Pain Relief</h1>
                    <ul className="post-info">
                        <li><i className="icon-folder"></i><span>Injury &amp; Prevention</span></li>
                        <li><i className="icon-edit"></i><Link href="/blog-details">Daniel Clark</Link></li>
                    </ul>
                </div>
            </div>
        </section>


        <section className="sidebar-page-container blog-details sec-pad-3">
            <div className="auto-container">
                <blockquote>
                    <h3><span>Electrotherapy</span> is a treatment method that uses controlled electrical stimulation to help reduce pain, improve muscle function, and support the body&apos;s natural  healing process.</h3>
                </blockquote>
                <div className="row clearfix">
                    <div className="col-lg-8 col-md-12 col-sm-12 content-side">
                        <div className="blog-details-content">
                            <figure className="image-box mb_40"><Image src="/assets/images/news/news-21.jpg" alt="Image" width={770} height={500} priority /></figure>
                            <p className="mb_35">Electrotherapy is a treatment method that uses controlled electrical stimulation to help reduce pain, improve muscle function, and support the body’s natural healing process. It is commonly used in rehabilitation and physical therapy programs.</p>
                            <h3 className="mb_25">Common Conditions Treated</h3>
                            <p className="mb_25">Electrotherapy involves using mild electrical currents applied to specific areas of the body through special devices and pads. The treatment is safe, non-invasive, and often used for pain management and muscle recovery.</p>
                            <div className="list-inner pb_30">
                                <div className="row clearfix">
                                    <div className="col-lg-6 col-md-6 col-sm-12 list-column">
                                        <ul className="list-item">
                                            <li><i className="icon-right-arrow-1"></i><span>Helps reduce muscle and joint pain</span></li>
                                            <li><i className="icon-right-arrow-1"></i><span>Improves blood circulation</span></li>
                                            <li><i className="icon-right-arrow-1"></i><span>Supports faster healing</span></li>
                                            <li><i className="icon-right-arrow-1"></i><span>Reduces muscle stiffness and tension</span></li>
                                            <li><i className="icon-right-arrow-1"></i><span>Helps improve movement and flexibility</span></li>
                                        </ul>
                                    </div>
                                    <div className="col-lg-6 col-md-6 col-sm-12 list-column">
                                        <ul className="list-item">
                                            <li><i className="icon-right-arrow-1"></i><span>Supports nerve stimulation and function</span></li>
                                            <li><i className="icon-right-arrow-1"></i><span>Improves muscle strength</span></li>
                                            <li><i className="icon-right-arrow-1"></i><span>Enhances overall physical recovery</span></li>
                                            <li><i className="icon-right-arrow-1"></i><span>Helps manage chronic pain conditions</span></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <h3 className="mb_25">Common Conditions Treated</h3>
                            <p className="mb_30">Electrotherapy is commonly used to treat pain, muscle stiffness, injuries, and physical conditions that affect movement and daily activities.</p>
                            <div className="feature-box pb_20">
                                <h5 className="mb_7"><i className="icon-check-1"></i><span>Back and Neck Pain</span></h5>
                                <p className="mb_20">Helps reduce pain, stiffness, and discomfort while improving movement and flexibility</p>
                                <h5 className="mb_7"><i className="icon-check-1"></i><span>Sports Injuries</span></h5>
                                <p className="mb_20">Supports faster recovery from muscle injuries and physical strain caused by sports activities.</p>
                                <h5 className="mb_7"><i className="icon-check-1"></i><span>Muscle Strains and Spasms</span></h5>
                                <p className="mb_20">Relaxes tight muscles, reduces tension, and improves muscle function and comfort.</p>
                            </div>
                            <h3 className="mb_25">How the Treatment Works</h3>
                            <p className="mb_35">The electrical stimulation helps block pain signals, relax muscles, and encourage the release of natural pain-relieving chemicals in the body.</p>
                            <h3 className="mb_25">Is Electrotherapy Safe?</h3>
                            <p className="mb_35">Electrotherapy is generally safe when performed by trained professionals. Treatment plans are customized based on individual needs, health conditions, recovery goals, and overall physical well-being to ensure safe, effective, and comfortable treatment results.</p>
                            <h3 className="mb_25">Types of Electrotherapy</h3>
                            <p className="mb_35">The electrical stimulation helps block pain signals, relax muscles, and encourage the release of natural pain-relieving chemicals in the body.</p>
                            <h6 className="mb_10">TENS Therapy <span>- Pain relief treatment.</span></h6>
                            <h6 className="mb_10">EMS Therapy  <span>- Muscle stimulation and strengthening.</span></h6>
                            <h6 className="mb_10">Ultrasound Therapy <span>- Supports tissue healing.</span></h6>
                            <h6 className="mb_35">Interferential Therapy  <span>- Reduces pain and swelling.</span></h6>
                            <h3 className="mb_25">Conclusion</h3>
                            <p className="mb_40">Electrotherapy can be an effective solution for managing pain and supporting recovery. Combined with proper therapy and care, it helps improve comfort, movement, and overall well-being.</p>
                            <div className="post-tags mb_40">
                                <h6><Image src="/assets/images/icons/icon-22.png" alt="Icon" width={14} height={16} priority /><span>Post Tags</span></h6>
                                <ul className="tags-list">
                                    <li><Link href="/blog-details">Emotional Wellness</Link></li>
                                    <li><Link href="/blog-details">Therapy</Link></li>
                                    <li><Link href="/blog-details">Stress Relief</Link></li>
                                </ul>
                            </div>
                            <div className="comment-box mb_35">
                                <h3 className="mb_30">Comments</h3>
                                <div className="comment-inner">
                                    <div className="single-comment mb_25">
                                        <figure className="image-box"><Image src="/assets/images/news/comment-1.jpg" alt="Image" width={70} height={70} priority /></figure>
                                        <div className="inner">
                                            <h5>Steven Rich, <span className="sub-title">Jan 10, 2026</span></h5>
                                            <p>Gain is there anyone who loves or pursues or desires to obtain pain of itself, because occur in which toil and pain can procure him some great.</p>
                                            <Link href="/blog-details"><Image src="/assets/images/icons/icon-23.png" alt="Icon" width={14} height={14} priority /><span className="sub-title">Reply</span></Link>
                                        </div>
                                    </div>
                                    <div className="single-comment">
                                        <figure className="image-box"><Image src="/assets/images/news/comment-2.jpg" alt="Image" width={70} height={70} priority /></figure>
                                        <div className="inner">
                                            <h5>William Cobus, <span className="sub-title">Jan 08, 2026</span></h5>
                                            <p>Ever undertakes laborious physical exercise, except to obtain some advantages from it but who has any right to find fault.</p>
                                            <Link href="/blog-details"><Image src="/assets/images/icons/icon-23.png" alt="Icon" width={14} height={14} priority /><span className="sub-title">Reply</span></Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="comment-form-area">
                                <div className="group-title">
                                    <h2>Leave Your Comments</h2>
                                    <p>Your email address will not be published. Required fields are marked *</p>
                                </div>
                                <div className="form-inner">
                                    <form method="post" action="/blog-details">
                                        <div className="row clearfix">
                                            <div className="col-lg-12 col-md-12 col-sm-12 form-group">
                                                <textarea name="message" placeholder="Comments"></textarea>
                                            </div>
                                            <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                                <input type="text" name="name" placeholder="Name" required />
                                            </div>
                                            <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                                <input type="email" name="email" placeholder="Email" required />
                                            </div>
                                            <div className="col-lg-12 col-md-12 col-sm-12 form-group">
                                                <div className="form-group check-box-three pt_6 pb_8">
                                                    <input className="check" type="checkbox" id="checkbox1" />
                                                    <label htmlFor="checkbox1">Save my name, email &amp; website in this browser for the next time I comment.</label>
                                                </div>
                                            </div>
                                            <div className="col-lg-12 col-md-12 col-sm-12 form-group message-btn">
                                                <button className="theme-btn" type="submit"><span className="text">Post Comment</span><span className="icon"><i className="icon-right"></i></span></button>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                            <div className="post-nav">
                                <div className="post-nav-btn">
                                    <div className="single-btn">
                                        <div className="sub-title"><Image src="/assets/images/icons/icon-24.png" alt="Icon" width={8} height={12} priority /><span>Prev</span></div>
                                        <h6><Link href="/blog-details">Common Causes of Injuries & How <br />to Avoid Them</Link></h6>
                                    </div>
                                    <div className="single-btn align-3">
                                        <div className="sub-title"><span>Next</span><Image src="/assets/images/icons/icon-25.png" alt="Icon" width={8} height={12} priority /></div>
                                        <h6><Link href="/blog-details">Providing Advanced Care for <br />Long-Term Pain Relief.</Link></h6>
                                    </div>
                                </div>
                                <div className="btn-box">
                                    <Link href="/blog"><Image src="/assets/images/icons/icon-26.png" alt="Icon" width={18} height={18} priority /><span>Back to Post</span></Link>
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
            </div>
        </section>

        </Layout>
    )
}
