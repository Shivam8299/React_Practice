import React, { useState } from 'react';

function GetDay() {
  const [dateInput, setDateInput] = useState('');
  const [result, setResult] = useState('');

  const handleDate = (e) => setDateInput(e.target.value);

  const findWeekDay = () => {
    if (!dateInput) return;
    const date = new Date(dateInput);
    const options = { weekday: 'long' };
    const dayName = date.toLocaleString('en-US', options);
    setResult(dayName);
  };

  return (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200 p-6'>
      <div className='bg-white w-full max-w-md rounded-3xl shadow-2xl px-8 py-10 text-center'>
        <h1 className='text-4xl font-bold text-gray-800 mb-6'>Get the Weekday</h1>

        <input
          type='date'
          value={dateInput}
          onChange={handleDate}
          className='w-full border border-gray-300 rounded-xl p-3 text-gray-700 text-lg mb-6 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition'
        />

        <button
          onClick={findWeekDay}
          className='w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-xl shadow-md transition duration-300 ease-in-out'
        >
          Find Day
        </button>

        {result && (
          <div className='mt-8'>
            <p className='text-lg text-gray-700 font-medium'>
              The selected date falls on
            </p>
            <p className='text-2xl font-bold text-green-600 mt-2'>{result}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default GetDay;
