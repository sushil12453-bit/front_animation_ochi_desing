import { motion, useAnimation } from "framer-motion";
import { useState } from "react";

function FeaturedB() {
  const cards = [useAnimation(), useAnimation()];
  const [hovered, setHovered] = useState(null);

  const handleHover = (index) => {
    setHovered(index);
    cards[index].start({ y: "0%" });
  };

  const handleHoverEnd = (index) => {
    setHovered(null);
    cards[index].start({ y: "100%" });
  };

  return (
    <div className="w-full px-20 h-screen bg-zinc-900 flex items-center">
      <div className="flex gap-10 w-full">
        {/* ==================== CARD 1 ==================== */}
        <motion.div
          onHoverStart={() => handleHover(0)}
          onHoverEnd={() => handleHoverEnd(0)}
          animate={{
            scale: hovered === 1 ? 0.9 : 1,
            opacity: hovered === 1 ? 0.6 : 1,
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative w-1/2 rounded-lg h-[75vh] bg-zinc-900 overflow-hidden"
        >
          {/* TEXT (Fixed Positioning) */}
          <div className="absolute inset-0 flex items-center justify-center z-[9] overflow-hidden">
            <h1 className="text-8xl font-semibold tracking-tighter flex text-yellow-500 leading-none">
              {"Ashish".split("").map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ y: "100%" }}
                  animate={cards[0]}
                  transition={{
                    ease: [0.22, 1, 0.36, 1],
                    delay: index * 0.03,
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </h1>
          </div>

          {/* IMAGE */}
          <motion.img
            src="https://ochi.design/wp-content/uploads/2022/06/Frame-3876-1326x1101.jpg"
            alt=""
            className="h-full w-full object-cover"
          />
        </motion.div>

        {/* ==================== CARD 2 ==================== */}
        <motion.div
          onHoverStart={() => handleHover(1)}
          onHoverEnd={() => handleHoverEnd(1)}
          animate={{
            scale: hovered === 0 ? 0.9 : 1,
            opacity: hovered === 0 ? 0.6 : 1,
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative w-1/2 rounded-lg h-[75vh] bg-zinc-900 overflow-hidden"
        >
          {/* TEXT (Fixed Positioning) */}
          <div className="absolute inset-0 flex items-center justify-center z-[9] overflow-hidden">
            <h1 className="text-8xl font-semibold tracking-tighter flex text-yellow-500 leading-none">
              {"Rishabh".split("").map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ y: "100%" }}
                  animate={cards[1]}
                  transition={{
                    ease: [0.22, 1, 0.36, 1],
                    delay: index * 0.03,
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </h1>
          </div>

          {/* IMAGE */}
          <motion.img
            src="https://ochi.design/wp-content/uploads/2025/02/Fyde_Front-1-1326x1101.png"
            alt=""
            className="h-full w-full object-cover"
          />
        </motion.div>
      </div>
    </div>
  );
}

export default FeaturedB;
