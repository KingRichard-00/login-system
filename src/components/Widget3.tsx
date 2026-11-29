import { useState } from "react";

const Widget3 = () => {
  const [showIcon, setShowIcon] = useState(false);

  return (
    <div className="flex w-60 flex-col items-center bg-purple-300 rounded-lg p-4 m-4 gap-2">
      {showIcon && (
        <i className="fa-solid fa-face-smile-beam text-fuchsia-500 text-3xl"></i>
      )}
      <button
        onClick={() => setShowIcon(!showIcon)}
        className="bg-fuchsia-500 rounded-full px-4 py-2 text-white text-2xl"
      >
        Click Me!
      </button>
    </div>
  );
};

export default Widget3;
