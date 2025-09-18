import { Link } from "@tanstack/react-router";

//Icons
import { Quote } from "lucide-react";

const Mission = () => {
    return (
        <main className="text-lg md:text-xl">
            <h3 className='text-2xl md:text-3xl xl:text-4xl'>Founded in 2018, The Blue Latitudes Foundation is a 501(c)(3) non-profit organized exclusively for charitable,  International Rescue Committee, community employment, individual empowerment, educational, and scientific purposes.</h3>
            <p className='mt-20 font-semibold text-[#4a4a4a] text-2xl uppercase montserrat'>Our Mission</p>
            <p className="mt-4 text-foreground/90">We are US-based non-governmental organizations that elevate the traditional concept of ocean stewardship by uniting government, industry and the community to work together to conserve our oceans! In doing so, this foundation strives to explore innovative solutions to traditional marine conservation challenges, we also respond to the world's worst humanitarian crises and help people affected by humanitarian crises to survive and rebuild their lives, we are also international humanitarian agency delivering emergency relief and supporting long-term international development projects with individuals,  private companies and government.</p>
            <div className="mt-14 border-[#bbb]/60 border-t" />
            <div className="flex flex-col gap-y-5 md:gap-y-7 xl:gap-y-10 mt-10 text-center">
                <Quote className="mx-auto size-7 text-[#bbb]" />
                <p className="font-medium text-neutral-800">The future of ocean conservation is no longer us against them, we need to find opportunities to work together to conserve our oceans</p>
                <p className="opacity-60 font-semibold">— Amber & Emily, Co-Presidents</p>
            </div>
            <div className="mt-14 border-[#bbb]/60 border-t" />
            <Link to="/program" search={{ page: "impact" }} className="block bg-primary hover:bg-primary/80 mx-auto my-10 px-10 py-5 rounded-[3rem] w-fit font-semibold text-white text-xs md:text-sm xl:text-base uppercase tracking-[1px] montserrat">Learn More</Link>
        </main>
    );
}

export default Mission;