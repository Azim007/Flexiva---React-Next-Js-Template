"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
	const [progress, setProgress] = useState(0);
	const [hidden, setHidden] = useState(false);

	useEffect(() => {
		const timer = setInterval(() => {
			setProgress((prev) => {
				if (prev >= 100) {
					clearInterval(timer);

					setTimeout(() => {
						setHidden(true);
					}, 500);

					return 100;
				}

				return prev + 1;
			});
		}, 10);

		return () => clearInterval(timer);
	}, []);

	if (hidden) return null;

	return (
		<div id="preloader" className={progress === 100 ? "fade-out" : ""}>
			<div className="text-center">
				<div className="animate-spin"></div>
				<p id="preloader-text">{progress}%</p>
			</div>
		</div>
	);
}