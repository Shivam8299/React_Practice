import React, { useState } from "react";

function Chips() {
  const [inputVal, setInputVal] = useState("");
  const [data, setData] = useState([]);
  const saveInput = (e) => {
    if (e.key === "Enter" && inputVal.trim() !== "") {
      let val = e.target.value;
      setData([...data, val]);
      setInputVal("");
    }
  };
  const handleInput = (e) => {
    setInputVal(e.target.value);
  };
  const deleteItem = (val)=>{
    let element = data.filter((item, index)=>index !==val)
    setData(element);
  }
  return (
    <div>
      <div className="text-center py-5 px-2">
        <p className="text-2xl font-semibold mb-6 text-blue-600">Chips Input</p>
        <input
          type="text"
          value={inputVal}
          onChange={handleInput}
          onKeyDown={saveInput}
          placeholder="Type a chip and press tag"
          className="outline-none border rounded p-3 w-full md:w-96"
        />
      </div>
      <div className="flex flex-wrap gap-8 justify-center mt-8">
        {data.map((item,index)=>(
            <div key={index}>
                <p className="bg-gray-300 rounded-full px-2 py-1 text-base  ">
                {item} 
                <span 
                onClick={()=>deleteItem(index)}
                className="text-red-700 text-base px-2 cursor-pointer">X</span>
                </p>
            </div>
        ))}
      </div>
    </div>
  );
}

export default Chips;
