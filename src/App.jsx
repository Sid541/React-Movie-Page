import { useState } from 'react'
import './App.css'
import Button from './components/Button'
import MovieList from './components/MovieList'
function App() {
  const [genre,setGenre] = useState("All");
  return (
    <>
    <div className='flex justify-center pt-10'>
      <h1 className='text-4xl font-bold'>Top 15 Movies of All Time</h1>
    </div>
    <div className='flex justify-center pt-10'>
      <div className='w-4xl h-[160px] bg-gray-100'>
        <h1 className='text-3xl font-bold pt-5 pl-5'>Filter By Game</h1>
        <div className='flex justify-evenly pt-5 items-center '>
          <Button setGenre={setGenre}/>
        </div>
    </div>
    </div>
    <div className='flex justify-center pt-10'>
<MovieList genre={genre}/>
    </div>
      
    </>
  )
}

export default App
