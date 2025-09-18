import { useLocation } from "@tanstack/react-router";

//Components
import Nav from "../components/Nav";
import Footer from "../components/Footer";

export type NavProps = { img: string; title: string | React.ReactNode; subtitle?: string; showButton?: boolean, label?: string, route?: string, titleClasses?: string, backgroundClasses?: string };

const map: Record<string, NavProps> = {
    "/about?page=mission": { img: "/oil.jpg", title: "Our Mission", backgroundClasses: "h-[35rem] md:h-[40rem] xl:h-[45rem]" },
    "/about?page=partners": { img: "/partners.webp", title: "Partner" },
    "/about?page=staff": { img: "/staff.webp", title: (<>Staff & <br />Advisory Board</>), titleClasses: "leading-20", backgroundClasses: "h-[36rem]" },
    "/program?page=projects": { img: "/project.jpg", title: "Projects" },
    "/program?page=expeditions": { img: "/expeditions.webp", subtitle: "Our expeditions provide the outreach, education and research to find", title: (<>Solutions for a <br />Healthy Ocean</>), showButton: true, label: "See Our Impact", route: "/program?page=impact" },
    "/program?page=impact": { img: "/impact.webp", title: "Our Impact" },
    "/contact": { img: "/contact.jpg", title: "Contact" },
    "/donate": { img: "/donate.jpg", title: "Donate Today!", backgroundClasses: "h-[35rem] md:h-[40rem] xl:h-[45rem]" },
    "/staff": { img: "/staffPage.webp", title: "Member of the Board" },
};

const HomeLayout = ({ children }: { children: React.ReactNode }) => {

    const loc = useLocation();
    const nav = map[loc.href] ?? map["/staff"];

    return (
        <>
            <Nav {...nav} />
            <div className="mx-auto px-4 py-20 w-full max-w-5xl">{children}</div>
            <Footer />
        </>
    );
};

export default HomeLayout;
