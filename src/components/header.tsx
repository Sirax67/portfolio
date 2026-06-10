import Link from "next/link"

export default function Header () {
    return (
        <header className="py-7 px-12 text-[#0034A3] flex items-center justify-between fixed z-50 w-full bg-white">
            <Link href="/" className="hover:underline text-xl">PORTFOLIO</Link>
            <div className="flex items-center gap-21">
                <Link href="#about" className="hover:underline">ОБО МНЕ</Link>
                <Link href="#skills" className="hover:underline">НАВЫКИ</Link>
                <Link href="#works" className="hover:underline">РАБОТЫ</Link>
                <Link href="#contacts" className="hover:underline">КОНТАКТЫ</Link>
            </div>
        </header>
    )
}