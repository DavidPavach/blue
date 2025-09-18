import { Link } from "@tanstack/react-router";

const Index = () => {
    return (
        <main className="text-lg md:text-xl text-center">
            <h3 className="text-xl md:text-2xl xl:text-3xl">We know that giving maybe the last thing on your
                mind today but remember that people are seriously in pain and most die due to war and hunger.</h3>
            <h3 className="mt-8 text-xl md:text-2xl xl:text-3xl">However, we’re asking you to give back to the activity in oceans by donating to the Blue Latitudes
                Foundation, to give back to nature through humanitarianism and to help us save lives in some
                countries experiencing war. There are so many ways to give and your donation can make a difference
                in our humanitarian and any activities in the oceans and in our world!!</h3>
            <p className='mt-20 font-semibold text-[#4a4a4a] text-2xl uppercase montserrat'>Where will your donation go?</p>
            <div className="flex md:flex-row flex-col md:justify-between md:items-center gap-5 mt-10 pb-10">
                <div className="w-full md:w-[48%]">
                    <img src="/humanitarian1.jpg" alt="Humanitarian" />
                </div>
                <div className="space-y-6 w-full md:w-[48%]">
                    <p className="font-semibold text-sm md:text-base xl:text-lg uppercase montserrat">We donate because, every day, countless
                        families around the world face unimaginable struggles—lack of food, clean water, shelter, and
                        medical care. Many have lost their homes due to conflict, natural disasters, or poverty, and
                        they are depending on the kindness of others to survive.</p>
                    <p className="mx-auto w-[85%] text-left italic">We’ve reached 5 countries, 9 States, 18 communities,
                        and 5,000 families - donate today to help us reach more families in needs!</p>
                    <a className="block bg-primary hover:bg-primary/80 mx-auto px-10 py-2 rounded-[3rem] w-fit font-semibold text-white text-sm uppercase tracking-[1px] montserrat" href="mailto:info@bluelatitudesfoundation.cc?subject=Donation%20Inquiry&body=Hello%2C%0A%0AI would like to donate...">Donate for Humanitarian</a>
                </div>
            </div>
            <div className="flex md:flex-row flex-col md:justify-between md:items-center gap-5 mt-20 pb-10">
                <div className="w-full md:w-[48%]">
                    <iframe
                        width="461"
                        height="259"
                        src="https://www.youtube.com/embed/bwN8XDFuA-c"
                        title="Why we need women in STEM fields?"
                        className="border-0 w-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    />
                </div>
                <div className="space-y-6 lg:space-y-12 w-full md:w-[48%]">
                    <p className="font-semibold text-sm md:text-base xl:text-lg uppercase montserrat">We work to empower women to pursue stem careers</p>
                    <p className="mx-auto w-[90%] text-left italic">We’ve reached 1,000+ women in over 11 countries - donate today to help us reach women around the world!</p>
                    <a className="block bg-primary hover:bg-primary/80 mx-auto px-10 py-2 rounded-[3rem] w-fit font-semibold text-white text-sm uppercase tracking-[1px] montserrat" href="mailto:info@bluelatitudesfoundation.cc?subject=Donation%20Inquiry&body=Hello%2C%0A%0AI would like to donate...">Donate to support women in stem</a>
                </div>
            </div>
            <div className="flex md:flex-row flex-col md:justify-between md:items-center gap-5 mt-20 pb-10">
                <div className="w-full md:w-[48%]">
                    <iframe
                        width="461"
                        height="260"
                        src="https://www.youtube.com/embed/uv-zi73V-bw"
                        title="Blue Latitudes: Creating Conservation Awareness with the help of Microsoft PowerPoint"
                        className="border-0 w-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    />
                </div>
                <div className="space-y-6 lg:space-y-12 w-full md:w-[48%]">
                    <p className="font-semibold text-sm md:text-base xl:text-lg uppercase montserrat">We initiate projects to better understand and protect our oceans</p>
                    <p className="mx-auto w-[90%] text-left italic">We’ve led two research expeditions, which have resulted in award-winning documentary films that tell unique stories about the resiliency of our ocean resources  - donate today to help us shed light on new opportunities for conservation at the intersection of industry and the environment!</p>
                    <a className="block bg-primary hover:bg-primary/80 mx-auto px-10 py-2 rounded-[3rem] w-fit font-semibold text-white text-sm uppercase tracking-[1px] montserrat" href="mailto:info@bluelatitudesfoundation.cc?subject=Donation%20Inquiry&body=Hello%2C%0A%0AI would like to donate...">Donate to Ocean Research</a>
                </div>
            </div>
            <div className="flex md:flex-row flex-col md:justify-between md:items-center gap-5 mt-20 pb-10">
                <div className="w-full md:w-[48%]">
                    <iframe
                        width="461"
                        height="259"
                        src="https://www.youtube.com/embed/qENZBbITX_A"
                        title="ROV Test in CA"
                        className="border-0 w-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    />
                </div>
                <div className="space-y-6 lg:space-y-12 w-full md:w-[48%]">
                    <p className="font-semibold text-sm md:text-base xl:text-lg uppercase montserrat">We work to ensure sustainable fisheries for local communities.</p>
                    <p className="mx-auto w-[90%] text-left italic">We’ve examined 27 offshore oil and gas platforms to understand their value as a fisheries resource - donate today to help us expand our analysis!</p>
                    <a className="block bg-primary hover:bg-primary/80 mx-auto px-10 py-2 rounded-[3rem] w-fit font-semibold text-white text-sm uppercase tracking-[1px] montserrat" href="mailto:info@bluelatitudesfoundation.cc?subject=Donation%20Inquiry&body=Hello%2C%0A%0AI would like to donate...">Donate to Sustainable Fisheries</a>
                </div>
            </div>
            <p className="font-semibold text-sm md:text-base xl:text-lg uppercase montserrat">A check can also be remitted to Blue Latitudes Foundation at:</p>
            <p className="mt-5">PO Box 537</p>
            <p className="mt-8">Laguna Beach, CA 92652</p>
            <h3 className="mt-14 md:mt-20 xl:mt-28 font-semibold text-lg md:text-xl xl:text-2xl uppercase tracking-[1px] montserrat">How else can I support the cause?</h3>
            <div className="gap-10 grid grid-cols-1 md:grid-cols-3 mt-14 md:mt-20 xl:mt-28">
                <div className="flex flex-col gap-y-8">
                    <h3 className="font-semibold text-lg md:text-xl xl:text-2xl text-center tracking-[1px] montserrat">SPREAD THE WORD</h3>
                    <Link to="/contact" className="block bg-primary hover:bg-primary/80 mx-auto px-10 py-5 rounded-[3rem] w-fit font-semibold text-white text-sm uppercase tracking-[1px] montserrat">Get In Touch</Link>
                    <p className="text-lg">Tell your friends and family about conserving our oceans. There's no better way to make an impact than to become an active advocate yourself. Learn how!</p>
                </div>
                <div className="flex flex-col gap-y-8">
                    <h3 className="font-semibold text-lg md:text-xl xl:text-2xl text-center uppercase tracking-[1px] montserrat">Take Action</h3>
                    <a href="https://www.change.org/p/support-the-rigs-to-reefs-program-in-california?recruiter=864857326&utm_source=share_petition&utm_medium=copylink&utm_campaign=share_petition" target="_blank" rel="noopener noreferrer" className="block bg-primary hover:bg-primary/80 mx-auto px-10 py-5 rounded-[3rem] w-fit font-semibold text-white text-sm uppercase tracking-[1px] montserrat">Sign our petition</a>
                    <p className="text-lg">Sign the petition to the California State Senate, to support the Rigs to Reefs decommissioning option in California. Let your voice be heard!</p>
                </div>
                <div className="flex flex-col gap-y-8">
                    <h3 className="font-semibold text-lg md:text-xl xl:text-2xl text-center uppercase tracking-[1px] montserrat">Shop our Store</h3>
                    <Link to="/shop" className="block bg-primary hover:bg-primary/80 mx-auto px-10 py-5 rounded-[3rem] w-fit font-semibold text-white text-sm uppercase tracking-[1px] montserrat">Shop our store</Link>
                    <p className="text-lg">Shop our store to find items you’ll love. All purchases go towards funding the Blue Latitudes Foundation initiatives!</p>
                </div>
            </div>
        </main>
    );
}


export default Index;