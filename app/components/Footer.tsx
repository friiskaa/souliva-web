import { FaTiktok, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { FaInstagram, FaRegCopyright } from "react-icons/fa6";

export default function Footer() {
    return (
        <div  className="bg-SOULblush text-SOULcharcoal font-light pt-5 px-5">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-2 md:gap-8 md:px-10">
                <div className="place-content-center mr-5">
                    <img 
                        src="/image/souliva-footer.png" 
                        alt="Souliva Logo" 
                        className=""
                    />
                </div>
                <div>
                    <p className="font-semibold">Quick Links</p>
                    <ul>
                        <li><a href="#" className="hover:text-SOULbeige cursor-pointer">Home</a></li>
                        <li><a href="#" className="hover:text-SOULbeige cursor-pointer">Boarding Rooms</a></li>
                        <li><a href="#" className="hover:text-SOULbeige cursor-pointer">Facilities</a></li>
                        <li><a href="#" className="hover:text-SOULbeige cursor-pointer">Pricing</a></li>
                        <li><a href="#" className="hover:text-SOULbeige cursor-pointer">Contact</a></li>
                    </ul>
                </div>
                <div>
                    <p className="font-semibold">Contact Info</p>
                    <ul>
                        <li><a href="#" className="hover:text-SOULbeige cursor-pointer">Sidakarya, Denpasar Selatan, Bali</a></li>
                        <li><a href="#" className="hover:text-SOULbeige cursor-pointer">+62 812-3456-7890</a></li>
                        <li><a href="#" className="hover:text-SOULbeige cursor-pointer">hello@souliva.com</a></li>
                        <li><a href="#" className="hover:text-SOULbeige cursor-pointer">Open Hours: 08:00 - 21:00</a></li>
                    </ul>
                </div>
                <div>
                    <p className="font-semibold">Extra</p>
                    <ul>
                        <li><a href="#" className="hover:text-SOULbeige cursor-pointer">FAQ</a></li>
                        <li><a href="#" className="hover:text-SOULbeige cursor-pointer">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-SOULbeige cursor-pointer">Terms & Conditions</a></li>
                    </ul>
                </div>
                <div className="flex flex-col">
                    <p className="font-semibold">Follow Us</p>
                    <span className="flex flex-row space-x-2 text-xl mt-2">
                        <a href="#" aria-label="Instagram" className="hover:text-[#E1306C]"><FaInstagram /></a>
                        <a href="#" aria-label="WhatsApp" className="hover:text-[#25D366]"><FaWhatsapp /></a>
                        <a href="#" aria-label="TikTok" className="hover:text-[#010101]"><FaTiktok /></a>
                        <a href="#" aria-label="YouTube" className="hover:text-[#FF0000]"><FaYoutube /></a>
                    </span>
                </div>
            </div>

            <div className="flex justify-center items-center text-center pt-10 pb-4">
                <FaRegCopyright className="mr-3"/> 
                <span>2025 SOULIVA. All rights reserved.</span>
            </div>
        </div>
    )
}