import Image from "next/image";

export default function Hero() {
    return (
        <div className="relative w-full h-64 md:h-96">
            <Image 
                src="/image/room-hero.jpg"
                alt="Hero Image"
                fill
                className="object-cover opacity-30"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <h1 className="text-2xl md:text-4xl mt-7 px-5 font-bold text-SOULsage">
                    Welcome to SOULIVA
                </h1>
                <p className="text-base md:text-2xl px-5 py-4 font-normal text-SOULsage">
                    The Comfort You Deserve, The Price You Love
                </p>

                <div className="flex space-x-2 md:space-x-6 mb-2">
                    <button className="bg-SOULsage hover:bg-SOULblush px-3 py-2 text-xs font-light md:font-normal
                                        md:text-lg text-SOULcream hover:text-SOULsage 
                                        transition ease-in delay-150 hover:-translate-y-1 hover:scale-110 duration-300 rounded-xl"
                    >
                        Book Now
                    </button>

                    <button className="bg-SOULsage hover:bg-SOULblush px-3 py-2 text-xs font-lighta md:font-normal
                                        md:text-lg text-SOULcream hover:text-SOULsage 
                                        transition ease-in delay-150 hover:-translate-y-1 hover:scale-110 duration-300 rounded-xl"
                    >
                        Explore Rooms
                    </button>
                </div>
            </div>
        </div>
    )
}