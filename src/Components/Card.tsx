import { useState } from "react";

interface TextProps {
  p: string;
  children: React.ReactNode;
  isOpen: boolean;
  onClick: () => void;
}

function Card({ p, children, isOpen, onClick }: TextProps) {
  //   const [click, setclick] = useState(false);

  return (
    <>
      <div className="w-[620px] h-auto bg-white  flex flex-col items-center justify-between p-[30px] rounded-[15px] text-[20px] shadow-2xl shadow-gray-500  ">
        <div className="flex flex-row justify-between items-center  w-full">
          <p>{p}</p>

          <button
            className="w-[30px] h-[40px] flex justify-center items-center border-2 border-[#C59D5F] text-[#C59D5F] text-[20px] cursor-pointer"
            onClick={onClick}
          >
            {isOpen ? "-" : "+"}
          </button>
        </div>

        {isOpen && (
          <div className="text-gray-600 block  text-sm mt-2 flex flex-col text-[15px] gap-[10px]">
            <div className="border-1 border-black w-[100%] h-[1px]"></div>
            {children}
          </div>
        )}
      </div>
    </>
  );
}

export default Card;
