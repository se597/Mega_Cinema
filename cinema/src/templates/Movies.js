import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "../css/Admin_page.css";
import Header from "../include/Header";

function Movies(){
    const[movies, setMovies] = useState([]);

    useEffect(() => {
        axios.get('http://192.168.0.57/api/movies').then((response) =>{
            setMovies(response.data);
        });
    }, []);
    

    if(!movies) {
        return <p>로딩중...</p>
    }

    return(
        <>
        <Header />
        <div className="admin-page">
            <div className="page-header">
                <h2>영화 목록</h2>
            </div>

            {movies.length === 0 ? (
                <p>준비중 입니다...</p>
            ) : (
                <div className="movie-grid">
                {movies.map((m) => (
                    <div key={m.id} className="movie-card">
                        <div><img src={`http://192.168.0.57:80/images/${m.poster}`} width="358px" heigth="512px" alt="포스터"/></div>
                        <h3>{m.title}</h3>
                        <p className="description" style={{ height: 100, overflowY: 'auto', lineHeight: 1.6 }}>{m.description}</p>
                        <Link to={`/schedule/${m.id}`} className="detail-btn">상세보기</Link>
                    </div> 
                ))}
                </div>
                
            )};
        </div>
        </>
    )
};

export default Movies;