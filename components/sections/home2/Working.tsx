
import Image from "next/image";

export default function Working() {
  return (
    <>
        <section className="working-section sec-pad-2 bg-color-1 centred">
            <div className="auto-container">
                <div className="sec-title">
                    <span className="sub-title">How It Works</span>
                    <h2>Start with Simple Steps to <br /><span>Better Recovery</span></h2>
                </div>
                <div className="inner-container p_relative">
                    <div className="row">
                        <div className="col-lg-4 col-md-6 col-sm-12 working-block">
                            <div className="working-block-one">
                                <div className="icon-box"><Image src="/assets/images/icons/icon-17.png" alt="Icon" width={32} height={30} priority /></div>
                                <h5>Book Appointment</h5>
                                <p>Schedule your visit easily at a time that suits you.</p>
                                <span className="step-count mt_55 sub-title upper-decore">Step 01</span>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 working-block">
                            <div className="working-block-one">
                                <div className="icon-box"><Image src="/assets/images/icons/icon-17.png" alt="Icon" width={32} height={30} priority /></div>
                                <h5>Treatment Plan</h5>
                                <p>A personalized plan is created based on your recovery goals.</p>
                                <span className="step-count mt_55 sub-title upper-decore">Step 03</span>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 working-block">
                            <div className="working-block-one">
                                <div className="icon-box"><Image src="/assets/images/icons/icon-17.png" alt="Icon" width={32} height={30} priority /></div>
                                <h5>Full Recovery</h5>
                                <p>Achieve long-term relief and return to normal activities.</p>
                                <span className="step-count mt_55 sub-title upper-decore">Step 05</span>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 working-block">
                            <div className="working-block-one">
                                <span className="step-count mb_60 sub-title lower-decore">Step 02</span>
                                <div className="icon-box"><Image src="/assets/images/icons/icon-17.png" alt="Icon" width={32} height={30} priority /></div>
                                <h5>Initial Assessment</h5>
                                <p>Our experts evaluate your condition and understand your needs.</p>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 col-sm-12 working-block">
                            <div className="working-block-one">
                                <span className="step-count mb_60 sub-title lower-decore">Step 04</span>
                                <div className="icon-box"><Image src="/assets/images/icons/icon-17.png" alt="Icon" width={32} height={30} priority /></div>
                                <h5>Therapy Sessions</h5>
                                <p>Start guided treatments to reduce pain and improve movement.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
