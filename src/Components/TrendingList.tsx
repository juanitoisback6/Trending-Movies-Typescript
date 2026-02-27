import Movie, { type MovieProps } from "./Movie"

export interface TrendingListProps{

  movies: MovieProps[];

}
 
export default function TrendingList(props:TrendingListProps) {

  return (
 
    <div>
    <div className="trending">
  <h2>Trending Now</h2>
  <div className="movie-list">
    {props.movies.map(function(movie) {
      return <Movie title={movie.title} releaseYear={movie.releaseYear} imageUrl={movie.imageUrl} altText={movie.altText} />
    })}
  </div>
</div>  
    </div>
  );
}
