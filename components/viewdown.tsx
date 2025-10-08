"use client"

import { useActionStore } from "@/store/store.ui";
import gsap from "gsap";
import { SquareChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";

const RowDown = () => {
  const ref = useRef(null);
  const { isClick, clickResult } = useActionStore();

  useEffect(() => {
    gsap.fromTo(ref.current, 
      {
         y: -4,
      },
      {
        y: 7,
        duration: 0.8,
        repeat: -1,
        yoyo: true
      })
  },[])

  return  (
    <div className="w-full h-20 flex items-center justify-center">
      <SquareChevronDown ref={ref} color="white" size={30} />
    </div>
  )
}

export default RowDown;
