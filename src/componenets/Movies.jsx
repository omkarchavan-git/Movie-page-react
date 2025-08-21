import React, { useState } from 'react'
import { movies_data } from './movies_data.js'
import './movies.css'

const Movies = () => {

    const [movieList, setMovieList] = useState(movies_data);

    // filter data 
    const filterBycategory = (cat) => {
        setMovieList(movies_data.filter((data) => data.category == cat))
    }

    return (
        <>
            <div className='nav'>
                <button onClick={()=> setMovieList(movies_data)} type="button" class="btn btn-outline-primary">All</button>
                <button onClick={()=> filterBycategory("Action")} type="button" class="btn btn-outline-light">Action</button>
                <button onClick={()=> filterBycategory("Thriller")} type="button" class="btn btn-outline-success">Thriller</button>
                 <button onClick={()=> filterBycategory("Animation")} type="button" class="btn btn-outline-warning">Animation</button>
                <button onClick={()=> filterBycategory("Sci-Fi")} type="button" class="btn btn-outline-info">Sci-fi</button>
                <button onClick={()=> filterBycategory("Horror")} type="button" class="btn btn-outline-danger">Horror</button>
             </div>
            <div className='moviesContainer'>

                {movieList.map((movies_data) =>
                    <div key={movies_data.id} className='mainPoster'>
                        <div className='poster'>
                            <img src={movies_data.poster_path} alt='Loading' style={{ width: '250px' }} />
                        </div>
                        <h4 className='title'>{movies_data.title} </h4>
                        <p className='releaseDate'> {movies_data.release_date} </p>
                    </div>
                )}
            </div>
        </>
    )
}

export default Movies
