import React from "react";

function Background() {
  return (
    <>
      <div className="fixed z-[10] w-full h-screen" />

      {/* Top Label */}
      <div className="absolute top-[5%] text-lg w-full py-10 flex justify-center text-zinc-300 font-semibold z-[20]">
        Documents
      </div>

      {/* Background Text */}
      <h1 className="absolute text-[13vw] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 leading-none tracking-tighter font-semibold text-white opacity-10 select-none pointer-events-none z-[10]">
        Docs
      </h1>
    </>
  );
}

export default Background;
