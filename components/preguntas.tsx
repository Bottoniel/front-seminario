'use client'

import { useState } from 'react';
import { Star } from 'lucide-react';
import { BASE_URL } from '@/lib/const';
import toast from 'react-hot-toast';
import { useActionStore } from '@/store/store.ui';
import Loading from './loading';

interface Question {
  id: QuestionId;
  text: string;
}

type QuestionId = 'q1' | 'q2' | 'q3' | 'q4' | 'q5';

type Ratings = Record<QuestionId, number>;

interface StarRatingProps {
  value: number;
  onChange: (questionId: QuestionId, rating: number) => void;
  questionId: QuestionId;
}

interface StarIconProps {
  fill: number;
  starIndex: number;
}

const StarIcon: React.FC<StarIconProps> = ({ fill, starIndex }) => {
  const isFilled = fill >= starIndex;
  const isHalfFilled = !isFilled && fill >= starIndex - 0.5;

  return (
    <div className="relative">
      <Star size={36} className="fill-gray-200 text-gray-300" />
      {(isFilled || isHalfFilled) && (
        <div 
          className="absolute top-0 left-0 overflow-hidden"
          style={{ width: isHalfFilled ? '50%' : '100%' }}
        >
          <Star size={36} className="fill-yellow-400 text-yellow-400" />
        </div>
      )}
    </div>
  );
};

const StarRating: React.FC<StarRatingProps> = ({ value, onChange, questionId }) => {
  const [hover, setHover] = useState<number>(0);

  const handleStarClick = (starIndex: number, event: React.MouseEvent<HTMLButtonElement>): void => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const width = rect.width;
    
    const newRating = x < width / 2 ? starIndex - 0.5 : starIndex;
    onChange(questionId, newRating);
  };

  const handleStarHover = (starIndex: number, event: React.MouseEvent<HTMLButtonElement>): void => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const width = rect.width;
    
    setHover(x < width / 2 ? starIndex - 0.5 : starIndex);
  };

  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={(e) => handleStarClick(star, e)}
          onMouseMove={(e) => handleStarHover(star, e)}
          onMouseLeave={() => setHover(0)}
          className="transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded"
        >
          <StarIcon fill={hover || value} starIndex={star} />
        </button>
      ))}
    </div>
  );
};

const RatingForm: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [catedratico, setCatedratico] = useState("");
  const [curso, setCurso] = useState("");
  const [comentario, setComentario] = useState("");
  const [ratings, setRatings] = useState<Ratings>({
    q1: 0,
    q2: 0,
    q3: 0,
    q4: 0,
    q5: 0
  });

  const { setClick } = useActionStore();

  const questions: Question[] = [
    { id: 'q1', text: 'Manejo del tema' },
    { id: 'q2', text: 'Claridad en la explicacion' },
    { id: 'q3', text: 'Uso adecuado de ejemplos' },
    { id: 'q4', text: 'Cumplimiento del horario y puntualidad' },
    { id: 'q5', text: 'Atencion a las dudas de los estudiantes' }
  ];

  const handleRatingChange = (questionId: QuestionId, rating: number): void => {
    setRatings(prev => ({
      ...prev,
      [questionId]: rating
    }));
  };

  const handleSubmit = async (): Promise<void> => {
    const unanswered = Object.values(ratings).filter(r => r === 0);
    if (unanswered.length > 0) {
      alert('Por favor responde todas las preguntas antes de enviar');
      return;
    }

    if(catedratico.trim() == "" || curso.trim() === "" || comentario.trim() === ""){
      alert("Los campos son obligatorios");
      return;
    }

    const average = Object.values(ratings).reduce((a, b) => a + b, 0) / 5;
    

    const parametros = {
      profesor: catedratico,
      curso: curso,
      p1: ratings.q1,
      p2: ratings.q2,
      p3: ratings.q3,
      p4: ratings.q4,
      p5: ratings.q5,
      comentario: comentario
    };
    
    try {
      setLoading(true);
      const response = await fetch(`${BASE_URL}/registrar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parametros)
      });
      setLoading(false);
      
      if (!response.ok) {
        toast.error("Error al enviar la evaluacion");
      }
      
      const data = await response.json();
      console.log('Éxito:', data);
      setCatedratico("");
      setCurso("");
      setComentario("");
      setClick(false);
      toast.success('¡Evaluación enviada con éxito!');
      
      setRatings({ q1: 0, q2: 0, q3: 0, q4: 0, q5: 0 });
    } catch (error) {
      console.error('Error:', error);
      toast.error('Hubo un error al enviar la evaluación');
    }
  };

  const allAnswered: boolean = Object.values(ratings).every(r => r > 0);
  const average: string | null = allAnswered 
    ? (Object.values(ratings).reduce((a, b) => a + b, 0) / 5).toFixed(1)
    : null;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="rounded-2xl shadow-xl p-8 max-w-2xl w-full">
        <h2 className="text-3xl font-bold text-gray-500 mb-2 text-center">
          Encuesta de Satisfacción
        </h2>
        <p className="text-gray-600 text-center mb-8">
          Tu opinión es importante para nosotros
        </p>
        <div className='flex mb-10 gap-10'>
          <div>
            <p className='text-gray-400'>Profesor</p>
            <input value={catedratico} onChange={e => setCatedratico(e.target.value)} className='outline-none bg-gray-700 rounded-sm py-1 px-2 text-white' />
          </div>
          <div>
            <p className='text-gray-400'>Curso</p>
            <input value={curso} onChange={e => setCurso(e.target.value)} className='outline-none bg-gray-700 rounded-sm py-1 px-2 text-white' />
          </div>
        </div>

        <div className="space-y-6">
          {questions.map((question, index) => (
            <div 
              key={question.id} 
              className="bg-gray-700 rounded-lg p-6 hover:bg-gray-600 transition-colors"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex-1">
                  <span className="inline-block bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded mb-2">
                    Pregunta {index + 1}
                  </span>
                  <p className="text-gray-200 font-medium">
                    {question.text}
                  </p>
                </div>
                {ratings[question.id] > 0 && (
                  <span className="text-blue-600 font-bold text-lg">
                    {ratings[question.id].toFixed(1)}
                  </span>
                )}
              </div>
              
              <StarRating
                value={ratings[question.id]}
                onChange={handleRatingChange}
                questionId={question.id}
              />
            </div>
          ))}

            <div 
              className="bg-gray-700 rounded-lg p-6 transition-colors"
            >
            <p className='text-white'>Comentario adicional que quieras dejar.</p>
            <textarea value={comentario} onChange={e => setComentario(e.target.value)} className='w-full bg-gray-600 text-white py-1 px-2 outline-none' />
          </div>

          {average && (
            <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 text-center">
              <p className="text-blue-800 font-semibold">
                Calificación Promedio: {average} ⭐
              </p>
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={!allAnswered}
            className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition-all cursor-pointer ${
              allAnswered
                ? 'bg-blue-500 hover:bg-blue-600 hover:shadow-lg'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            {allAnswered ? (
              loading ? (
                <Loading /> 
              ) : (
                  'Enviar Evaluación'
                )
            ) : (
                "Completa todas las preguntas"
              )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RatingForm;
