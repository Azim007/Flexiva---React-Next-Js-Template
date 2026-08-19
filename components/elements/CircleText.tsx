"use client";

import { useEffect } from "react";
import CircleType from "circletype";

export default function RoundTextScript() {
  useEffect(() => {
    const applyCircle = (selector: string, radius: number, dir = 1) => {
      document.querySelectorAll(selector).forEach((el) => {
        const circle = new CircleType(el as HTMLElement);
        circle.radius(radius).dir(dir);
      });
    };

    /*--------------------------------------------------------------
      About Style1 Round Text Top Curved Circle Script
    --------------------------------------------------------------*/
    applyCircle(".curve-text", 60, 1);
  }, []);

  return null; // no DOM output; just runs the effect
}
