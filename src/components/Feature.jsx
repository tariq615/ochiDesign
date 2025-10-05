import { useAnimation, motion } from "framer-motion";

function Feature() {
  const cards = [useAnimation(), useAnimation(),useAnimation(),useAnimation()];

  const handleHover = (index) => {
    cards[index].start({ y: 0, opacity: 1 });
  };

  const handleHoverEnd = (index) => {
    cards[index].start({ y: "-100%", opacity: 0 });
  };

  return (
    <div className="w-full bg-zinc-100 overflow-hidden">
      <div className="text-zinc-900 text-[8vw] md:text-[3.5vw] pt-16 md:pt-28 px-6 md:pl-14 font-semibold border-b-[1px] border-zinc-400 pb-6 md:pb-10">
        <h1>Featured projects</h1>
      </div>
      
      {/* First Row */}
      <div className="cards flex flex-col md:flex-row gap-5 w-full min-h-[50vh] md:h-[98vh] px-6 md:px-14 py-8 md:py-12 overflow-hidden">
        <motion.div
          onHoverStart={() => handleHover(0)}
          onHoverEnd={() => handleHoverEnd(0)}
          className="card1 relative w-full md:w-1/2 mb-8 md:mb-0"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-zinc-900"></div>
            <h1 className="text-[4vw] md:text-[1.1vw]">FYDE</h1>
          </div>
          <h1 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 md:left-full md:top-1/2 md:-translate-x-1/2 text-[#CDEA68] text-[15vw] md:text-8xl tracking-tighter leading-none z-[9] pointer-events-none">
            {"FYDE".split("").map((item, index) => (
              <motion.span
                key={index}
                initial={{ y: "-100%", opacity: 0 }}
                animate={cards[0]}
                transition={{ duration: ".5" }}
              >
                {item}
              </motion.span>
            ))}
          </h1>
          <div>
            <img
              className="w-full h-full rounded-lg"
              src="https://ochi.design/wp-content/uploads/2023/10/Fyde_Illustration_Crypto_2-663x551.png"
              alt="FYDE Project"
            />
          </div>
        </motion.div>

        <motion.div
          onHoverStart={() => handleHover(1)}
          onHoverEnd={() => handleHoverEnd(1)}
          className="relative card2 w-full md:w-1/2"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-zinc-900"></div>
            <h1 className="text-[4vw] md:text-[1.1vw]">VISE</h1>
          </div>
          <h1 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 md:right-full md:top-1/2 md:translate-x-1/2 text-[#CDEA68] text-[15vw] md:text-8xl tracking-tighter leading-none z-[9] pointer-events-none">
            {"VISE".split("").map((item, index) => (
              <motion.span
                key={index}
                initial={{ y: "-100%", opacity: 0 }}
                animate={cards[1]}
                transition={{ duration: ".5" }}
              >
                {item}
              </motion.span>
            ))}
          </h1>
          <div>
            <img
              className="w-full h-full rounded-lg"
              src="https://ochi.design/wp-content/uploads/2022/09/Vise_front2-663x551.jpg"
              alt="VISE Project"
            />
          </div>
        </motion.div>
      </div>

      {/* Second Row */}
      <div className="cards2 flex flex-col md:flex-row gap-5 w-full min-h-[50vh] md:h-[98vh] px-6 md:px-14 py-8 md:py-12 overflow-hidden">
        <motion.div
          onHoverStart={() => handleHover(2)}
          onHoverEnd={() => handleHoverEnd(2)}
          className="card1 relative w-full md:w-1/2 mb-8 md:mb-0"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-zinc-900"></div>
            <h1 className="text-[4vw] md:text-[1.1vw]">TRAWA</h1>
          </div>
          <h1 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 md:left-full md:top-1/2 md:-translate-x-1/2 text-[#CDEA68] text-[15vw] md:text-8xl tracking-tighter leading-none z-[9] pointer-events-none">
            {"TRAWA".split("").map((item, index) => (
              <motion.span
                key={index}
                initial={{ y: "-100%", opacity: 0 }}
                animate={cards[2]}
                transition={{ duration: ".5" }}
              >
                {item}
              </motion.span>
            ))}
          </h1>
          <div>
            <img
              className="w-full h-full rounded-lg"
              src="https://ochi.design/wp-content/uploads/2023/08/Frame-3875-663x551.jpg"
              alt="TRAWA Project"
            />
          </div>
        </motion.div>

        <motion.div
          onHoverStart={() => handleHover(3)}
          onHoverEnd={() => handleHoverEnd(3)}
          className="relative card2 w-full md:w-1/2"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-zinc-900"></div>
            <h1 className="text-[4vw] md:text-[1.1vw]">PREMIUM</h1>
          </div>
          <h1 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 md:right-full md:top-1/2 md:translate-x-1/2 text-[#CDEA68] text-[15vw] md:text-8xl tracking-tighter leading-none z-[9] pointer-events-none">
            {"PREMIUM".split("").map((item, index) => (
              <motion.span
                key={index}
                initial={{ y: "-100%", opacity: 0 }}
                animate={cards[3]}
                transition={{ duration: ".5" }}
              >
                {item}
              </motion.span>
            ))}
          </h1>
          <div>
            <img
              className="w-full h-full rounded-lg"
              src="https://ochi.design/wp-content/uploads/2022/12/PB-Front-4-663x551.png"
              alt="PREMIUM Project"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Feature;