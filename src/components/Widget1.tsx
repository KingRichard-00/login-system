import { useState } from "react";
import { Smile } from "lucide-react";

const Widget1 = () => {
  const [showIcon, setShowIcon] = useState(false);

  return (
    <div className="flex w-60 flex-col items-center bg-teal-300 rounded-lg p-4 m-4 gap-2">
      {showIcon ? <Smile className="text-teal-500" size={48} /> : null}
      <button
        onClick={() => setShowIcon(!showIcon)}
        className="cursor-pointer bg-teal-500 rounded-full px-4 py-2 text-white text-2xl"
      >
        Click Me!
      </button>
    </div>
  );
};

export default Widget1;
