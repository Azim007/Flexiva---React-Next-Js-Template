import Image from "next/image";
import Link from "next/link";

export default function Banner() {
  return (
    <>
        <section className="banner-section">
            <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/banner/banner-1.jpg)" }}></div>
            <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-1.png)" }}></div>
            <div className="outer-container">
                <div className="outer-box">
                    <div className="inner-box">
                        <div className="content-box">
                            <h2>Relieve Pain</h2>
                            <h3>Feel supported through every step of recovery.</h3>
                            <div className="text-box">
                                <p>Personalized rehabilitation programs designed designed to help you to help you live pain-free.designed to help you live pain-free.</p>
                                <Link href="/"><Image src="/assets/images/icons/icon-6.png" alt="Icon" width={14} height={25} priority /></Link>
                            </div>
                            <ul className="rating-list">
                                <li><Image src="/assets/images/icons/icon-7.png" alt="Icon" width={14} height={14} priority /></li>
                                <li><Image src="/assets/images/icons/icon-7.png" alt="Icon" width={14} height={14} priority /></li>
                                <li><Image src="/assets/images/icons/icon-7.png" alt="Icon" width={14} height={14} priority /></li>
                                <li><Image src="/assets/images/icons/icon-7.png" alt="Icon" width={14} height={14} priority /></li>
                                <li><Image src="/assets/images/icons/icon-7.png" alt="Icon" width={14} height={14} priority /></li>
                                <li><h5>Helping 5,000+ patients live pain-free</h5></li>
                            </ul>
                        </div>
                        <div className="inner-content centred">
                            <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-2.png)" }}></div>
                            <div className="icon-box"><Image src="/assets/images/icons/icon-8.png" alt="Icon" width={40} height={40} priority /></div>
                            <h5>Your Healing Schedule Starts Here</h5>
                            <p>Mon-Sat 8 am-7 pm</p>
                            <Link href="/" className="theme-btn"><span className="text">Book Now</span><span className="icon"><i className="icon-right"></i></span></Link>
                        </div>
                    </div>
                </div>
                <div className="lower-content">
                    <ul className="feature-list">
                        <li><Image src="/assets/images/icons/icon-10.png" alt="Icon" width={13} height={14} priority /><span>Walk-In Appointments Welcome</span></li>
                        <li><Image src="/assets/images/icons/icon-10.png" alt="Icon" width={13} height={14} priority /><span>New Patient Exclusive Offer</span></li>
                        <li><Image src="/assets/images/icons/icon-10.png" alt="Icon" width={13} height={14} priority /><span>Insurance Plans Accepted</span></li>
                        <li><Image src="/assets/images/icons/icon-10.png" alt="Icon" width={13} height={14} priority /><span>Convenient Clinic Hours</span></li>
                    </ul>
                </div>
            </div>
        </section>
    </>
  )
}
