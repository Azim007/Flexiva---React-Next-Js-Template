
import Link from "next/link";

export default function Cta() {

  return (
    <>
        <section className="cta-style-two sec-pad-3 bg-color-1 centred">
            <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/shape-28.png)" }}></div>
            <div className="auto-container">
                <div className="content-box">
                    <div className="icon-box"><i className="icon-location"></i></div>
                    <span className="sub-title mb_12">Get in touch</span>
                    <h2>Visit us. <br /><span>We&apos;re here to help.</span></h2>
                    <p>34 Sunset Blvd, Los Angeles, CA 90015.</p>
                    <div className="support-box">
                        <h6><span className="sub-title">Support:</span><Link href="tel:80045678901">+800 45 6789 01</Link></h6>
                        <div className="icon"><i className="icon-phone-call"></i></div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
