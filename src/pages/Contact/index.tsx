import { useState } from "react";

//Icons
import { ChevronDown } from "lucide-react";

const Index = () => {

    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        subject: "",
        message: "",
    })

    const OPTIONS = ["Volunteer Opportunities", "Internships", "Media Request"];

    //Functions
    const toggleOpen = () => setIsOpen((prev) => !prev);

    const handleSelection = (option: string) => setSelectedOption(option);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleClick = () => {
        setFormData({ firstName: "", lastName: "", email: "", subject: "", message: "" })
    }

    return (
        <main className="text-lg md:text-xl">
            <h3 className='mt-8 mb-16 font-semibold text-[#4a4a4a] text-2xl uppercase montserrat'>We’d Love to hear from you</h3>
            <p>Please fill out the form below and one of our staff members will get back to you.</p>
            <section className="mt-10">
                <div onClick={toggleOpen} className={`${isOpen ? "bg-white" : "bg-muted/10"} relative flex justify-between items-center text-foreground px-4 py-2.5 border border-foreground/40 duration-300 cursor-pointer`}>
                    <p>{!selectedOption ? "Select an Option" : selectedOption}</p>
                    <ChevronDown className={`size-5 md:size-6 xl:size-7 transition-transform duration-200 ${isOpen ? "rotate-180" : "rotate-0"}`} />
                    {isOpen && <div className="top-12 left-0 z-[5] absolute space-y-2 bg-white border border-foreground/40 w-full">
                        {OPTIONS.map((option) => (
                            <p className="hover:bg-blue-600 p-2 hover:text-white duration-300" onClick={() => handleSelection(option)}>{option}</p>
                        ))}
                    </div>}
                </div>
                <p className="mt-4">Name <span className="font-medium text-foreground/50 text-sm">(required)</span></p>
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
                    <label htmlFor="email" className="cursor-pointer">Email <span className="font-medium text-foreground/50 text-sm">(required)</span></label>
                    <input name="email" value={formData.email} onChange={handleChange} id="email" type="email" className="bg-muted/10 focus:bg-inherit px-2 py-2.5 border border-foreground/40 outline-none duration-300" required />
                </div>
                <div className="flex flex-col gap-y-0.5 mt-4">
                    <label htmlFor="subject" className="cursor-pointer">Subject <span className="font-medium text-foreground/50 text-sm">(required)</span></label>
                    <input name="subject" value={formData.subject} onChange={handleChange} id="subject" type="text" className="bg-muted/10 focus:bg-inherit px-2 py-2.5 border border-foreground/40 outline-none duration-300" required />
                </div>
                <div className="flex flex-col gap-y-0.5 mt-4">
                    <label htmlFor="message" className="cursor-pointer">Message <span className="font-medium text-foreground/50 text-sm">(required)</span></label>
                    <textarea name="message" value={formData.message} onChange={handleChange} id="message" className="bg-muted/10 focus:bg-inherit px-2 py-2.5 border border-foreground/40 outline-none h-24 duration-300 resize-none" required />
                </div>
                <button onClick={handleClick} className="bg-primary hover:bg-primary/80 mx-auto my-4 px-14 py-5 rounded-[3rem] font-semibold text-white text-xs md:text-sm xl:text-base uppercase tracking-[1px] cursor-pointer montserrat">Submit</button>

                <div className="mt-10 text-center">
                    <h2 className='mb-4 font-semibold text-[#4a4a4a] text-2xl uppercase montserrat'>Having issues? Email us</h2>
                    <a className="block hover:font-medium text-primary hover:text-black duration-300" href="mailto:info@bluelatitudesfoundation.cc?subject=Donation%20Inquiry&body=Hello%2C%0A%0AI would like to make some inquiry concerning...">
                        Info@bluelatitudesfoundation.cc
                    </a>
                    <a className="block hover:font-medium text-primary hover:text-black duration-300" href="mailto:michelle.parker@bluelatitudesfoundation.cc?subject=Donation%20Inquiry&body=Hello%2C%0A%0AI would like to make some inquiry concerning...">
                        Michelle.parker@bluelatitudesfoundation.cc
                    </a>
                    <a className="block hover:font-medium text-primary hover:text-black duration-300" href="mailto:khadija.ahmed@bluelatitudesfoundation.cc?subject=Donation%20Inquiry&body=Hello%2C%0A%0AI would like to make some inquiry concerning...">
                        Khadija.Ahmed@bluelatitudesfoundation.cc
                    </a>
                </div>
            </section>
        </main>
    );
}

export default Index;