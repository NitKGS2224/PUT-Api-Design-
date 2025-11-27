import React from 'react'
import CreatePost from './CreatePost'
import Success from './Success'
import { Route ,Routes } from 'react-router-dom'
import { Link } from 'react-router-dom'

export default function App() {

  
  return (
    <div>

<nav>
  <Link to="/" >Home</Link>
  <Link to="/create">Create</Link>
</nav>

      <Routes>
<Route path="/" element={<CreatePost></CreatePost>}/>
<Route path="/create" element={<CreatePost></CreatePost>}/>
<Route path="/success" element={<Success></Success>}/>

      </Routes>
      
    </div>
  )
}
