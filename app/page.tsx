
import Layout from "@/components/layout/Layout";
import About from "@/components/sections/home1/About";
import Appointment from "@/components/sections/home1/Appointment";
import Banner from "@/components/sections/home1/Banner";
import Chooseus from "@/components/sections/home1/Chooseus";
import News from "@/components/sections/home1/News";
import Service from "@/components/sections/home1/Service";
import Specialize from "@/components/sections/home1/Specialize";
import Technology from "@/components/sections/home1/Technology";
import Testimonial from "@/components/sections/home1/Testimonial";
export default function Home_One() {

    return (
        <Layout headerStyle={1} footerStyle={1}>
            <Banner/>
            <About/>
            <Service/>
            <Specialize/>
            <Chooseus/>
            <Technology/>
            <Appointment/>
            <News/>
            <Testimonial/>
        </Layout>
    )
}
