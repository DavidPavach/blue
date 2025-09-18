import { useState } from 'react';
import { Route } from '@/routes/_home/about';
import { Link } from '@tanstack/react-router';

//Components
import Mission from './Mission';
import Partners from './Partners';
import Staff from './Staff';

//Icons
import { Plus, Minus } from 'lucide-react';

const Index = () => {

    const { page } = Route.useSearch();
    const [show, setShow] = useState<boolean>(false);
    const links = ["/about?page=mission", "/about?page=partners", "/about?page=staff"]

    //Functions
    const toggleShow = () => setShow((prev) => !prev);

    return (
        <main className="flex md:flex-row flex-col gap-10">
            <div className="hidden md:flex flex-col gap-y-2 font-semibold">
                <p className="font-bold text-primary text-base md:text-lg xl:text-xl">About</p>
                <Link to={links[0]} className={`${page === "mission" ? "opacity-100" : "opacity-50"} uppercase tracking-[1px] montserrat`}>Mission</Link>
                <Link to={links[1]} className={`${page === "partners" ? "opacity-100" : "opacity-50"} uppercase tracking-[1px] montserrat`}>Partners</Link>
                <Link to={links[2]} className={`${page === "staff" ? "opacity-100" : "opacity-50"} uppercase tracking-[1px] montserrat whitespace-nowrap`}>Staff & Advisory Board</Link>
            </div>
            <div className='md:hidden flex justify-between'>
                {show &&
                    <div className='flex flex-col gap-y-5 font-semibold'>
                        <Link to={links[0]}  className={`${page === "mission" ? "hidden" : "opacity-80"} uppercase tracking-[1px] montserrat`}>Mission</Link>
                        <Link to={links[1]} className={`${page === "partners" ? "hidden" : "opacity-80"} uppercase tracking-[1px] montserrat`}>Partners</Link>
                        <Link to={links[2]} className={`${page === "staff" ? "hidden" : "opacity-80"} uppercase tracking-[1px] montserrat whitespace-nowrap`}>Staff & Advisory Board</Link>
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
                {page === "mission" && <Mission />}
                {page === "partners" && <Partners />}
                {page === "staff" && <Staff />}
            </div>
        </main>
    );
}

export default Index;