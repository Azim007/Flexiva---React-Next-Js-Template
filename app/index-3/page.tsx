
import Layout from "@/components/layout/Layout";
import Chooseus from "@/components/sections/home3/Chooseus";
import About from "@/components/sections/home3/About";
import Banner from "@/components/sections/home3/Banner";
import Highlight from "@/components/sections/home3/Highlight";
import Service from "@/components/sections/home3/Service";
import Weare from "@/components/sections/home3/Weare";
import Pricing from "@/components/sections/home3/Pricing";
import Team from "@/components/sections/home3/Team";
import Testimonial from "@/components/sections/home3/Testimonial";
import News from "@/components/sections/home3/News";
import Cta from "@/components/sections/home3/Cta";
export default function Home_Three() {

    return (
        <Layout headerStyle={3} footerStyle={3}>
            <Banner/>
            <Highlight/>
            <About/>
            <Service/>
            <Weare/>
            <Chooseus/>
            <Pricing/>
            <Team/>
            <Testimonial/>
            <News/>
            <Cta/>
        </Layout>
    )
}
