
import Link from "next/link";

export default function Info() {
  return (
    <>
        <section className="info-section">
            <div className="bg-color-1 bg-color"></div>
            <div className="auto-container">
                <div className="inner-box">
                    <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-15.png)" }}></div>
                    <div className="single-info">
                        <div className="icon-box"><i className="icon-mail"></i></div>
                        <div className="text-box">
                            <h6>Mail us</h6>
                            <p><Link href="mailto:helpteam@example.com">helpteam@example.com</Link></p>
                            <div className="link"><a href="mailto:helpteam@example.com"><span className="sub-title">Send Mail</span><i className="icon-right"></i></a></div>
                        </div>
                    </div>
                    <div className="info-text centred">
                        <h4>Heal Faster...  <br /><span>with a Clear Guided Process.</span></h4>
                        <div className="link">
                            <Link href="/index-2"><span className="sub-title">Book Appointment</span><i className="icon-right"></i></Link>
                        </div>
                    </div>
                    <div className="single-info">
                        <div className="icon-box"><i className="icon-phone-call"></i></div>
                        <div className="text-box">
                            <h6>Call us</h6>
                            <p><Link href="tel:8004567890102">+800 45 6789 01 &amp; 02</Link></p>
                            <div className="link"><Link href="tel:8004567890102"><span className="sub-title">Get Call Back</span><i className="icon-right"></i></Link></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
