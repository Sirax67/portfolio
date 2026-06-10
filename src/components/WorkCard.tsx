import Image from "next/image";


export default function CardsGrid() {
    const items = [
        {
            id: 1,
            title: "Зимний дом",
            src: "/images/works/winter-house.png"
        },
        {
            id: 2,
            title: "Прилавок",
            src: "/images/works/counter.png"
        },
        {
            id: 3,
            title: "Деревня",
            src: "/images/works/village.png"
        },
    ];

    return (
        <div className="flex  gap-6 justify-center max-w-6xl mx-auto">
            {items.map((item) => (
                <div key={item.id} className="flex flex-col gap-4 w-93 h-102 shadow-[3px_1px_9.5px_rgba(0,52,163,0.3)] rounded-2xl bg-white p-8 justify-center items-center hover:scale-105 transition duration-300">
                    <div className="w-75 aspect-square relative">
                        <Image 
                            src={item.src} 
                            alt={item.title}
                            fill 
                            className="object-center object-contain"
                        />
                    </div>
                    
                    <div className="text-center flex items-center justify-between w-full">
                        <p className="font-medium text-xl text-[#0034A3]">{item.title}</p>
                        <div className="bg-blue-50 text-[#0034a380] rounded-full py-2 px-8">Blender</div>
                    </div>
                </div>
            ))}
        </div>
    );
}