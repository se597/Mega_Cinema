import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Header from "../include/Header";
import "../css/Mypage.css";

function Mypage(){
    const [movies, setMovies] = useState(null); // null = 로딩중
    const [session, setSession] = useState({ userid: 0, name: "" });
    const navigate = useNavigate();

    useEffect(() => {
        (async () => {
            try {
                const s = await axios.get("http://192.168.0.57:80/api/session", { withCredentials: true });
                const a = s.data?.userid ? s.data : null;
                if (!a) {
                    alert("로그인 해주세요");
                    navigate("/login");
                return;
                }
                setSession(a);

                const res = await axios.get(`http://192.168.0.57:80/api/reservation/movie/${a.userid}`, { withCredentials: true } );
                setMovies(res.data || []);
            } catch (e) {
                console.error(e);
                setMovies([]); // 실패 시 빈 배열로
            }
        })();
    }, [navigate]);

    if (movies === null) return <p className="loading">로딩중...</p>;

    return (
        <>
        <Header />
        <div className="mypage">
            <div className="page-header">
                <h2>{session.name} 님의 예매 현황</h2>
                <button className="btn btn-ghost" onClick={() => navigate("/detail")}> 개인정보 변경 </button>
            </div>

        {movies.length === 0 ? (
            <div className="empty">예매 목록이 없습니다.</div>
        ) : (
            <div className="card-grid">
                {movies.map((m) => (
                    <div key={m.id} className="card">
                        <img src={`http://192.168.0.57:80/images/${m.poster}`} alt="포스터" />
                        <div className="card-body">
                            <h3 className="title">{m.title}</h3>
                            <div className="meta">
                            <span>{m.show_date.slice(5)}</span>
                            <span>{m.show_time.slice(0,5)}</span>
                        </div>
                            <Link className="btn btn-primary block" to={`/reservation/${m.id}`}>
                                예매 상세정보
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        )}
        </div>
        </>
    );
}

export default Mypage;
