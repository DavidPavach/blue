import ShopNav from "./ShopNav";
import Footer from "@/components/Footer";

const Index = () => {

    const PRODUCTS = [
        { image: "/product.webp", title: "Blue Latitudes 'Celebrating a Decade' - Dark Blue Hat", price: "$35.00" },
        { image: "/product1.webp", title: "Blue Latitudes 'Celebrating a Decade' - Light Blue Crew Neck", price: "$75.00" },
        { image: "/product2.webp", title: "Blue Latitudes 'Celebrating a Decade' - Light Blue Hat", price: "$35.00" },
        { image: "/product3.webp", title: "Blue Latitudes 'Celebrating a Decade' - Dark Blue Hoodie", price: "$75.00" },
        { image: "/product4.webp", title: "Rigs as Reefs Stickers", price: "$5.00" },
        { image: "/product5.webp", title: "Rigs as Reefs Magnet", price: "$6.00" },
        { image: "/product6.webp", title: "Rigs as Reefs Men's T-Shirt", price: "$35.00" },
        { image: "/product7.webp", title: "Rigs as Reefs Women's T-Shirt", price: "$35.00" },
    ]
    return (
        <>
            <ShopNav />
            <main className="mx-auto px-4 py-20 w-full max-w-5xl text-lg md:text-xl">
                <section className="gap-10 grid grid-cols-1 md:grid-cols-2">
                    {PRODUCTS.map((product) => (
                        <div key={product.title} className="flex flex-col gap-y-3 text-center">
                            <img
                                src={product.image}
                                alt="product image"
                                className={`${product.image === "/product.webp" ? "object-bottom" : "object-contain"} mx-auto w-auto h-[29rem]`}
                            />
                            <p className="text-xl md:text-2xl">{product.title}</p>
                            <p>{product.price}</p>
                        </div>
                    ))}
                </section>
            </main>
            <Footer />
        </>
    );
}

export default Index;