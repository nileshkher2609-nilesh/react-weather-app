import React from 'react'
import { useState } from 'react'

const SearchBar = ({onSearch}) => {
  const[input , setInput] = useState("")

  const handleSubmit = (e)=>{
    e.preventDefault()
    if(input.trim()){
      onSearch(input)
      setInput("")
    }
  }
  return (
    <form onSubmit={handleSubmit} className=''>
      <input type="text" 
        value={input}
        placeholder="Enter City..."
        onChange={(e) => setInput(e.target.value)}
      />
      <button className="bg-blue-500 text-white px-4 py-2 rounded">
        Search
      </button>
    </form>
  )
}

export default SearchBar