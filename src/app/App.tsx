import { useState } from "react";

export default function App() {
  const [ripples, setRipples] = useState<
    { x: number; y: number; id: number }[]
  >([]);

  const handleClick = (
    e: React.MouseEvent<HTMLButtonElement>,
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const newRipple = { x, y, id: Date.now() };

    setRipples((prev) => [...prev, newRipple]);
    setTimeout(() => {
      setRipples((prev) =>
        prev.filter((ripple) => ripple.id !== newRipple.id),
      );
    }, 1000);
  };

  return (
    <div className="size-full flex items-center justify-center bg-gradient-to-br from-blue-950 via-cyan-900 to-blue-950 overflow-hidden relative">
      {/* Water Background Elements */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div
        className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-blue-400/30 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1.5s" }}
      ></div>

      {/* Animated Water Waves */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-cyan-400/30 to-transparent animate-pulse"></div>
      </div>

      {/* Main Container */}
      <div className="relative backdrop-blur-xl bg-white/5 rounded-3xl p-16 shadow-2xl border border-cyan-300/20">
        <div className="flex flex-col items-center gap-8">
          <h1 className="text-5xl font-light text-cyan-100 tracking-wide">
            Liquid Effect
          </h1>

          {/* Water Button */}
          <button
            onClick={handleClick}
            className="relative px-16 py-8 bg-gradient-to-br from-cyan-400 to-blue-500 text-white font-medium text-xl rounded-full overflow-hidden shadow-lg shadow-cyan-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-400/60 hover:scale-105"
          >
            <span className="relative z-20">Click Me</span>

            {/* Flowing Water Animation */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-[shimmer_3s_infinite]"></div>

            {/* Water Ripples */}
            {ripples.map((ripple) => (
              <span
                key={ripple.id}
                className="absolute rounded-full bg-white/40 animate-[ripple_1s_ease-out]"
                style={{
                  left: ripple.x,
                  top: ripple.y,
                  width: 0,
                  height: 0,
                }}
              ></span>
            ))}

            {/* Water Bubbles */}
            <div className="absolute bottom-0 left-1/4 w-3 h-3 bg-white/50 rounded-full animate-[bubble_3s_infinite]"></div>
            <div
              className="absolute bottom-0 left-1/2 w-2 h-2 bg-white/40 rounded-full animate-[bubble_4s_infinite]"
              style={{ animationDelay: "1s" }}
            ></div>
            <div
              className="absolute bottom-0 right-1/3 w-2.5 h-2.5 bg-white/60 rounded-full animate-[bubble_3.5s_infinite]"
              style={{ animationDelay: "0.5s" }}
            ></div>
          </button>

          <p className="text-cyan-200/70 text-sm font-light">
            Click to see the water ripples
          </p>
        </div>
      </div>

      <style>{`
        @keyframes ripple {
          from {
            width: 0;
            height: 0;
            opacity: 1;
            transform: translate(-50%, -50%);
          }
          to {
            width: 200px;
            height: 200px;
            opacity: 0;
            transform: translate(-50%, -50%);
          }
        }

        @keyframes bubble {
          0% {
            transform: translateY(0) scale(1);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100px) scale(1.5);
            opacity: 0;
          }
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(200%);
          }
        }
      `}</style>
    </div>
  );
}