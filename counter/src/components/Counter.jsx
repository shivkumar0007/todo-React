import React, { useState } from "react";

const Counter = () => {
 
  const [count, setCount] = useState(0);
const [defaultValue, setDefaultValue] = useState(1);
  function increamentValue(e){
  let value = Number(e.target.value);
  if(value===0 || value==""){
    setDefaultValue(1);
  }else{
    setDefaultValue(value);
  }
  }
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg flex flex-col items-center gap-6 w-[350px]">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setCount(count + defaultValue)}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
          >
            Add
          </button>

          <h3 className="text-3xl font-bold">{count}</h3>

          <button
            onClick={() => setCount(count - defaultValue)}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
          >
            Minus
          </button>
        </div>

        <input
        onChange={(e)=>{increamentValue(e)}}
          type="number"
          placeholder="Increment value"
          className="border border-gray-300 rounded-lg px-4 py-2 w-full outline-none focus:ring-2"
        />
      </div>
    </div>
  );
};

export default Counter;
