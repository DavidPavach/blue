import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from 'framer-motion';

//Icons
import { TextAlignJustify, X, Plus, Minus } from "lucide-react";

const HomeNav = () => {


    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [isHovered, setIsHovered] = useState<string>("");
    const [current, setCurrent] = useState<number>(0);

    //For the Slide
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => {
                let nextIndex = prev;
                while (nextIndex === prev) {
                    nextIndex = Math.floor(Math.random() * 18);
                }
                return nextIndex;
            });
        }, 5000);

        return () => clearInterval(interval);
    }, []);


    //Variants
    const dropdownVariants = {
        hidden: { opacity: 0, y: -10, scale: 0.95 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.2, ease: 'easeOut' as const } },
        exit: { opacity: 0, y: -10, scale: 0.95, transition: { duration: 0.15, ease: 'easeIn' as const } },
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.2, ease: 'easeOut' as const } },
    };

    const sidebarVariants = {
        hidden: { x: "260px" },
        enter: { x: 0, transition: { type: "tween" as const, ease: "easeOut" as const, duration: 0.2 } },
        exit: { x: "260px", transition: { type: "tween" as const, ease: "easeIn" as const, duration: 0.25 } },
    };

    const popVariants = {
        hidden: { opacity: 0, scale: 0.9, rotate: -10 },
        visible: { opacity: 1, scale: 1, rotate: 0, transition: { type: "spring" as const, stiffness: 500, damping: 30 } },
        exit: { opacity: 0, scale: 0.95, rotate: 8, transition: { duration: 0.12 } },
    };

    //Functions
    const toggleOpen = () => setIsOpen((prev) => !prev);

    const getMenu = () => {
        switch (isHovered) {
            case 'about':
                return [
                    { label: 'MISSION', path: '/about?page=mission' },
                    { label: 'PARTNERS', path: '/about?page=partners' },
                    { label: 'STAFF & ADVISORY BOARD', path: '/about?page=staff' },
                ];
            case 'program':
                return [
                    { label: 'PROJECTS', path: '/program?page=projects' },
                    { label: 'EXPEDITIONS', path: '/program?page=expeditions' },
                    { label: 'OUR IMPACT', path: '/program?page=impact' },
                ]
            case 'shop':
                return [
                    { label: 'SHOP', path: '/shop' },
                ]
            default:
                return [];
        }
    }

    return (
        <main className={`relative w-full h-[35rem] md:h-[40rem] xl:h-[45rem] bg-center`}>
            <AnimatePresence mode="wait">
                <motion.img key={current} src={`/slide${current}.jpg`} alt={`Slide ${current + 1}`} initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100 }} transition={{ duration: 0.8 }} className="absolute inset-0 w-full h-full object-cover"
                />
            </AnimatePresence>
            <nav className="absolute inset-0 bg-black/70 p-4 md:p-5">
                <div className="flex justify-between items-center font-semibold text-white uppercase tracking-[2px] montserrat">
                    <Link to="/" className="z-[5] relative text-base md:text-lg xl:text-xl">
                        <h1>Blue Latitudes</h1>
                        <h1 className="-mt-2">Foundation</h1>
                    </Link>
                    {!isOpen && <TextAlignJustify onClick={toggleOpen} className="md:hidden size-7 cursor-pointer" />}
                    <div className="hidden md:flex md:items-center gap-x-5 text-[13px]">
                        <div className="z-40 relative cursor-pointer" onMouseEnter={() => setIsHovered("about")} onMouseLeave={() => setIsHovered("")}>
                            About
                            <AnimatePresence>
                                {isHovered === "about" && (
                                    <motion.div variants={dropdownVariants} initial="hidden" animate="visible" exit="exit" className="top-full -left-4 z-50 absolute flex flex-col gap-y-3 bg-[#212121] shadow-xl mt-2 p-4 overflow-hidden">
                                        <div>
                                            {getMenu().map((item, index) => (
                                                <motion.div key={item.path} variants={itemVariants} initial="hidden" animate="visible" transition={{ delay: index * 0.05 }}>
                                                    <Link to={item.path} className={`${index === 0 ? "" : "mt-2"} block text-white/80 hover:text-white whitespace-nowrap transition-colors duration-300`}>
                                                        {item.label}
                                                    </Link>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                        <div className="z-40 relative cursor-pointer" onMouseEnter={() => setIsHovered("program")} onMouseLeave={() => setIsHovered("")}>
                            Program
                            <AnimatePresence>
                                {isHovered === "program" && (
                                    <motion.div variants={dropdownVariants} initial="hidden" animate="visible" exit="exit" className="top-full -left-4 z-50 absolute flex flex-col gap-y-3 bg-[#212121] shadow-xl mt-2 p-4 overflow-hidden">
                                        <div>
                                            {getMenu().map((item, index) => (
                                                <motion.div key={item.path} variants={itemVariants} initial="hidden" animate="visible" transition={{ delay: index * 0.05 }}>
                                                    <Link to={item.path} className={`${index === 0 ? "" : "mt-2"} block text-white/80 hover:text-white whitespace-nowrap transition-colors duration-300`}>
                                                        {item.label}
                                                    </Link>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                        <div className="z-40 relative cursor-pointer" onMouseEnter={() => setIsHovered("shop")} onMouseLeave={() => setIsHovered("")}>
                            Shop
                            <AnimatePresence>
                                {isHovered === "shop" && (
                                    <motion.div variants={dropdownVariants} initial="hidden" animate="visible" exit="exit" className="top-full -left-4 z-50 absolute flex flex-col gap-y-3 bg-[#212121] shadow-xl mt-2 p-4 overflow-hidden">
                                        <div>
                                            {getMenu().map((item, index) => (
                                                <motion.div key={item.path} variants={itemVariants} initial="hidden" animate="visible" transition={{ delay: index * 0.05 }}>
                                                    <Link to={item.path} className={`${index === 0 ? "" : "mt-2"} block text-white/80 hover:text-white whitespace-nowrap transition-colors duration-300`}>
                                                        {item.label}
                                                    </Link>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                        <Link to="/contact" className="z-10 relative">Contact</Link>
                        <Link to="/donate" className="hover:bg-white px-4 py-2.5 border-2 border-white rounded-[3rem] hover:text-black duration-300">Donate</Link>
                    </div>
                </div>
                {isOpen &&
                    <main className="md:hidden relative font-semibold text-white uppercase tracking-[2px] montserrat">
                        <motion.button aria-label="close" initial="hidden" animate={isOpen ? "visible" : "hidden"} exit="exit" variants={popVariants} onClick={toggleOpen} className="top-4 right-[265px] z-50 fixed cursor-pointer">
                            <X className="bg-[#272727] hover:bg-red-600 p-1 size-7 duration-300" />
                        </motion.button>
                        <AnimatePresence>
                            <motion.div key="panel" initial="hidden" animate="enter" exit="exit" variants={sidebarVariants} className="top-0 right-0 z-50 fixed flex flex-col gap-y-5 bg-[#212121] p-8 w-[260px] h-dvh">
                                <main>
                                    <div onClick={() => setIsHovered((prev: string) => (prev === "about" ? "" : "about"))} className="flex items-center gap-x-2">
                                        {isHovered !== "about" ? <Plus className="size-4 cursor-pointer" /> : <Minus className="size-4 cursor-pointer" />}
                                        ABOUT
                                    </div>
                                    {isHovered === "about" &&
                                        <div className="my-4 mt-2 ml-6">
                                            {getMenu().map((item, index) => (
                                                <motion.div key={item.path} variants={itemVariants} initial="hidden" animate="visible" transition={{ delay: index * 0.05 }}>
                                                    <Link to={item.path} className={`mt-4 block text-white/80 hover:text-white transition-colors duration-300`}>
                                                        {item.label}
                                                    </Link>
                                                </motion.div>
                                            ))}
                                        </div>
                                    }
                                </main>
                                <main>
                                    <div onClick={() => setIsHovered((prev: string) => (prev === "program" ? "" : "program"))} className="flex items-center gap-x-2">
                                        {isHovered !== "program" ? <Plus className="size-4 cursor-pointer" /> : <Minus className="size-4 cursor-pointer" />}
                                        PROGRAM
                                    </div>
                                    {isHovered === "program" &&
                                        <div className="my-4 mt-2 ml-6">
                                            {getMenu().map((item, index) => (
                                                <motion.div key={item.path} variants={itemVariants} initial="hidden" animate="visible" transition={{ delay: index * 0.05 }}>
                                                    <Link to={item.path} className={`mt-4 block text-white/80 hover:text-white transition-colors duration-300`}>
                                                        {item.label}
                                                    </Link>
                                                </motion.div>
                                            ))}
                                        </div>
                                    }
                                </main>
                                <main>
                                    <div onClick={() => setIsHovered((prev: string) => (prev === "shop" ? "" : "shop"))} className="flex items-center gap-x-2">
                                        {isHovered !== "shop" ? <Plus className="size-4 cursor-pointer" /> : <Minus className="size-4 cursor-pointer" />}
                                        SHOP
                                    </div>
                                    {isHovered === "shop" &&
                                        <div className="my-4 mt-2 ml-6">
                                            {getMenu().map((item, index) => (
                                                <motion.div key={item.path} variants={itemVariants} initial="hidden" animate="visible" transition={{ delay: index * 0.05 }}>
                                                    <Link to={item.path} className={`mt-4 block text-white/80 hover:text-white transition-colors duration-300`}>
                                                        {item.label}
                                                    </Link>
                                                </motion.div>
                                            ))}
                                        </div>
                                    }
                                </main>
                                <Link to="/contact">Contact</Link>
                                <Link to="/donate" className="hover:bg-white px-4 py-2.5 border-2 border-white rounded-[3rem] w-fit hover:text-black duration-300">Donate</Link>
                            </motion.div>
                        </AnimatePresence>
                    </main>
                }
            </nav>
            <div className="relative flex flex-col justify-center items-center gap-y-3 md:gap-y-5 xl:gap-y-7 mx-auto w-4/5 h-full text-white text-center">
                <h3 className="font-semibold text-base md:text-lg xl:text-xl italic tracking-[1px]">Humanitarian/Ocean Stewardship</h3>
                <h1 className={`font-bold text-3xl sm:text-4xl md:text-5xl xl:text-6xl uppercase tracking-[2px] montserrat`}>Starts with you</h1>
                <Link to="/donate" className="bg-primary hover:bg-primary/50 px-10 py-4 rounded-[3rem] font-bold text-white text-sm md:text-base xl:text-lg uppercase tracking-[2px] montserrat">Donate</Link>
            </div>
        </main >
    );
}

export default HomeNav;
