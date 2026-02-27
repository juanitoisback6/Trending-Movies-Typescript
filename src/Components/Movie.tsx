 
export interface MovieProps {

imageUrl: string;
altText: string;
title: string;
releaseYear: number;

}

export default function Movie(props:MovieProps) {
  return (
    <div>
      <div className="movie">
        <img src={props.imageUrl} alt={props.altText} />
        <div className="movie-info">
          <h3>{props.title}</h3>
          <h4>Released in {props.releaseYear}</h4>
        </div>
      </div>
    </div>
  );
}