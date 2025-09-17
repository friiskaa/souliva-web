const testiData = [
    {
        id: 1,
        img: '/image/user-1.jpg',
        name: 'Friska Tenant',
        occupation: 'Student',
        desc: 'Tinggal di Souliva rasanya benar-benar seperti rumah sendiri. Kamarnya nyaman, bersih, dan suasananya tenang. Fasilitasnya juga lengkap, jadi saya betah berlama-lama di sini.'
    },
    {
        id: 2,
        img: '/image/user-2.jpg',
        name: 'Apriliana Tenant',
        occupation: 'Freelancer',
        desc: 'Souliva bikin saya merasa punya ruang pribadi yang nyaman sekaligus fasilitas bersama yang mendukung. WiFi kencang, dapur bisa dipakai bareng, dan semuanya teratur.'
    },
    {
        id: 3,
        img: '/image/user.jpg',
        name: 'Hidayati Tenant',
        occupation: 'Private Employee',
        desc: 'Saya paling suka dengan lingkungan di Souliva. Ramah, aman, dan harganya juga sangat terjangkau dibanding tempat lain dengan fasilitas serupa. Highly recommended!'
    },
]

export default function Testimonials() {
    return (
        <div className="flex flex-col my-6 md:my-12 px-5">
        <h1 className="text-xl md:text-3xl font-bold text-center text-SOULsage">
            Life at SOULIVA
        
            <div className="flex justify-center items-center my-3">
                <span className="w-40 md:w-60 h-1 bg-SOULsage rounded-full"></span>
            </div>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-8 md:px-10 mt-5">
            {testiData.map((testi) => (
            <div key={testi.img} className="flex flex-col bg-SOULcream p-6 justify-center items-center text-center rounded-2xl shadow-lg">
                <img 
                    src={testi.img}
                    alt={testi.name} 
                    className="w-20 h-20 object-cover rounded-full"
                    loading="lazy"
                />
                <h3 className="pt-2 font-semibold text-base md:text-lg text-SOULblush">{testi.name}</h3>
                <p className="pt-2 font-light text-SOULcharcoal text-sm">{testi.desc}</p>
            </div>
            ))}
        </div>
        </div>
    )
}