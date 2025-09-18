import { Link } from "@tanstack/react-router";

//Components
import HomeNav from "./HomeNav";
import Footer from "@/components/Footer";

const index = () => {
    return (
        <>
            <HomeNav />
            <main className="mx-auto px-4 py-20 w-full max-w-5xl font-medium text-center">
                <h1 className="text-2xl md:text-3xl">We provide humanitarian aid on land and sea while conserving oceans through outreach and research.</h1>
                <p className="mx-auto mt-8 max-w-2xl text-[rgba(0,0,0,.68)] text-lg md:text-xl">Some of the Earth's greatest opportunities for conservation lie at the intersection of industry and the environment. Given the human demand for ocean resources, we aim to broaden the dialogue on traditional ocean conservation practices to find ways to use our oceans without using them up!</p>
                <div className="flex sm:flex-row flex-col sm:justify-between sm:items-center gap-6 mt-20">
                    <img src="/marine.jpg" alt="marine image" className="w-full sm:w-1/2" />
                    <div className="flex flex-col gap-y-6 w-full sm:w-1/2 text-center">
                        <h1 className="text-[#bdbdbd] uppercase tracking-[5px] montserrat">About</h1>

                        <p className="mx-auto max-w-[35ch] text-[15px] text-[rgba(0,0,0,.68)] sm:text-base md:text-lg lg:text-xl xl:text-2xl leading-5 md:leading-7 xl:leading-9">Find out about our organization,  <br /> mission, our methods, and the results of our advocacy.</p>

                        <Link to="/about" search={{ page: "mission" }} className="bg-primary hover:opacity-80 mx-auto px-8 py-3 rounded-[3rem] w-fit font-medium text-[11px] text-white md:text-xs xl:text-sm uppercase duration-300 montserrat">Learn More</Link>
                    </div>
                </div>
                <div className="flex sm:flex-row flex-col-reverse sm:justify-between sm:items-center gap-6 mt-20">
                    <div className="flex flex-col gap-y-6 w-full sm:w-1/2 text-center">
                        <h1 className="text-[#bdbdbd] uppercase tracking-[5px] montserrat">What We Do</h1>

                        <p className="mx-auto max-w-[35ch] text-[15px] text-[rgba(0,0,0,.68)] sm:text-base md:text-lg lg:text-xl xl:text-2xl leading-5 md:leading-7 xl:leading-9">We support and help educate families that are experiencing war through the USA soldiers and we are good in providing relief to families and children impacted, while continuing to support the most families in need and rescue individuals in needs.</p>

                        <Link to="/program" search={{ page: "projects" }} className="bg-primary hover:opacity-80 mx-auto px-8 py-3 rounded-[3rem] w-fit font-medium text-[11px] text-white md:text-xs xl:text-sm uppercase duration-300 montserrat">See Our Projects</Link>
                    </div>
                    <img src="/humanitarian.jpg" alt="humanitarian image" className="w-full sm:w-1/2" />
                </div>
                <div className="flex sm:flex-row flex-col sm:justify-between sm:items-center gap-6 mt-20">
                    <img src="/gas.jpg" alt="petroleum image" className="w-full sm:w-1/2" />
                    <div className="flex flex-col gap-y-6 w-full sm:w-1/2 text-center">
                        <h1 className="text-[#bdbdbd] uppercase tracking-[5px] montserrat">Take Action</h1>

                        <p className="mx-auto max-w-[35ch] text-[15px] text-[rgba(0,0,0,.68)] sm:text-base md:text-lg lg:text-xl xl:text-2xl leading-5 md:leading-7 xl:leading-9">We help to link individuals to oil rigs, employment, and other extras like emergency vacation.</p>

                        <Link to="/donate" className="bg-primary hover:opacity-80 mx-auto px-8 py-3 rounded-[3rem] w-fit font-medium text-[11px] text-white md:text-xs xl:text-sm uppercase duration-300 montserrat">Find Out How</Link>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}

export default index;