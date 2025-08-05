import React, { useState } from "react";

function Chips() {
  const [inputVal, setInputVal] = useState("");
  const [data, setData] = useState([]);

  const saveInput = (e) => {
    if (e.key === "Enter" && inputVal.trim() !== "") {
      setData([...data, inputVal.trim()]);
      setInputVal("");
    }
  };

  const handleInput = (e) => {
    setInputVal(e.target.value);
  };

  const deleteItem = (val) => {
    const updated = data.filter((_, index) => index !== val);
    setData(updated);
  };

  return (
    <div className="min-h-screen flex flex-col items-center pt-10 px-4">
      <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-semibold text-blue-600 text-center mb-6">
          Chips Input
        </h2>
        <input
          type="text"
          value={inputVal}
          onChange={handleInput}
          onKeyDown={saveInput}
          placeholder="Type something and press Enter"
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        />
      </div>

      {data.length > 0 && (
        <div className="flex flex-wrap gap-3 justify-center mt-6 px-2">
          {data.map((item, index) => (
            <div
              key={index}
              className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full flex items-center gap-2 shadow-sm"
            >
              <span className="text-sm font-medium">{item}</span>
              <button
                onClick={() => deleteItem(index)}
                className="text-red-600 hover:text-red-800 font-bold focus:outline-none"
                title="Remove"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Chips;
