import Link from "next/link"
import Layout from "@/components/layout/Layout";
export default function Error_Page() {

    return (
        <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="404" breadcrumbTitleTwo="About" breadcrumbTitleThree="404">
            <section className="error-section centred pt_110 pb_120">
                <div className="pattern" style={{ backgroundImage: "url(/assets/images/shape/shape-47.png)" }}></div>
                <div className="auto-container">
                    <div className="content-box p_relative d_block">
                        <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-54.png)" }}></div>
                        <h1>404</h1>
                        <h2>Page Not Found</h2>
                        <p>Try refining your search or use the navigation below to <br />return to the main home page.</p>
                        <Link href="/" className="theme-btn"><span>Back to Home</span><i className="flaticon-arrow"></i></Link>
                    </div>
                </div>
                <div className="scroll-text">
                    <div className="text-inner">
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                        <h4>Page Not Found</h4>
                    </div>
                </div>
            </section>
        </Layout>
    )
}
