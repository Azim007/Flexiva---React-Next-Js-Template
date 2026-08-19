

import Image from "next/image";
import Link from "next/link";

export default function Cta() {

  return (
        <section className="cta-style-three">
            <div className="outer-container">
                <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/shape-29.png)" }}></div>
                <figure className="image"><Image src="/assets/images/resource/cta-1.png" alt="Image" width={476} height={345} priority /></figure>
                <div className="auto-container">
                    <div className="content-box">
                        <h2>Because Your Loved Ones <br /><span>Deserve the Best.</span></h2>
                        <p>Trusted care with dignity, respect, and compassion for every individual.</p>
                        <Link href="/appointment" className="theme-btn"><span className="text">Book Care Consultation</span><span className="icon"><i className="icon-right"></i></span></Link>
                    </div>
                </div>
            </div>
        </section>
  );
}
