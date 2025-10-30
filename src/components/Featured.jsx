import { motion, useAnimation } from "framer-motion";
import { useState } from "react";

function Featured() {
  const cards = [useAnimation(), useAnimation()];
  const [hovered, setHovered] = useState(null); // to track which card is hovered

  const handleHover = (index) => {
    setHovered(index);
    cards[index].start({ y: "0" });
  };

  const handleHoverEnd = (index) => {
    setHovered(null);
    cards[index].start({ y: "100%" });
  };

  return (
    <div className="w-full py-20">
      <div className="w-full px-20 border-b-[3px] border-zinc-800 pb-20">
        <h1 className="text-6xl font-light">Featured projects</h1>
      </div>

      <div className="px-20">
        <div className="cards w-full flex gap-10 mt-10">
          {/* First Card */}
          <motion.div
            onHoverStart={() => handleHover(0)}
            onHoverEnd={() => handleHoverEnd(0)}
            animate={{
              scale: hovered === 1 ? 0.9 : 1, // shrink if the other is hovered
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="cardcontainer rounded-lg relative w-1/2 h-[75vh] bg-zinc-900"
          >
            <h1 className="left-full top-1/2 -translate-x-1/2 -translate-y-1/2 absolute z-[9] leading-none text-8xl tracking-tighter flex font-semibold overflow-hidden text-yellow-500">
              {"GOOD MORNING".split("").map((item, index) => (
                <motion.span
                  key={index}
                  initial={{ y: "100%" }}
                  animate={cards[0]}
                  transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.01 }}
                  className="inline-block"
                >
                  {item}
                </motion.span>
              ))}
            </h1>
            <div className="card overflow-hidden w-full rounded-xl h-full">
              <img
                className="h-full w-full object-cover"
                src="https://ochi.design/wp-content/uploads/2023/08/Frame-3875-1326x1101.jpg"
                alt=""
              />
            </div>
          </motion.div>

          {/* Second Card */}
          <motion.div
            onHoverStart={() => handleHover(1)}
            onHoverEnd={() => handleHoverEnd(1)}
            animate={{
              scale: hovered === 0 ? 0.9 : 1, // shrink if the other is hovered
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="cardcontainer relative w-1/2 h-[75vh]"
          >
            <h1 className="right-full top-1/2 translate-x-1/2 -translate-y-1/2 flex font-semibold absolute z-[9] leading-none text-8xl overflow-hidden tracking-tighter text-indigo-800">
              {"GOOD EVENING".split("").map((item, index) => (
                <motion.span
                  key={index}
                  initial={{ y: "100%" }}
                  animate={cards[1]}
                  transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.01 }}
                  className="inline-block"
                >
                  {item}
                </motion.span>
              ))}
            </h1>
            <div className="w-full rounded-xl h-full overflow-hidden">
              <img
                className="h-full w-full object-cover"
                src="https://ochi.design/wp-content/uploads/2025/02/Vise_Front-1-1326x1101.png"
                alt=""
              />
            </div>
          </motion.div>
        </div>

        {/* Buttons */}
        <div className="w-full bg-zinc-900 flex mt-5 font-light">
          <div className="w-1/2 h-10 text-lg flex text-zinc-100">
            <button className="rounded-lg bg-white text-black flex items-center border-zinc-100 px-7">
              Pitchdeck
            </button>
          </div>
          <div className="text-black h-10 w-1/2 flex justify-evenly uppercase items-center justify-center">
            <button className="bg-white rounded-full px-5 py-1 uppercase text-base border-zinc-700">
              audit
            </button>
            <button className="bg-white py-1 text-base rounded-full uppercase px-5 border-zinc-700">
              copywriting
            </button>
            <button className="bg-white uppercase py-1 rounded-full text-base px-5 border-zinc-700">
              salesdeck
            </button>
            <button className="bg-white uppercase py-1 rounded-full text-base px-5 border-zinc-700">
              slidesdesign
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Featured;
