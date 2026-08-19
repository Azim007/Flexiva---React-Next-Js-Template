

import Image from "next/image";
import Link from "next/link";

export default function Technology() {

  return (
    <>
        <section className="technology-section sec-pad">
            <div className="auto-container">
                <div className="sec-title centred">
                    <span className="sub-title">Technology & Equipment</span>
                    <h2>Innovative Rehab <span>Technology</span></h2>
                </div>
                <div className="inner-container">
                    <div className="row clearfix">
                        <div className="col-lg-6 col-md-12 col-sm-12 technology-block">
                            <div className="technology-block-one">
                                <div className="border-right"></div>
                                <div className="title-box">
                                    <h5><Link href="/index-2">Digital Posture Analysis</Link></h5>
                                    <span className="count-text">01</span>
                                </div>
                                <div className="inner-box">
                                    <div className="text-box">
                                        <div className="icon-box"><Image src="/assets/images/icons/icon-13.png" alt="Icon" width={19} height={37} priority /></div>
                                        <p>Advanced tools to assess body alignment and identify the root cause of pain.</p>
                                        <div className="btn-box">
                                            <Link href="/index-2" className="theme-btn"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                                        </div>
                                    </div>
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/technology-1.jpg" alt="Image" width={220} height={240} priority /></figure>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12 technology-block">
                            <div className="technology-block-one">
                                <div className="title-box">
                                    <h5><Link href="/index-2">Electrotherapy Equipment</Link></h5>
                                    <span className="count-text">02</span>
                                </div>
                                <div className="inner-box">
                                    <div className="text-box">
                                        <div className="icon-box"><Image src="/assets/images/icons/icon-13.png" alt="Icon" width={19} height={37} priority /></div>
                                        <p>Uses gentle electrical pulses to reduce pain and support faster healing.</p>
                                        <div className="btn-box">
                                            <Link href="/index-2" className="theme-btn"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                                        </div>
                                    </div>
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/technology-2.jpg" alt="Image" width={220} height={240} priority /></figure>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12 technology-block">
                            <div className="technology-block-one">
                                <div className="border-right"></div>
                                <div className="title-box">
                                    <h5><Link href="/index-2">Therapeutic Exercise Systems</Link></h5>
                                    <span className="count-text">03</span>
                                </div>
                                <div className="inner-box">
                                    <div className="text-box">
                                        <div className="icon-box"><Image src="/assets/images/icons/icon-13.png" alt="Icon" width={19} height={37} priority /></div>
                                        <p>Guided exercise equipment that improves strength, flexibility, and overall movement.</p>
                                        <div className="btn-box">
                                            <Link href="/index-2" className="theme-btn"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                                        </div>
                                    </div>
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/technology-3.jpg" alt="Image" width={220} height={240} priority /></figure>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12 technology-block">
                            <div className="technology-block-one">
                                <div className="title-box">
                                    <h5><Link href="/index-2">Manual Therapy Tools</Link></h5>
                                    <span className="count-text">04</span>
                                </div>
                                <div className="inner-box">
                                    <div className="text-box">
                                        <div className="icon-box"><Image src="/assets/images/icons/icon-13.png" alt="Icon" width={19} height={37} priority /></div>
                                        <p>Hands-on tools that help relieve pain, reduce stiffness & improve  mobility.</p>
                                        <div className="btn-box">
                                            <Link href="/index-2" className="theme-btn"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                                        </div>
                                    </div>
                                    <div className="image-box">
                                        <figure className="image"><Image src="/assets/images/resource/technology-4.jpg" alt="Image" width={220} height={240} priority /></figure>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
