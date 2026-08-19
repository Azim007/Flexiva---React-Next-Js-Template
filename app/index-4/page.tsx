
import Layout from "@/components/layout/Layout";
import Faq from "@/components/sections/home4/Faq";
import Pricing from "@/components/sections/home3/Pricing";
import About from "@/components/sections/home4/About";
import Banner from "@/components/sections/home4/Banner";
import Service from "@/components/sections/home4/Service";
import Cause from "@/components/sections/home2/Cause";
import Testimonial from "@/components/sections/home3/Testimonial";
import News from "@/components/sections/home1/News";
import Cta from "@/components/sections/home4/Cta";
export default function Home_Four() {

    return (
        <Layout headerStyle={4} footerStyle={4}>
            <Banner/>
            <Service/>
            <About/>
            <Pricing/>
            <Faq/>
            <Cause/>
            <Testimonial/>
            <News/>
            <Cta/>
        </Layout>
    )
}
