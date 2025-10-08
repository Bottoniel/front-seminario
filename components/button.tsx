"use client"

import { useActionStore } from "@/store/store.ui";
import { gsap } from "gsap";
import { MoveDown } from "lucide-react";
import { useEffect, useRef } from "react";

const MoveButton = () => {

  const { setClick, isClick, setClickResult } = useActionStore();
  const ref = useRef(null);


  useEffect(() => {
    gsap.fromTo(ref.current, 
      { y: 0 }, 
      { 
        y: 7, 
        duration: 1, 
        repeat: -1, 
        yoyo: true 
      }
    );
  },[])

  const handleClick = () => {
    setClickResult(false);
    setClick(!isClick);
  }


  return (
    <div>
      <button onClick={handleClick} ref={ref} className="flex flex-col items-center tracking-widest box text-white bg-blue-800 w-32 py-4 px-4 rounded-lg hover:bg-blue-700 cursor-pointer">
        Calificar
        <MoveDown size={10}/>
      </button>
    </div>
  );
}

export default MoveButton;
