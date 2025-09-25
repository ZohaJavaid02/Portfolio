"use client";
import React from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export const BoxesCore = ({ className, ...rest }: { className?: string }) => {
  const rows = new Array(150).fill(1);
  const cols = new Array(100).fill(1);
  let colors = [
    "#93c5fd",
    "#f9a8d4",
    "#86efac",
    "#fde047",
    "#fca5a5",
    "#d8b4fe",
    "#93c5fd",
    "#a5b4fc",
    "#c4b5fd",
  ];
  const getRandomColor = () => {
    return colors[Math.floor(Math.random() * colors.length)];
  };

  return (
    <div
      style={{
        transform: `translate(-40%,-60%) skewX(-48deg) skewY(14deg) scale(0.675) rotate(0deg) translateZ(0)`,
      }}
      className={cn(
        "absolute -top-1/4 left-1/4 z-0 flex h-full w-full -translate-x-1/2 -translate-y-1/2 p-4",
        className,
      )}
      {...rest}
    >
      {rows.map((_, i) => (
        <motion.div
          key={`row` + i}
          className="relative h-8 w-16 border-l border-slate-700"
        >
          {cols.map((_, j) => (
            <motion.div
              whileHover={{
                backgroundColor: `${getRandomColor()}`,
                transition: { duration: 0 },
              }}
              animate={{
                transition: { duration: 2 },
              }}
              key={`col` + j}
              className="relative h-8 w-16 border-t border-r border-slate-700"
            >
              {j % 2 === 0 && i % 2 === 0 ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="pointer-events-none absolute -top-[14px] -left-[22px] h-6 w-10 stroke-[1px] text-slate-700"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6v12m6-6H6"
                  />
                </svg>
              ) : null}
            </motion.div>
          ))}
        </motion.div>
      ))}
    </div>
  );
};

export const Boxes = React.memo(BoxesCore);



// "use client";
// import React, { useMemo } from "react";
// import { cn } from "../../lib/utils";

// type Props = {
//   className?: string;
//   rows?: number;
//   cols?: number;
// };

// export const BoxesCore: React.FC<Props> = ({ className = "", rows = 6, cols = 12 }) => {
//   const palette = useMemo(
//     () => [
//       "#93c5fd",
//       "#f9a8d4",
//       "#86efac",
//       "#fde047",
//       "#fca5a5",
//       "#d8b4fe",
//       "#a5b4fc",
//       "#c4b5fd",
//     ],
//     []
//   );

//   // stable grid of colors
//   const grid = useMemo(() => {
//     const g: string[][] = [];
//     for (let r = 0; r < rows; r++) {
//       const row: string[] = [];
//       for (let c = 0; c < cols; c++) {
//         row.push(palette[Math.floor(Math.random() * palette.length)]);
//       }
//       g.push(row);
//     }
//     return g;
//   }, [rows, cols, palette]);

//   return (
//     <div
//       className={cn(
//         "pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden",
//         className
//       )}
//       aria-hidden="true"
//     >
//       <div
//         // slanted visual container (tweak or remove if you prefer)
//         style={{
//           transform: `translate(-40%,-60%) skewX(-48deg) skewY(14deg) scale(0.675) rotate(0deg) translateZ(0)`,
//           width: "160%",
//           height: "160%",
//         }}
//         className="relative"
//       >
//         <div
//           className="absolute inset-0 grid"
//           style={{
//             gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
//             gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
//             gap: 6,
//             padding: 16,
//             opacity: 0.9,
//             mixBlendMode: "screen",
//           }}
//         >
//           {grid.map((row, i) =>
//             row.map((color, j) => (
//               <div
//                 key={`box-${i}-${j}`}
//                 style={{
//                   background: color,
//                   opacity: 0.32 + ((i + j) % 3) * 0.06,
//                   borderRadius: (i + j) % 3 === 0 ? 12 : 6,
//                   transform: "translateZ(0)",
//                 }}
//                 className="w-full h-full"
//               />
//             ))
//           )}
//         </div>

//         {/* two blurred blobs for depth */}
//         <div
//           className="absolute -top-24 -left-16 w-56 h-56 rounded-2xl"
//           style={{
//             background:
//               "linear-gradient(135deg, rgba(255,185,170,0.95), rgba(250,230,150,0.9))",
//             filter: "blur(40px)",
//             opacity: 0.7,
//             mixBlendMode: "screen",
//             pointerEvents: "none",
//           }}
//         />
//         <div
//           className="absolute bottom-8 right-6 w-72 h-72 rounded-full"
//           style={{
//             background:
//               "linear-gradient(135deg, rgba(150,180,255,0.95), rgba(200,150,255,0.9))",
//             filter: "blur(48px)",
//             opacity: 0.6,
//             mixBlendMode: "screen",
//             pointerEvents: "none",
//           }}
//         />
//       </div>
//     </div>
//   );
// };

// export const Boxes = React.memo(BoxesCore);
// export default Boxes;
