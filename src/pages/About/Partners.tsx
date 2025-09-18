import { useState } from "react";

const Partners = () => {

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        organizationName: "",
        comment: "",
    })

    //Functions
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleClick = () => {
        setFormData({ firstName: "", lastName: "", email: "", organizationName: "", comment: "" })
    }


    return (
        <main className="text-lg md:text-xl">
            <h3 className='text-xl md:text-2xl xl:text-3xl'>Our partners have rallied around our vision, with a network of non-profit, for-profit and public interests under the common goal to empower ocean stewards at the intersection of industry and the environment!</h3>
            <div className="my-14 border-[#bbb]/60 border-t" />
            <p className='font-semibold text-[#4a4a4a] text-2xl uppercase montserrat'>Partners</p>
            <div className="gap-x-5 gap-y-10 md:gap-y-15 xL:gap-y-20 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 py-14">

                {/* First Row */}
                <div className="flex justify-center items-center">
                    <img className="h-14 object-contain" src="/scubapro.webp" alt="Scubapro Logo" />
                </div>
                <div className="flex justify-center items-center">
                    <img className="h-14 object-contain" src="/padi.webp" alt="Padi Logo" />
                </div>
                <div className="flex justify-center items-center">
                    <img className="h-14 object-contain" src="/planet.webp" alt="NonprofitPartner Logo" />
                </div>
                <div className="flex justify-center items-center">
                    <img className="h-14 object-contain" src="/rivian.webp" alt="Rivian Logo" />
                </div>

                {/* Second Row */}
                <div className="flex justify-center items-center">
                    <img className="h-24 object-contain" src="/deep.webp" alt="Deep Trekker Logo" />
                </div>
                <div className="flex justify-center items-center">
                    <img className="h-24 object-contain" src="/explorers.webp" alt="The Explorers Logo" />
                </div>
                <div className="flex justify-center items-center">
                    <img className="h-24 object-contain" src="/seakeepers.webp" alt="Seakeepers Logo" />
                </div>
                <div className="flex justify-center items-center">
                    <img className="h-24 object-contain" src="/roux.webp" alt="Roux Institute Logo" />
                </div>

                {/* Third Row */}
                <div className="flex justify-center items-center">
                    <img className="h-14 object-contain" src="/equinor.png" alt="Equinor Logo" />
                </div>
                <div className="flex justify-center items-center">
                    <img className="h-14 object-contain" src="/turkiye.png" alt="Turkiye Logo" />
                </div>
                <div className="flex justify-center items-center">
                    <img className="h-14 object-contain" src="/unicef.png" alt="Unicef Logo" />
                </div>
                <div className="flex justify-center items-center">
                    <img className="h-14 object-contain" src="/world.png" alt="World Health Logo" />
                </div>
            </div>
            <div className="my-14 border-[#bbb]/60 border-t" />
            <section>
                <p className='font-semibold text-[#4a4a4a] text-2xl uppercase montserrat'>Become a Partner</p>
                <p className="mt-4">If you would like to partner with us, fill out the form below and one of our staff members will get back to you.</p>
                <main className="mt-10">
                    <p>Name <span className="font-medium text-foreground/50 text-sm">(required)</span></p>
                    <div className="flex justify-between items-center mt-2 w-full">
                        <div className="flex flex-col gap-y-0.5 w-[49%]">
                            <label htmlFor="firstName" className="text-xs cursor-pointer">First Name</label>
                            <input name="firstName" value={formData.firstName} onChange={handleChange} id="firstName" type="text" className="bg-muted/10 focus:bg-inherit px-2 py-2.5 border border-foreground/40 outline-none duration-300" required />
                        </div>
                        <div className="flex flex-col gap-y-0.5 w-[49%]">
                            <label htmlFor="lastName" className="text-xs cursor-pointer">Last Name</label>
                            <input name="lastName" value={formData.lastName} onChange={handleChange} id="lastName" type="text" className="bg-muted/10 focus:bg-inherit px-2 py-2.5 border border-foreground/40 outline-none duration-300" required />
                        </div>
                    </div>
                    <div className="flex flex-col gap-y-0.5 mt-4">
                        <label htmlFor="email" className="cursor-pointer">Email Address <span className="font-medium text-foreground/50 text-sm">(required)</span></label>
                        <input name="email" value={formData.email} onChange={handleChange} id="email" type="email" className="bg-muted/10 focus:bg-inherit px-2 py-2.5 border border-foreground/40 outline-none duration-300" required />
                    </div>
                    <div className="flex flex-col gap-y-0.5 mt-4">
                        <label htmlFor="organizationName" className="cursor-pointer">Organization Name <span className="font-medium text-foreground/50 text-sm">(required)</span></label>
                        <input name="organizationName" value={formData.organizationName} onChange={handleChange} id="organizationName" type="text" className="bg-muted/10 focus:bg-inherit px-2 py-2.5 border border-foreground/40 outline-none duration-300" required />
                    </div>
                    <div className="flex flex-col gap-y-0.5 mt-4">
                        <label htmlFor="comments" className="cursor-pointer">Comments (Optional)</label>
                        <textarea name="comment" value={formData.comment} onChange={handleChange} id="comments" className="bg-muted/10 focus:bg-inherit px-2 py-2.5 border border-foreground/40 outline-none h-24 duration-300 resize-none" required />
                    </div>
                    <button onClick={handleClick} className="bg-primary hover:bg-primary/80 mx-auto my-4 px-14 py-5 rounded-[3rem] font-semibold text-white text-xs md:text-sm xl:text-base uppercase tracking-[1px] cursor-pointer montserrat">Submit</button>
                </main>
            </section>
        </main>
    );
}

export default Partners;