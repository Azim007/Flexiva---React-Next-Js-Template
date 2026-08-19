
import Link from "next/link";

export default function Therapy() {
  return (
    <>
        <section className="therapy-section sec-pad-2">
            <div className="auto-container">
                <div className="sec-title centred">
                    <span className="sub-title">Therapy Techniques</span>
                    <h2>Techniques Designed for <br /><span>Faster Pain Relief</span></h2>
                </div>
                <div className="row clearfix">
                    <div className="col-lg-3 col-md-6 col-sm-12 therapy-block">
                        <div className="therapy-block-one">
                            <div className="icon-box"><i className="icon-massage"></i></div>
                            <h5><Link href="/index-2">Manual Therapy</Link></h5>
                            <p>Hands-on treatment using skilled techniques to relieve pain, improve movement, and reduce stiffness.</p>
                            <div className="btn-box">
                                <Link href="/index-2" className="theme-btn style-two"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-12 therapy-block">
                        <div className="therapy-block-one">
                            <div className="icon-box"><i className="icon-pilates"></i></div>
                            <h5><Link href="/index-2">Exercise Therapy</Link></h5>
                            <p>Guided exercises designed to improve strength, flexibility, mobility, and overall body function.</p>
                            <div className="btn-box">
                                <Link href="/index-2" className="theme-btn style-two"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-12 therapy-block">
                        <div className="therapy-block-one">
                            <div className="icon-box"><i className="icon-electrotherapy"></i></div>
                            <h5><Link href="/index-2">Electrotherapy</Link></h5>
                            <p>Uses gentle electrical stimulation to reduce pain, improve circulation, and support faster healing.</p>
                            <div className="btn-box">
                                <Link href="/index-2" className="theme-btn style-two"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-12 therapy-block">
                        <div className="therapy-block-one">
                            <div className="icon-box"><i className="icon-warming-up"></i></div>
                            <h5><Link href="/index-2">Posture Training</Link></h5>
                            <p>Guided techniques and exercises to improve posture, reduce strain, and support better movement.</p>
                            <div className="btn-box">
                                <Link href="/index-2" className="theme-btn style-two"><span className="text">Read More</span><span className="icon"><i className="icon-right"></i></span></Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
