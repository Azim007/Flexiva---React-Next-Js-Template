'use client';
import { useEffect } from "react";

export default function Faq() {
  // Optional: activate accordion behavior without jQuery
  useEffect(() => {
    const accBtns = document.querySelectorAll<HTMLDivElement>(".acc-btn");

    accBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const parent = btn.closest(".accordion.block");
        const content = parent?.querySelector(".acc-content");

        // close all
        document.querySelectorAll(".accordion.block").forEach((block) => {
          block.classList.remove("active-block");
          block
            .querySelector(".acc-btn")
            ?.classList.remove("active");
          (block.querySelector(".acc-content") as HTMLElement)?.classList.remove("current");
        });

        // open selected
        if (parent && content) {
          parent.classList.add("active-block");
          btn.classList.add("active");
          content.classList.add("current");
        }
      });
    });

    return () => {
      accBtns.forEach((btn) => {
        btn.replaceWith(btn.cloneNode(true)); // remove event listeners cleanly
      });
    };
  }, []);

  return (
        <ul className="accordion-box">
            <li className="accordion block active-block">
                <div className="acc-btn active">
                    <span>01</span>
                    <h6>Health Assessment</h6>
                </div>
                <div className="acc-content current">
                    <div className="text">
                        <p>A detailed evaluation of your health condition, pain areas, mobility, medical history, lifestyle factors, and recovery needs to create the right treatment plan and support safe, effective, and long-term rehabilitation progress.</p>
                    </div>
                </div>
            </li>
            <li className="accordion block">
                <div className="acc-btn">
                    <span>02</span>
                    <h6>Personalized Therapy Plan</h6>
                </div>
                <div className="acc-content">
                    <div className="text">
                        <p>A detailed evaluation of your health condition, pain areas, mobility, medical history, lifestyle factors, and recovery needs to create the right treatment plan and support safe, effective, and long-term rehabilitation progress.</p>
                    </div>
                </div>
            </li>
            <li className="accordion block">
                <div className="acc-btn">
                    <span>03</span>
                    <h6>Recovery and Progress Support</h6>
                </div>
                <div className="acc-content">
                    <div className="text">
                        <p>A detailed evaluation of your health condition, pain areas, mobility, medical history, lifestyle factors, and recovery needs to create the right treatment plan and support safe, effective, and long-term rehabilitation progress.</p>
                    </div>
                </div>
            </li>
        </ul>
  );
}
