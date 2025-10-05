
function Cards() {
  return (
    <div className="w-full min-h-screen bg-zinc-100 flex flex-col md:flex-row items-center justify-center px-6 md:px-14 gap-5 py-10 md:py-0">
      <div className="relative rounded-xl w-full md:w-1/2 h-[40vh] md:h-[60vh] bg-[#004D43] flex items-center justify-center">
        <img className="w-[20vw] md:w-[10vw]" src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="Logo 1" />
        <button className="py-1 px-3 border-[1px] border-[#CDEA68] rounded-full text-[#CDEA68] absolute left-5 md:left-10 bottom-5 md:bottom-10 font-semibold text-sm md:text-base">
          &copy;2019-2022
        </button>
      </div>
      <div className="w-full md:w-1/2 h-[40vh] md:h-[60vh] flex flex-col md:flex-row gap-5">
        <div className="relative rounded-xl w-full md:w-1/2 h-full bg-[#000000] flex items-center justify-center">
          <img className="w-[20vw] md:w-[10vw]" src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg" alt="Logo 2" />
          <button className="py-1 px-3 border-[1px] border-zinc-100 rounded-full text-zinc-100 absolute left-5 md:left-10 bottom-5 md:bottom-10 font-semibold text-sm md:text-base text-center">
            RATING 5.0 ON CLUTCH
          </button>
        </div>
        <div className="relative rounded-xl w-full md:w-1/2 h-full bg-[#212121] flex items-center justify-center">
          <img className="w-[15vw] md:w-[7vw]" src="https://ochi.design/wp-content/uploads/2022/04/logo003.png" alt="Logo 3" />
          <button className="py-1 px-3 border-[1px] border-zinc-100 rounded-full text-zinc-100 absolute left-5 md:left-10 bottom-5 md:bottom-10 font-semibold text-sm md:text-base text-center">
            BUSINESS BOOTCAMP ALUMNI
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cards;