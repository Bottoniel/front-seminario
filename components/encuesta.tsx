import { Star } from "lucide-react";

const Encuesta = () => {
  return (
    <>
      <div>
        <h4 className="text-gray-400 text-center">Por favor, califica al catedrático en los siguientes aspectos.</h4>
      </div>
      <div className="flex gap-x-10 pt-10">
        <div>
          <p className="text-white">Catedrático</p>
          <input  className="outline-none bg-gray-700 rounded-sm py-1 px-4 text-gray-300" />
        </div>
        <div>
          <p className="text-white">Curso</p>
          <input  className="outline-none bg-gray-700 rounded-sm py-1 px-4 text-gray-300" />
        </div>
      </div>
      <div className="flex flex-col gap-10 text-white pt-10">
        <div>
          <p>1. Manejo del tema.</p>
          <div className="flex ml-80 gap-1">
            {[1,2,3,4,5].map((star) => (
              <Star key={star} className="" />
            ))}
          </div>
        </div>
        <div>
          <p>2. Claridad en la explicacion</p>
          <div className="flex ml-80 gap-1">
            {[1,2,3,4,5].map((star) => (
              <Star key={star} className="" />
            ))}
          </div>
        </div>
        <div>
          <p>3. Uso adecuado de ejemplos</p>
          <div className="flex ml-80 gap-1">
            {[1,2,3,4,5].map((star) => (
              <Star key={star} className="" />
            ))}
          </div>
        </div>
        <div>
          <p>4. Cumplimiento del horario y puntualidad.</p>
          <div className="flex ml-80 gap-1">
            {[1,2,3,4,5].map((star) => (
              <Star key={star} className="" />
            ))}
          </div>
        </div>
        <div>
          <p>5. Atencion a las dudas de los estudiantes.</p>
          <div className="flex ml-80 gap-1">
            {[1,2,3,4,5].map((star) => (
              <Star key={star} className="" />
            ))}
          </div>
        </div>
        <button className="text-white bg-blue-800 py-2 px-3 rounded-md">Enviar</button>
      </div>
    </>
  )
}

export default Encuesta;
