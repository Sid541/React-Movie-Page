
const Button = ({setGenre="All"}) => {
  const Genres = ["Drama", "Crime", "Action", "Fantasy", "Western", "Science Fiction", "Thriller", "War", "Animation",];
  
  return (
    <>
      {Genres.map((genre, idx) => {
        return (
          <button onClick={()=>setGenre(genre)} key={idx} className="bg-gray-300 px-3 py-3 border rounded-2xl border-none font-bold cursor-pointer hover:bg-gray-400">{genre}</button>
        )
      })}
    </>
  )
}

export default Button