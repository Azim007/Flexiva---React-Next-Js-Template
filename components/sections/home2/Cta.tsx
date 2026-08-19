
import Link from "next/link";
import RoundTextScript from "@/components/elements/CircleText";
import VideoModal from "@/components/elements/VideoPopup";

export default function Cta() {
  return (
    <>
        <section className="cta-section">
            <RoundTextScript />
            <div className="outer-container clearfix">
                <div className="video-box" style={{ backgroundImage: "url(/assets/images/background/video-1.jpg)" }}>
                    <div className="circle-box">
                        <span id="curve_text_2" className="curve-text">Posture correction techniques .</span>
                        <div className="video-btn">
                            <VideoModal/>
                        </div>
                    </div>
                </div>
                <div className="content-box">
                    <div className="pattern-layer" style={{ backgroundImage: "url(/assets/images/shape/shape-21.png)" }}></div>
                    <div className="inner-box">
                        <div className="sec-title light">
                            <h2>Move Better. <br /><span>Live Pain Free Life</span></h2>
                        </div>
                        <p>Expert physiotherapy for injuries, chronic pain, sports recovery and neurological conditions — tailored to you.</p>
                        <Link href="/index-2" className="theme-btn light"><span className="text">Watch More Videos</span><span className="icon"><i className="icon-right"></i></span></Link>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
