import React, { useState } from 'react';

function ReadMore({ text, maxLength = 100 }) {
  const [expand, setExpand] = useState(false);

  return (
    <div className="px-4 py-6 w-full md:w-[600px] text-center mx-auto mt-12 bg-white shadow-2xl rounded-2xl transition-all duration-300">
      <h1 className="font-bold text-4xl mb-6 text-gray-800">Read More Toggle</h1>

      <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-4">
        {expand ? text : text.slice(0, maxLength) + '...'}
      </p>

      <button
        onClick={() => setExpand(!expand)}
        className="px-6 py-2 text-white bg-blue-600 hover:bg-blue-700 transition-all duration-200 font-medium rounded-md"
      >
        {expand ? 'Read Less' : 'Read More'}
      </button>
    </div>
  );
}

export default ReadMore;
