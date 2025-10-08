"use client"

import Image from "next/image";
import logo from "@/public/images/header.png"
import MoveButton from "@/components/button";
import RatingForm from "@/components/preguntas";
import { useActionStore } from "@/store/store.ui";
import Resultados from "@/components/resultados";
import RowDown from "@/components/viewdown";

export default function Home() {
  const { isClick, setClick , clickResult, setClickResult } = useActionStore();

  const hadleClickResultados = () => {
    setClick(false);
    setClickResult(!clickResult);
  }

  return (
  <main className="max-w-[1200px] mx-auto">
      <section className="grid grid-cols-2 items-center justify-center h-screen">
        <div className="relative flex flex-col gap-y-2">
          <div className="absolute bg-blue-800/20 w-80 h-80 rounded-full blur-3xl -top-40 -left-50 -z-10"></div>
          <p className="text-white uppercase">Seminario de Privados</p>
          <h1 className="text-white text-5xl uppercase font-bold leading-[4rem]">¡Califica a tus Catedráticos!</h1>
          <p className="text-gray-300">Tómate 5 minutos para compartir tu opinión. Tu aporte es fundamental para mejorar la calidad de la enseñanza en nuestra institución.</p>
          <div className="flex gap-4 mt-10">
            <MoveButton />
            <button onClick={hadleClickResultados} className="bg-green-800 text-white tracking-widest w-32 py-3 px-4 rounded-lg cursor-pointer hover:bg-green-700">Resultados</button>
          </div>
        </div>
        <div className="relative w-[100%]">
          <span className="absolute text-blue-800/25 leading-[20rem] text-[700px] font-normal top-0 left-[20%] -z-10">o</span>
          <Image src={logo} alt="logo" className="object-fill" width={600} height={600}/>
        </div>
        {(isClick || clickResult) && (
          <div className="col-span-2">
            <RowDown />
          </div>
        )}
      </section>
      <section className="mb-10">
        {isClick && (
          <RatingForm />
        )}

        { clickResult && (
          <Resultados />
        )}
      </section>
    </main>
  );
}
