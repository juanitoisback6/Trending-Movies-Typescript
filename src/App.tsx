  

import { useState } from "react";
import TrendingList from "./Components/TrendingList";
import './App.css'

interface MovieArray {
  title:string;
  releaseYear: number;
  imageUrl:string;
  altText:string;
}

export default function App() {

  const movieArray: MovieArray[] = [
  {
    title: "The Shawshank Redemption",
    releaseYear: 1994,
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/8/81/ShawshankRedemptionMoviePoster.jpg",
    altText: "Official movie poster for The Shawshank Redemption showing Andy Dufresne in the rain."
  },
  {
    title: "The Godfather",
    releaseYear: 1972,
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/1/1c/The_Godfather_poster.jpg",
    altText: "Classic poster of The Godfather with the iconic puppeteer logo."
  },
  {
    title: "Pulp Fiction",
    releaseYear: 1994,
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/3/3b/Pulp_Fiction_%281994%29_poster.jpg",
    altText: "Mia Wallace lying on a bed smoking, the iconic Pulp Fiction cover."
  },
  {
    title: "The Dark Knight",
    releaseYear: 2008,
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/1/1c/The_Dark_Knight_%282008_film%29.jpg",
    altText: "Batman standing in front of a burning building with the Bat-signal."
  },
  {
    title: "Inception",
    releaseYear: 2010,
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg",
    altText: "Dom Cobb and his team walking through a tilting city street."
  },
  {
    title: "The Matrix",
    releaseYear: 1999,
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/c/c1/The_Matrix_Poster.jpg",
    altText: "Neo and Trinity in black leather with green falling code in the background."
  },
  {
    title: "Interstellar",
    releaseYear: 2014,
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg",
    altText: "Astronaut Cooper walking on an icy planet with a spaceship above."
  },
  {
    title: "Parasite",
    releaseYear: 2019,
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/5/53/Parasite2019Poster.jpg",
    altText: "The Kim family and the Park family with black bars over their eyes."
  },
  {
    title: "Spirited Away",
    releaseYear: 2001,
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/d/db/Spirited_Away_Japanese_poster.png",
    altText: "Chihiro standing in front of Haku in his dragon form."
  },
  {
    title: "The Lion King",
    releaseYear: 1994,
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/3/3d/The_Lion_King_poster.jpg",
    altText: "Mufasa's face in the clouds looking down at Simba on Pride Rock."
  },
  {
    title: "Back to the Future",
    releaseYear: 1985,
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/d/d2/Back_to_the_Future.jpg",
    altText: "Marty McFly looking at his watch next to the DeLorean time machine."
  },
  {
    title: "Gladiator",
    releaseYear: 2000,
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/f/fb/Gladiator_%282000_film_poster%29.png",
    altText: "Maximus Decimus Meridius in his gladiator armor holding a sword."
  },
  {
    title: "Blade Runner 2049",
    releaseYear: 2017,
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/9/9b/Blade_Runner_2049_poster.png",
    altText: "Officer K standing in an orange-hued futuristic desert landscape."
  },
  {
    title: "Mad Max: Fury Road",
    releaseYear: 2015,
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/6/6e/Mad_Max_Fury_Road.jpg",
    altText: "Max and Furiosa standing in front of a massive war rig in the desert."
  },
  {
    title: "The Grand Budapest Hotel",
    releaseYear: 2014,
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/a/a6/The_Grand_Budapest_Hotel_Poster.jpg",
    altText: "Illustration of the pink Grand Budapest Hotel building."
  },
  {
    title: "Coco",
    releaseYear: 2017,
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/9/98/Coco_%282017_film%29_poster.jpg",
    altText: "Miguel holding a white guitar in the Land of the Dead."
  },
  {
    title: "Your Name",
    releaseYear: 2016,
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/3/3b/Your_Name_poster.png",
    altText: "Taki and Mitsuha separated by a comet-streaked sky."
  },
  {
    title: "Jurassic Park",
    releaseYear: 1993,
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/e/e7/Jurassic_Park_poster.jpg",
    altText: "The classic yellow and red T-Rex skeleton logo of Jurassic Park."
  },
  {
    title: "Whiplash",
    releaseYear: 2014,
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/0/01/Whiplash_poster.jpg",
    altText: "Andrew Neiman playing the drums intensely under a single spotlight."
  },
  {
    title: "Everything Everywhere All At Once",
    releaseYear: 2022,
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/1/1e/Everything_Everywhere_All_at_Once.jpg",
    altText: "Evelyn Wang surrounded by a chaotic and colorful multiverse collage."
  },
     {
    title: "The Grand Budapest Hotel",
    releaseYear: 2014,
    imageUrl: "https://upload.wikimedia.org/wikipedia/en/a/a6/The_Grand_Budapest_Hotel_Poster.jpg",
    altText: "Illustration of the pink Grand Budapest Hotel building."
  }
];
  
  const [movieData, setMovieData] = useState(movieArray);


  return <div><TrendingList movies={movieData} /></div>;
}
