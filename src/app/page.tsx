
import CardsGrid from "@/components/WorkCard";
import { ArrowDown, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="text-[#0034A3] flex flex-col gap-20 items-center ">
      <Welcome/>
      <About/>
      <Scills/>
      <Works/>
      <Contacts/>
    </div>
  );
}

function Welcome () {
  return( 
    <section className="w-full h-screen">
      <div className="w-full h-full">
        <Image src="/images/welcome/cherry.png" alt="" fill className="object-center object-contain"></Image>
      </div>
      <div className="w-full h-1/3 bottom-1/4 sm:bottom-0 absolute ">
        <Image src="/images/welcome/title-portfolio.png" alt="" fill className="object-center object-contain"></Image>
      </div>
      <div className="flex flex-col gap-2 items-center ">
          <h1 className="text-2xl font-semibold">ХУДОЖНИК И ВЕБ-РАЗРАБОТЧИК</h1>
          <ChevronDown className="size-8"/>
      </div>
    </section>
  )
}


function About () {
  return(
    <section className="flex flex-col gap-12 px-26 py-16  container" id="about">
      <h2 className="text-xl font-semibold">ОБО МНЕ</h2>
      <div className="flex justify-between">

        <div className="flex flex-col justify-between ">
          <div className="flex flex-col gap-3 px-4 py-8 justify-center shadow-[3px_1px_9.5px_rgba(0,52,163,0.3)] rounded-2xl max-w-86 hover:scale-105 duration-300">
            <p className="font-medium">ИЛЛЮСТРАЦИИ</p>
            <p className="text-[#6685C8]">Персонажи, концепты, постеры и многое другое</p>
          </div>
          <div className="flex flex-col gap-3 px-4 py-8 justify-center shadow-[3px_1px_9.5px_rgba(0,52,163,0.3)] rounded-2xl max-w-86 hover:scale-105 duration-300">
            <p className="font-medium">ИЛЛЮСТРАЦИИ</p>
            <p className="text-[#6685C8]">Персонажи, концепты, постеры и многое другое</p>
          </div>
        </div>

        <div className="w-128 aspect-square relative">
          <Image src="/images/about/ipad-kid.png" alt="" fill className="object-center object-contain"></Image>
        </div>

        <div className="flex flex-col justify-between ">
          <div className="flex flex-col gap-3 px-4 py-8 justify-center shadow-[3px_1px_9.5px_rgba(0,52,163,0.3)] rounded-2xl max-w-86 hover:scale-105 duration-300">
            <p className="font-medium">ИЛЛЮСТРАЦИИ</p>
            <p className="text-[#6685C8]">Персонажи, концепты, постеры и многое другое</p>
          </div>
          <div className="flex flex-col gap-3 px-4 py-8 justify-center shadow-[3px_1px_9.5px_rgba(0,52,163,0.3)] rounded-2xl max-w-86 hover:scale-105 duration-300">
            <p className="font-medium">ИЛЛЮСТРАЦИИ</p>
            <p className="text-[#6685C8]">Персонажи, концепты, постеры и многое другое</p>
          </div>
        </div>

      </div>
    </section>
  )
}

function Scills () {
  return(
    <section className=" bg-blue-50 w-full" id="skills">
      <div className="flex flex-col gap-12 px-26 py-16 container mx-auto">
        <h2 className="text-xl font-semibold">НАВЫКИ</h2>
        <div className="grid grid-cols-6  ">

          <div className="flex flex-col gap-4 max-w-43 h-53 shadow-[3px_1px_9.5px_rgba(0,52,163,0.3)] rounded-2xl bg-white p-4 items-center hover:scale-105 transition duration-300">
            <div className="w-13 aspect-square relative">
              <Image src="/images/about/icons/Figma.png" alt="" fill className="object-center object-contain"></Image>
            </div>
            
            <div className="flex flex-col gap-2 text-center">
              <p className="font-medium">Figma</p>
              <p className="text-[#6685C8]">Удобные макеты и продуктивный UI/UX</p>
            </div>
            
          </div>

          <div className="flex flex-col gap-4 max-w-43 h-53 shadow-[3px_1px_9.5px_rgba(0,52,163,0.3)] rounded-2xl bg-white p-4 items-center hover:scale-105 transition duration-300">
            <div className="w-13 aspect-square relative">
              <Image src="/images/about/icons/Figma.png" alt="" fill className="object-center object-contain"></Image>
            </div>
            
            <div className="flex flex-col gap-2 text-center">
              <p className="font-medium">Figma</p>
              <p className="text-[#6685C8]">Удобные макеты и продуктивный UI/UX</p>
            </div>
          </div>

          <div className="flex flex-col gap-4 max-w-43 h-53 shadow-[3px_1px_9.5px_rgba(0,52,163,0.3)] rounded-2xl bg-white p-4 items-center hover:scale-105 transition duration-300">
            <div className="w-13 aspect-square relative">
              <Image src="/images/about/icons/Figma.png" alt="" fill className="object-center object-contain"></Image>
            </div>
            
            <div className="flex flex-col gap-2 text-center">
              <p className="font-medium">Figma</p>
              <p className="text-[#6685C8]">Удобные макеты и продуктивный UI/UX</p>
            </div>
          </div>

          <div className="flex flex-col gap-4 max-w-43 h-53 shadow-[3px_1px_9.5px_rgba(0,52,163,0.3)] rounded-2xl bg-white p-4 items-center hover:scale-105 transition duration-300">
            <div className="w-13 aspect-square relative">
              <Image src="/images/about/icons/Figma.png" alt="" fill className="object-center object-contain"></Image>
            </div>
            
            <div className="flex flex-col gap-2 text-center">
              <p className="font-medium">Figma</p>
              <p className="text-[#6685C8]">Удобные макеты и продуктивный UI/UX</p>
            </div>
          </div>

          <div className="flex flex-col gap-4 max-w-43 h-53 shadow-[3px_1px_9.5px_rgba(0,52,163,0.3)] rounded-2xl bg-white p-4 items-center hover:scale-105 transition duration-300">
            <div className="w-13 aspect-square relative">
              <Image src="/images/about/icons/Figma.png" alt="" fill className="object-center object-contain"></Image>
            </div>
            
            <div className="flex flex-col gap-2 text-center">
              <p className="font-medium">Figma</p>
              <p className="text-[#6685C8]">Удобные макеты и продуктивный UI/UX</p>
            </div>
          </div>
          
          <div className="flex flex-col gap-4 max-w-43 h-53 shadow-[3px_1px_9.5px_rgba(0,52,163,0.3)] rounded-2xl bg-white p-4 items-center hover:scale-105 transition duration-300">
            <div className="w-13 aspect-square relative">
              <Image src="/images/about/icons/Figma.png" alt="" fill className="object-center object-contain"></Image>
            </div>
            
            <div className="flex flex-col gap-2 text-center">
              <p className="font-medium">Figma</p>
              <p className="text-[#6685C8]">Удобные макеты и продуктивный UI/UX</p>
            </div>
          </div>
        </div>
      </div>
      
    </section>
  )
}

