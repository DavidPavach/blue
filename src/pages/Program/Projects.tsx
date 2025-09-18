import { Link } from "@tanstack/react-router";

const Projects = () => {

    return (
        <main className="text-lg md:text-xl">
            <h3 className='mb-8 text-2xl md:text-3xl xl:text-4xl'>Here's just a small sampling of our research and projects.</h3>
            <iframe
                width="100%"
                height="394"
                src="https://www.youtube.com/embed/KTwIYO5LgHY"
                title="Growing New Life From Artificial Reefs // Presented By BuzzFeed & Hyundai"
                className="border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
            />
            <div className="flex flex-col gap-y-5 mt-10">
                <h3 className="font-semibold text-[#4a4a4a] text-2xl uppercase montserrat">California, Rigs to Reefs</h3>
                <p>The Blue Latitudes Foundation has conducted several expeditions to dive the offshore oil and gas platforms off the coast of California. These active platforms are home to thriving reef ecosystems and have been studied for over a decade by major universities throughout the state. In fact, California’s platforms <span className="font-semibold text-foreground/80">“are among the most productive marine fish habitats globally,”</span> according to a study published by the National Academy of Sciences in 2014. <Link to="/faqs" className="font-semibold text-primary">Learn more here.</Link></p>
            </div>
            <div className="my-16 border-[#bbb]/60 border-t" />
            <iframe
                width="100%"
                height="394"
                src="https://www.youtube.com/embed/thf-lHcIXs8"
                title="OIL RIGS SEA STARS"
                className="border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
            />
            <div className="flex flex-col gap-y-5 mt-10">
                <h3 className="font-semibold text-[#4a4a4a] text-2xl uppercase montserrat">SeaStar Research</h3>
                <p>The SeaStar Research Project is a diver-led initiative focused on monitoring sea star populations on California’s offshore oil and gas platforms. Sea stars play a critical role in maintaining healthy benthic ecosystems, but their populations have been decimated by Sea Star Wasting Syndrome (SSWS). Our project aims to investigate the presence and recovery of sea star species on California's offshore oil and gas platforms, and contribute critical data to ongoing efforts to list certain species under the Endangered Species Act.</p>
                <p>In 2024, we completed our inaugural dive and recorded over 200 individual sea stars across California’s offshore platforms. All observational data has been submitted to our data partner, <a href="https://marine.ucsc.edu/" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary">MARINe (Multi-Agency Rocky Intertidal Network).</a></p>
            </div>
            <div className="my-16 border-[#bbb]/60 border-t" />
            <div className="flex flex-col gap-y-5">
                <h3 className="font-semibold text-[#4a4a4a] text-2xl uppercase montserrat">VIrtual Ocean Expedition (VOE)</h3>
                <div className="flex md:flex-row flex-col-reverse justify-between items-start gap-6 mt-4">
                    <div className="w-full md:w-[49%]">
                        <p>
                            VOE is an innovative educational program designed to enhance STEM engagement by
                            bringing ocean exploration directly into learning environments by leveraging immersive
                            technologies, like Virtual Reality and Remotely Operated Vehicles.
                        </p>

                        <div className="mt-4">
                            <p>VOE Kits include:</p>
                            <ul className="space-y-2 mt-4 pl-10 list-disc">
                                <li>VR Headsets equipped with 360° Video Footage and an Educational VR Game</li>
                                <li>Educator + Student Resources</li>
                                <li>In-Person Demonstrations</li>
                                <li>Media Content</li>
                            </ul>
                        </div>
                    </div>

                    <div className="flex justify-center md:justify-end w-full md:w-[49%]">
                        <img src="/virtual.webp" alt="Virtual Ocean Expedition" className="w-auto max-h-[25rem] object-contain" />
                    </div>
                </div>

                <div className="space-y-3">
                    <p>VOE Programs:</p>
                    <p><span className="font-bold">Rigs to Reefs -</span>This program introduces students to the artificial reefs that have formed on the oil and gas platforms off California. Through this program, students will learn how to pilot an ROV, identify species found offshore California, and dive beneath an oil and gas platform.</p>
                    <p><span className="font-bold">Pacific Walrus Research Cruise -</span>This program takes the students “into the field” on a Pacific Walrus research cruise. Through this program, students will learn how scientists identify age and sex of walruses in the field based on lengths of the tusks vs. depth of the snout, and other morphometric characteristics.</p>
                </div>
            </div>
            <div className="my-16 border-[#bbb]/60 border-t" />
            <iframe
                width="100%"
                height="394"
                src="https://www.youtube.com/embed/qENZBbITX_A"
                title="ROV Test in CA"
                className="border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
            />
            <div className="flex flex-col gap-y-5 mt-10">
                <h3 className="font-semibold text-[#4a4a4a] text-2xl uppercase montserrat">ROV Community Science Assessment</h3>
                <p>The Blue Latitudes Foundation is currently utilizing the <a href="https://www.deeptrekker.com/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary">DeepTrekker </a> DTG3 remotely operated vehicle (ROV) as a tool to communicate the value of a healthy ocean to our communities through outreach and educational events. We also use the ROV to survey and explore depths beyond the limitations of recreational divers. Ultimately, this research helps us to better understand the marine environments that thrive in California, on both natural and artificial reefs.</p>
            </div>
            <div className="my-16 border-[#bbb]/60 border-t" />
            <Link to="/program" search={{ page: "expeditions" }} className="block bg-primary hover:bg-primary/80 mx-auto my-10 px-10 py-5 rounded-[3rem] w-fit font-semibold text-white text-xs md:text-sm xl:text-base uppercase tracking-[1px] montserrat">See Expeditions</Link>

        </main>
    );
}

export default Projects;