import { Flex, Progress } from "antd";

interface Props {
  nombre: string;
  curso: string;
  promedio: number;
  p1: number;
  p2: number;
  p3: number;
  p4: number;
  p5: number;
}

const CardCatedratico = ({ nombre, curso, promedio, p1, p2, p3, p4, p5 }: Props) => {
  return (
      <div className="bg-gray-800 w-[400px] h-[500px] mt-10 rounded-lg p-10">
        <div className="w-full">
          <p className="text-center text-white w-full font-bold">{nombre}</p>
          <p className="text-center text-gray-400 w-full text-sm">{curso}</p>
          <div className="flex justify-between mt-3 text-white">
            <p className="font-semibold">PROMEDIO</p>
            <span className="text-blue-500 font-semibold">{promedio}/5</span>
          </div>
          <div className="mt-2 bg-gray-700 h-[350px] w-full p-2 rounded-md">
            <p className="text-gray-400 mb-2">Desglose de calificacion:</p>
            <div className="flex flex-col gap-4">
              <div>
                <p className="text-white">1. Manejo del Tema</p>
                <Flex gap={"small"} vertical>
                  <Progress percent={Math.round((p1/5) * 100)} format={(percent) => <span className="text-white">{percent}%</span>} />
                </Flex>
              </div>
              <div>
                <p className="text-white">2. Claridad en la explicacion</p>
                <Flex gap={"small"} vertical>
                  <Progress percent={Math.round((p2/5) * 100)} format={(percent) => <span className="text-white">{percent}%</span>} />
                </Flex>
              </div>
              <div>
                <p className="text-white">3. Uso adecuado de ejemplos</p>
                <Flex gap={"small"} vertical>
                  <Progress percent={Math.round((p3/5) * 100)} format={(percent) => <span className="text-white">{percent}%</span>} />
                </Flex>
              </div>
              <div>
                <p className="text-white">4. Cumplimiento del horario y puntualidad</p>
                <Flex gap={"small"} vertical>
                  <Progress percent={Math.round((p4/5) * 100)} format={(percent) => <span className="text-white">{percent}%</span>} />
                </Flex>
              </div>
              <div>
                <p className="text-white">5. Atencion a las dudas de los estudiantes</p>
                <Flex gap={"small"} vertical>
                  <Progress percent={Math.round((p5/5) * 100)} format={(percent) => <span className="text-white">{percent}%</span>} />
                </Flex>
              </div>
            </div>
          </div>
        </div>
      </div>
  )
}

export default CardCatedratico;