function Works () {
  return (
    <section className="flex flex-col gap-12 px-26 py-16 container " id="works">
      <h2 className="text-xl font-semibold">РАБОТЫ</h2>
      <div className="flex justify-between">
        <CardsGrid/>
      </div>
    </section>
  )
}

function Contacts () {
  return (
    <section className="flex flex-col gap-12 px-26 py-16 container" id="contacts">
      
      <h2 className="text-xl font-semibold">КОНТАКТЫ</h2>

      <div className="w-full bg-blue-50 rounded-4xl flex  justify-between py-12 px-25">
        <div className="grid grid-cols-2 gap-15">
          <div className="flex flex-col gap-4 w-60 h-53 shadow-[3px_1px_9.5px_rgba(0,52,163,0.3)] rounded-2xl bg-white p-4 justify-center items-center hover:scale-105 transition duration-300">
            <div className="w-13 aspect-square relative">
              <Image src="/images/about/icons/Figma.png" alt="" fill className="object-center object-contain"></Image>
            </div>
            
            <div className="flex flex-col gap-2 text-center">
              <p className="font-medium text-xl">Email</p>
              <Link href="https://mail.yandex.ru">kateridze2@yandex.ru</Link>
            </div>
          </div>

          <div className="flex flex-col gap-4 w-60 h-53 shadow-[3px_1px_9.5px_rgba(0,52,163,0.3)] rounded-2xl bg-white p-4 justify-center items-center hover:scale-105 transition duration-300">
            <div className="w-13 aspect-square relative">
              <Image src="/images/about/icons/Figma.png" alt="" fill className="object-center object-contain"></Image>
            </div>
            
            <div className="flex flex-col gap-2 text-center">
              <p className="font-medium text-xl">TikTok</p>
              <Link href="https://www.tiktok.com/@hiteruu4?_r=1&_t=ZS-96Dou7EqUsc">@hiteruu4</Link>
            </div>
          </div>

          <div className="flex flex-col gap-4 w-60 h-53 shadow-[3px_1px_9.5px_rgba(0,52,163,0.3)] rounded-2xl bg-white p-4 justify-center items-center hover:scale-105 transition duration-300">
            <div className="w-13 aspect-square relative">
              <Image src="/images/about/icons/Figma.png" alt="" fill className="object-center object-contain"></Image>
            </div>
            
            <div className="flex flex-col gap-2 text-center">
              <p className="font-medium text-xl">Telegram</p>
              
              <Link href="https://t.me/Sirax_67">@Sirax_67</Link>
            </div>
          </div>

          <div className="flex flex-col gap-4 w-60 h-53 shadow-[3px_1px_9.5px_rgba(0,52,163,0.3)] rounded-2xl bg-white p-4 justify-center items-center hover:scale-105 transition duration-300">
            <div className="w-13 aspect-square relative">
              <Image src="/images/about/icons/Figma.png" alt="" fill className="object-center object-contain"></Image>
            </div>
            
            <div className="flex flex-col gap-2 text-center">
              <p className="font-medium text-xl">VK</p>
              <Link href="https://vk.com/sirax_67">@Sirax_67</Link>
            </div>
          </div>
        </div>

        <div className="w-109 aspect-square relative">
          <Image src="/images/contacts/cool.png" alt="" fill className="object-center object-contain"></Image>
        </div>

      </div>
    </section>
  )
}