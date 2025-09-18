import { useState } from 'react';
import { Route } from '@/routes/_home/program';
import { Link } from '@tanstack/react-router';

//Components
import Projects from './Projects';
import Expeditions from './Expeditions';
import Impact from './Impact';

//Icons
import { Minus, Plus } from 'lucide-react';

const Index = () => {

    const { page } = Route.useSearch();
    const [show, setShow] = useState<boolean>(false);
    const links = ["/program?page=projects", "/program?page=expeditions", "/program?page=impact"]

    //Functions
    const toggleShow = () => setShow((prev) => !prev);

    return (
        <main className="flex md:flex-row flex-col gap-10">
            <div className="hidden md:flex flex-col gap-y-2 font-semibold">
                <p className="font-bold text-primary text-base md:text-lg xl:text-xl">Program</p>
                <Link to={links[0]} className={`${page === "projects" ? "opacity-100" : "opacity-50"} uppercase tracking-[1px] montserrat`}>Projects</Link>
                <Link to={links[1]} className={`${page === "expeditions" ? "opacity-100" : "opacity-50"} uppercase tracking-[1px] montserrat`}>Expeditions</Link>
                <Link to={links[2]} className={`${page === "impact" ? "opacity-100" : "opacity-50"} uppercase tracking-[1px] montserrat whitespace-nowrap`}>Our Impact</Link>
            </div>
            <div className='md:hidden flex justify-between'>
                {show &&
                    <div className='flex flex-col gap-y-5'>
                        <p className={`${page === "projects" ? "hidden" : "opacity-80"} uppercase tracking-[1px] montserrat`}>Projects</p>
                        <p className={`${page === "expeditions" ? "hidden" : "opacity-80"} uppercase tracking-[1px] montserrat`}>Expeditions</p>
                        <p className={`${page === "impact" ? "hidden" : "opacity-80"} uppercase tracking-[1px] montserrat whitespace-nowrap`}>Our Impact</p>
                    </div>
                }
                <div className="ml-auto">
                    {show
                        ? <Minus className="size-4 text-foreground/80 cursor-pointer" onClick={toggleShow} />
                        : <Plus className="size-4 text-foreground/80 cursor-pointer" onClick={toggleShow} />
                    }
                </div>
            </div>
            <div>
                {page === "projects" && <Projects />}
                {page === "expeditions" && <Expeditions />}
                {page === "impact" && <Impact />}
            </div>
        </main>
    );
}

export default Index;