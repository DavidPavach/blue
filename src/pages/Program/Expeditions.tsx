import { Link } from "@tanstack/react-router";

const Expeditions = () => {
    return (
        <main className="text-lg md:text-xl">
            <iframe
                width="100%"
                height="394"
                src="https://www.youtube.com/embed/thf-lHcIXs8"
                title="Faka&#39;apa&#39;apa: Is swimming with whales in Tonga sustainable"
                className="border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
            />
            <div className="flex flex-col gap-y-5 mt-10">
                <h3 className="font-semibold text-[#4a4a4a] text-2xl uppercase montserrat">Vava’u, kingdom of Tonga</h3>
                <p>The Blue Latitudes Foundation ventured to the island of Vava’u, during the months of the humpback whale migration. The expedition examined the repercussions of localized anthropogenic change in a marine environment and evaluated the sustainability of current ecotourism practices using social and ecological surveys.</p>
                <p>Check out our mini-documentary film linked above, produced alongside Matador Network.</p>
            </div>
            <iframe
                width="100%"
                height="394"
                src="https://www.youtube.com/embed/J0IG8R6ymrI"
                title="Rigs 2 Reefs: Transecting Borneo | Short Film"
                className="border-0 w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
            />
            <div className="flex flex-col gap-y-5 mt-10">
                <h3 className="font-semibold text-[#4a4a4a] text-2xl uppercase montserrat">MABUL, MALAYSIA</h3>
                <p>The Blue Latitudes Foundation completed an expedition to the SeaVentures Dive Rig off the island of Mabul in Malaysia. Our purpose was to research, document, and explore the ecological, economic and social implications of repurposing an oil and gas structure as an ecotourism dive resort. The expedition’s scientific dive team used stereo-video technology to quantify the degree to which the Seaventures Dive Rig contributes to marine species diversity and abundance when compared to the surrounding natural reefs. The findings of this expedition revealed that not all offshore oil and gas platforms are suitable as artificial reefs, and that structural complexity and placement play an integral role in the success of an artificial reef. Our expedition findings are critical as they broaden the dialogue on the potential positive ways to repurpose offshore structures for the benefit of the environment.</p>
                <p>Check out our mini-documentary film linked above, produced alongside Matador Network.</p>
            </div>
            <div className="my-16 border-[#bbb]/60 border-t" />
            <Link to="/program" search={{ page: "projects" }} className="block bg-primary hover:bg-primary/80 mx-auto my-10 px-10 py-5 rounded-[3rem] w-fit font-semibold text-white text-xs md:text-sm xl:text-base uppercase tracking-[1px] montserrat">See More Projects Here</Link>
        </main>
    );
}

export default Expeditions;