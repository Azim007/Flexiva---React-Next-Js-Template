
import Layout from "@/components/layout/Layout";
import About from "@/components/sections/home2/About";
import Banner from "@/components/sections/home2/Banner";
import Cause from "@/components/sections/home2/Cause";
import Cta from "@/components/sections/home2/Cta";
import Faq from "@/components/sections/home2/Faq";
import Funfact from "@/components/sections/home2/Funfact";
import Info from "@/components/sections/home2/Info";
import News from "@/components/sections/home2/News";
import Service from "@/components/sections/home2/Service";
import Testimonial from "@/components/sections/home2/Testimonial";
import Therapy from "@/components/sections/home2/Therapy";
import Working from "@/components/sections/home2/Working";
export default function Home_Two() {

    return (
        <Layout headerStyle={2} footerStyle={2}>
            <Banner/>
            <Therapy/>
            <About/>
            <Funfact/>
            <Service/>
            <Working/>
            <Info/>
            <Faq/>
            <Cause/>
            <Testimonial/>
            <Cta/>
            <News/>
        </Layout>
    )
}
