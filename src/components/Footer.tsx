import { useState } from "react";

const Footer = () => {

    const [email, setEmail] = useState<string>("");

    return (
        <main>
            <section className="bg-muted/20 p-5">
                <div className="flex flex-col justify-center items-center gap-y-5 my-14 font-semibold text-black/70">
                    <h1 className="text-3xl uppercase tracking-[2px] montserrat">Subscribe</h1>
                    <p className="text-[15px] text-center">Sign up with your email address to receive news and updates.</p>
                    <div className="flex sm:flex-row flex-col items-center gap-x-3 gap-y-5">
                        <input onChange={(e) => setEmail(e.target.value)} type="email" className="bg-white px-4 py-3 border border-muted outline-none w-60 text-[15px]" placeholder="Email Address" />
                        <a href={`mailto:info@bluelatitudesfoundation.cc?subject=Email%20Subscription%20Request&body=Hello%2C%0A%0AI would like to subscribe to your newsletter, my email is ${email}...`} className="block bg-black hover:bg-[#272727] px-10 py-3 rounded-[3rem] w-fit text-white text-base cursor-pointer">SIGN UP</a>
                    </div>
                </div>
            </section>
            <section className="place-content-center grid bg-[#272727] h-60">
                <div className="group flex justify-center items-center gap-x-5">
                    <a href="https://www.instagram.com/bluelatitudesfoundation/" target="_blank" rel="noopener noreferrer"><img src="/instagram.svg" alt="instagram" className="hover:opacity-100 group-hover:opacity-50 size-6 cursor-pointer" /></a>
                    <a href="https://www.facebook.com/bluelatitudesfoundation/?ref=bookmarks" target="_blank" rel="noopener noreferrer"> <img src="/facebook.svg" alt="facebook" className="hover:opacity-100 group-hover:opacity-50 size-6 cursor-pointer" /></a>
                    <a href="https://twitter.com/Rig2ReefExplore" target="_blank" rel="noopener noreferrer"><img src="/x.svg" alt="x" className="hover:opacity-100 group-hover:opacity-50 size-6 cursor-pointer" /></a>
                    <a href="https://www.youtube.com/channel/UCKCn5-UXt_9t4o3nyzH2YIg" target="_blank" rel="noopener noreferrer"><img src="/youtube.svg" alt="youtube" className="hover:opacity-100 group-hover:opacity-50 size-6 cursor-pointer" /></a>
                </div>
            </section>
        </main>
    );
}

export default Footer;