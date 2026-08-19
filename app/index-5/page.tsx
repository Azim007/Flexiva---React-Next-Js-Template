
import Layout from "@/components/layout/Layout";
import Appointment from "@/components/sections/home1/Appointment";
import Testimonial from "@/components/sections/home1/Testimonial";
import Cause from "@/components/sections/home2/Cause";
import Cta from "@/components/sections/home2/Cta";
import News from "@/components/sections/home2/News";
import About from "@/components/sections/home3/About";
import Banner from "@/components/sections/home5/Banner";
import Chooseus from "@/components/sections/home5/Chooseus";
export default function Home_Five() {

    return (
        <Layout headerStyle={5} footerStyle={5}>
            <Banner/>
            <Chooseus/>
            <Appointment/>
            <About/>
            <Cause/>
            <News/>
            <Cta/>
            <Testimonial/>
        </Layout>
    )
}
