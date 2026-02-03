const MovieList = ({ genre = "All" }) => {

  const AllMovies = [
    { title: "The Shawshank Redemption", genre: "Drama", year: 1994 },
    { title: "The Godfather", genre: "Crime", year: 1972 },
    { title: "The Dark Knight", genre: "Action", year: 2008 },
    { title: "12 Angry Men", genre: "Drama", year: 1957 },
    { title: "Schindler's List", genre: "Drama", year: 1993 },
    { title: "The Lord of the Rings", genre: "Fantasy", year: 2003 },
    { title: "The Good, the Bad and the Ugly", genre: "Western", year: 1966 },
    { title: "Forrest Gump", genre: "Drama", year: 1994 },
    { title: "Inception", genre: "Science Fiction", year: 2010 },
    { title: "The Matrix", genre: "Science Fiction", year: 1999 },
    { title: "The Silence of the Lambs", genre: "Thriller", year: 1991 },
    { title: "Saving Private Ryan", genre: "War", year: 1998 },
    { title: "Jurassic Park", genre: "Science Fiction", year: 1993 },
    { title: "Terminator 2", genre: "Science Fiction", year: 1991 },
    { title: "The Lion King", genre: "Animation", year: 1994 },
  ]

  const filteredMovies =
    genre === "All"
      ? AllMovies
      : AllMovies.filter(movie => movie.genre === genre)

  return (
    <table className="border border-gray-400 max-w-4xl w-full border-collapse">
      <thead>
        <tr className="bg-gray-300 divide-x divide-gray-400">
          <th className="pl-3 py-2 text-left">Title</th>
          <th className="pl-3 py-2 text-left">Genre</th>
          <th className="pl-3 py-2 text-left">Year</th>
        </tr>
      </thead>

      <tbody>
        {filteredMovies.map((movie, idx) => (
          <tr key={idx} className="border-t divide-x divide-gray-400">
            <td className="pl-3 py-2">{movie.title}</td>
            <td className="pl-3 py-2">{movie.genre}</td>
            <td className="pl-3 py-2">{movie.year}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default MovieList
