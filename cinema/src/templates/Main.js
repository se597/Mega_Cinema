import axios from "axios";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Header from "../include/Header.js";
import "../css/Main.css";

function Main() {
    const[movies, setMovies] = useState([]);
    

    useEffect(() => {     
        axios.get('http://192.168.0.57/api').then((response) =>{
            setMovies(response.data);
        });
    }, []);



    if(!movies) {
        return <p>로딩중...</p>
    }

    return(
        <>
        <Header/>
        <h2 className="section-title">인기 상영작</h2>
        <div className="movie-container">
            {movies.length === 0 ? (
                <p>준비중 입니다...</p>
            ) : (
                movies.map((m) => (
                    <div key={m.id} className="movie-card">
                        <img src={`http://192.168.0.57:80/images/${m.poster}`} width="358px" height="512px" alt="포스터"/>
                        <h3>{m.title}</h3>
                        <p className="description"  style={{ height: 100, overflowY: 'auto', lineHeight: 1.6 }}>{m.description}</p>
                        <Link className="reserve-btn" to={`/schedule/${m.id}`}>예매하기</Link>
                    </div>
                ))
            )}
        </div>
        </>
    );

};

export default Main;