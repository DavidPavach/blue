import { Link } from "@tanstack/react-router";

const Staff = () => {

    const STAFF_DATA = [
        { name: "Amber Sparks", image: '/amber.webp', position: "Co-President", link: "/staff?name=amber" },
        { name: "Emily Hazelwood", image: '/emily.webp', position: "Co-President", link: "/staff?name=emily" },
        { name: "Kevin Callahan", image: '/kevin.webp', position: "Vice President", link: "/staff?name=kevin" },
        { name: "Tom Welsh", image: '/tom.webp', position: "Treasurer", link: "/staff?name=tom" },
        { name: "Ami Everett", image: '/ami.webp', position: "Secretary", link: "/about?page=staff" },
        { name: "James Wiseman", image: '/james.webp', position: "Member of the Board", link: "/staff?name=james" },
        { name: "Mary G. Jameson", image: '/mary.webp', position: "Member of the Board", link: "/staff?name=mary" },
        { name: "Andrew Davis", image: '/andrew.webp', position: "Member of the Board", link: "/staff?name=andrew" },
        { name: "Michelle Parker", image: '/staff.jpg', position: "Board Representative", link: "/staff?name=michelle" },
    ]

    return (
        <main>
            <p className='font-semibold text-[#4a4a4a] text-2xl uppercase montserrat'>Board of Directors</p>
            <main className="gap-5 xl:gap-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-10">
                {STAFF_DATA.map((staff) => (
                    <section key={staff.name} className="flex flex-col gap-y-2">
                        <div className="relative size-fit">
                            <img src={staff.image} alt="Amber Sparks Img" />
                            <div className="bottom-0 left-2 absolute bg-white px-1 py-0.5 font-bold text-black uppercase montserrat">
                                {staff.name}
                            </div>
                        </div>
                        <p className="font-bold text-sm">{staff.position}</p>
                        <Link to={staff.link} className="block bg-primary hover:bg-primary/80 px-6 py-2.5 rounded-[3rem] w-fit font-semibold text-white text-xs md:text-sm uppercase tracking-[1px] montserrat">View Bio</Link>
                    </section>
                ))}
            </main>
        </main>
    );
}

export default Staff;