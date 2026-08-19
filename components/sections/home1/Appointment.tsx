'use client'
import { logger } from "@/lib/logger";
import Image from "next/image";
import Link from "next/link";
import CustomSelect from "@/components/elements/CustomSelect";

export default function Appointment() {

    const options = [
        { value: "0", label: "Pain & Recovery" },
        { value: "1", label: "Movement & Therapy" },
        { value: "2", label: "Injury & Sports Care" },
        { value: "3", label: "Spine & Posture" },
        { value: "4", label: "Electrotherapy Treatment" },
    ];

    const handleSelectChange = (value: string) => {
        logger.log("Selected value:", value);
    };

  return (
    <>
        <section className="appointment-section pb_120">
            <div className="bg-image" style={{ backgroundImage: "url(/assets/images/background/appointment-1.jpg)" }}></div>
            <div className="auto-container">
                <div className="inner-container">
                    <div className="form-column centred">
                        <div className="bg-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-10.png)" }}></div>
                        <div className="inner-box">
                            <div className="icon-box"><i className="icon-appointment"></i></div>
                            <div className="sec-title light">
                                <span className="sub-title">Plan Your Visit</span>
                                <h2>Schedule Your <span>Consultation Now</span></h2>
                            </div>
                            <p>Complimentary Assessment for New Patients.</p>
                            <form action="/" method="post">
                                <div className="row clearfix">
                                    <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                        <div className="form-group">
                                            <input type="text" name="name" placeholder="Your Name" required />
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                        <div className="form-group">
                                            <input type="text" name="phone" placeholder="Ph" required />
                                        </div>
                                    </div>
                                    <div className="col-lg-12 col-md-12 col-sm-12 single-column">
                                        <div className="form-group">
                                            <input type="email" name="email" placeholder="Email Address" required />
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                        <div className="form-group">
                                            <div className="select-box">
                                                <CustomSelect options={options} placeholder="Select Service" onChange={handleSelectChange} />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                        <div className="form-group">
                                            <div className="icon"><Image src="/assets/images/icons/icon-14.png" alt="Icon" width={14} height={14} priority /></div>
                                           <input type="text" name="date" placeholder="dd-mm-yyyy" id="datepicker" />
                                        </div>
                                    </div>
                                    <div className="col-lg-12 col-md-12 col-sm-12 single-column">
                                        <div className="message-btn pt_20">
                                            <button type="submit" className="theme-btn light"><span className="text">Book a Seesion</span><span className="icon"><i className="icon-right"></i></span></button>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                    <div className="feature-column">
                        <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-11.png)" }}></div>
                        <ul className="feature-list clearfix">
                            <li><div className="icon"><i className="icon-check-mark"></i></div><span>Same-Day Appointments Available</span></li>
                            <li><div className="icon"><i className="icon-check-mark"></i></div><span>New Patient Special Offer</span></li>
                            <li><div className="icon"><i className="icon-check-mark"></i></div><span>Insurance Plans Accepted</span></li>
                            <li className="support-box">
                                <div className="icon-box"><i className="icon-phone-call"></i></div>
                                <div className="text">
                                    <span className="sub-title">Call Us</span>
                                    <h6><Link href="tel:80045678901">+800 45 6789 01</Link></h6>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
