"use client";
import Widget1 from "@/components/Widget1";
import Widget2 from "@/components/Widget2";
import Widget3 from "@/components/Widget3";
import { useState } from "react";

const App = () => {
  const [toggleSwitch, setToggleSwitch] = useState(false);

  return (
    <div
      className={
        "flex flex-col items-center justify-center h-screen " +
        (toggleSwitch ? "bg-yellow-400" : "bg-white")
      }
    >
      <div>
        <Widget1 />
        <Widget2 />
        <Widget3 />
      </div>
      <div className="flex flex-col mt-4">
        <button
          onClick={() => setToggleSwitch(!toggleSwitch)}
          className={
            "h-4 w-4 " + (toggleSwitch ? "bg-stone-300" : "bg-gray-700")
          }
        ></button>
        <button
          onClick={() => setToggleSwitch(!toggleSwitch)}
          className={
            "h-4 w-4 " + (toggleSwitch ? "bg-gray-700" : "bg-stone-300")
          }
        ></button>
      </div>
    </div>
  );
};

export default App;
