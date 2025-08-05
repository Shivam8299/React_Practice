import React from 'react'
import { Route, Router,Routes } from 'react-router-dom'
import Home from './components/Home'
import Chips from './pages/Chips'
import Accordion from './pages/Accordion'
import GetDay from './pages/GetDay'
import ReadMore from './pages/ReadMore'

function App() {
  const items = [
  {
    title: "JavaScript Basics",
    content: "Learn variables, functions, and loops in JavaScript."
  },
  {
    title: "React.js Overview",
    content: "Understand components, state, and props in React."
  },
  {
    title: "Node.js",
    content: "Basics of server-side development with Node.js."
  },
  {
    title: "Full-Stack Development",
    content: "Build full-stack apps with React and Node.js."
  },
];
let text = "React is a popular JavaScript library developed by Facebook for building user interfaces, especially single-page applications. It allows developers to create reusable UI components that efficiently update and render as data changes. One of React’s key features is the virtual DOM, which improves performance by minimizing direct manipulation of the actual DOM."
  return (
    <div >
      <div className="my-6 text-center ">
        <h1 className="text-4xl font-serif font-medium text-gray-700">
          <span className="text-amber-900">React </span>
          Practice Set
        </h1>
      </div>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/chips' element={<Chips/>}/>
        <Route path='/accordion' element={<Accordion items={items}/>}/>
        <Route path='/getday' element={<GetDay />}/>
        <Route path='/readmore' element={<ReadMore text={text} />}/>

      </Routes>
    </div>
  )
}

export default App