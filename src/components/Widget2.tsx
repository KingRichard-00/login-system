import { useState } from "react";

const Widget2 = () => {
  const [changeColor, setterColorFunc] = useState(false);

  return (
    <div className="flex w-60 flex-col items-center bg-blue-300 rounded-lg p-4 m-4 gap-2">
      <button
        onClick={() => setterColorFunc(!changeColor)}
        className={
          "rounded-full px-4 py-2 text-white text-2xl " +
          (changeColor ? "bg-orange-500" : "bg-blue-500")
        }
      >
        Click Me!
      </button>
    </div>
  );
};
export default Widget2;
