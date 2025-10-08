'use client'

import { GetCatedraticoInfo } from "@/actions/catedratico.action";
import { CatedraticoSchema } from "@/types/catedratico-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import classNames from "classnames";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useState } from "react";
import { Response } from "@/interfaces/catedratico-interface";
import CardCatedratico from "./card-catedratico";
import Loading from "./loading";

const Resultados = () => {
  const [ calificaciones, SetCalificaciones ] = useState<Response>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { register, handleSubmit, reset, formState: { errors }} = useForm({
      resolver: zodResolver(CatedraticoSchema) 
  });

const handleOnSubmit = async (value: z.infer<typeof CatedraticoSchema>) => {
    try {
      setLoading(true);
      const res = await GetCatedraticoInfo(value.catedratico);
      setLoading(false);
      SetCalificaciones(res);
      reset();
    } catch (error) {
      if(error instanceof Error){
        setError(error.message);
      }else{
        setError("Error Desconocido")
      }
    }
  }

  return (
    <section className="pb-20">
      <div>
        <form onSubmit={handleSubmit(handleOnSubmit)} className="flex bg-gray-800 flex-col p-5 w-92 rounded-lg">
          <label className="text-gray-300 mb-2">Ingresa el nombre del catedratico</label>
          <div className="flex gap-2">
            <input 
              {...register("catedratico", {required: true})}
              placeholder="Catedratico" className={classNames("bg-gray-700 text-white px-1 py-1 rounded-lg outline-none border-2 border-gray-500", {
               "border-red-800": errors.catedratico 
              })} />
            <button className="bg-green-800 w-32 rounded-lg text-center text-white hover:bg-green-700 cursor-pointer">{loading ? <Loading /> : "Buscar"}</button>
          </div>
            {errors.catedratico && <span className="text-red-500 font-bold">{errors.catedratico.message}</span>}
        </form>
      </div>

      <div className="flex gap-4 flex-wrap">
        {calificaciones && calificaciones.length > 0 ? (
          calificaciones.map((item, idx) => (
            <CardCatedratico 
              nombre={item.profesor} 
              curso={item.curso} 
              promedio={item.promedioGeneral} 
              p1={item.promP1} 
              p2={item.promP2} 
              p3={item.promP3} 
              p4={item.promP4} 
              p5={item.promP5} 
              key={idx} />
          ))
        ): ( <p className="text-white pt-10">{error}</p>)} 
      </div>
    </section>
  )
}

export default Resultados;
