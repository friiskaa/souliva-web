import { IoBed } from "react-icons/io5";
import { GiBathtub, GiCctvCamera } from "react-icons/gi";
import { MdLocalLaundryService, MdOutlineBalcony, MdOutlineWifi } from "react-icons/md";
import { BiSolidParking } from "react-icons/bi";
import { FaKitchenSet } from "react-icons/fa6";
import { TbAirConditioning } from "react-icons/tb";

export default function Facilities() {
    return (
        <section className="facilites">
        <div className="flex flex-col my-6 md:my-12 px-5">
            <h1 className="text-xl md:text-3xl font-bold text-center text-SOULsage">
                Comforts & Perks
                
                <div className="flex justify-center items-center my-3">
                    <span className="w-44 md:w-64 h-1 bg-SOULsage rounded-full"></span>
                </div>
            </h1>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-5">
                <div className="flex justify-center items-center space-x-2 bg-SOULblush p-5 rounded-xl border-t-4 border-SOULcharcoal shadow-xl shadow-SOULblush/40
                    transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-100 duration-300      
                ">
                    <IoBed className="w-8 h-8 text-SOULcharcoal" />
                    <h3 className="text-base md:text-xl font-medium text-SOULcharcoal">Cozy Bed</h3>
                </div>

                <div className="flex justify-center items-center space-x-2 bg-SOULblush p-5 rounded-xl border-t-4 border-SOULcharcoal shadow-xl shadow-SOULblush/40
                    transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-100 duration-300      
                ">
                    <GiBathtub className="w-8 h-8 text-SOULcharcoal" />
                    <h3 className="text-base md:text-xl font-medium text-SOULcharcoal">Private Bathroom</h3>
                </div>
                <div className="flex justify-center items-center space-x-2 bg-SOULblush p-5 rounded-xl border-t-4 border-SOULcharcoal shadow-xl shadow-SOULblush/40
                    transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-100 duration-300      
                ">
                    <GiCctvCamera className="w-8 h-8 text-SOULcharcoal" />
                    <h3 className="text-base md:text-xl font-medium text-SOULcharcoal">24-Hour CCTV</h3>
                </div>
                <div className="flex justify-center items-center space-x-2 bg-SOULblush p-5 rounded-xl border-t-4 border-SOULcharcoal shadow-xl shadow-SOULblush/40
                    transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-100 duration-300      
                ">
                    <BiSolidParking className="w-8 h-8 text-SOULcharcoal" />
                    <h3 className="text-base md:text-xl font-medium text-SOULcharcoal">Parking Space</h3>
                </div>
                <div className="flex justify-center items-center space-x-2 bg-SOULblush p-5 rounded-xl border-t-4 border-SOULcharcoal shadow-xl shadow-SOULblush/40
                    transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-100 duration-300      
                ">
                    <FaKitchenSet className="w-8 h-8 text-SOULcharcoal" />
                    <h3 className="text-base md:text-xl font-medium text-SOULcharcoal">Private Kitchen</h3>
                </div>
                <div className="flex justify-center items-center space-x-2 bg-SOULblush p-5 rounded-xl border-t-4 border-SOULcharcoal shadow-xl shadow-SOULblush/40
                    transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-100 duration-300      
                ">
                    <TbAirConditioning className="w-8 h-8 text-SOULcharcoal" />
                    <h3 className="text-base md:text-xl font-medium text-SOULcharcoal">Air Conditioner</h3>
                </div>
                <div className="flex justify-center items-center space-x-2 bg-SOULblush p-5 rounded-xl border-t-4 border-SOULcharcoal shadow-xl shadow-SOULblush/40
                    transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-100 duration-300      
                ">
                    <MdOutlineWifi className="w-8 h-8 text-SOULcharcoal" />
                    <h3 className="text-base md:text-xl font-medium text-SOULcharcoal">Wi-Fi</h3>
                </div>
                <div className="flex justify-center items-center space-x-2 bg-SOULblush p-5 rounded-xl border-t-4 border-SOULcharcoal shadow-xl shadow-SOULblush/40
                    transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-100 duration-300      
                ">
                    <MdOutlineBalcony className="w-8 h-8 text-SOULcharcoal" />
                    <h3 className="text-base md:text-xl font-medium text-SOULcharcoal">Balcony</h3>
                </div>
                <div className="flex justify-center items-center space-x-2 bg-SOULblush p-5 rounded-xl border-t-4 border-SOULcharcoal shadow-xl shadow-SOULblush/40
                    transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-100 duration-300      
                ">
                    <MdLocalLaundryService className="w-8 h-8 text-SOULcharcoal" />
                    <h3 className="text-base md:text-xl font-medium text-SOULcharcoal">Laundry Room</h3>
                </div>
            </div>
        </div>
        </section>
    )
}