import React, { useRef } from "react";
import Card from "./Card";

function Forground() {
  const ref = useRef(null);

  const data = [
    {
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      filesize: ".9mb",
      close: true,
      tag: { isOpen: true, tagTitle: "Download Now", tagColor: "sky" }
    },
    {
      desc: "Another file with a longer description here.",
      filesize: "1.5mb",
      close: false,
      tag: { isOpen: true, tagTitle: "Download", tagColor: "green" }
    },
    {
      desc: "Secure file ready for download. Encrypted and verified.",
      filesize: "2.2mb",
      close: false,
      tag: { isOpen: true, tagTitle: "Secure Download", tagColor: "red" }
    }
  ];

  return (
    <div
      ref={ref}
      className="fixed top-0 left-0 z-[30] w-full h-full pointer-events-none flex items-center justify-center gap-6"
    >
      {data.map((item, index) => (
        <div className="pointer-events-auto" key={index}>
          <Card data={item} reference={ref} />
        </div>
      ))}
    </div>
  );
}

export default Forground;
