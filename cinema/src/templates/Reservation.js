import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import Header from "../include/Header";
import "../css/Reservations.css";

function Reservation(){
  const { id } = useParams();
  const [movie, setMovie] = useState(null);     // { title, poster, show_date, show_time, name(상영관) ... }
  const [seat, setSeat]   = useState([]);       // [{ id, seat_rows, seat_cols }]
  const [session, setSession] = useState({ userid: 0, name: "" });

  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try{
        // 1) 세션 확인
        const s = await axios.get("http://192.168.0.57:80/api/session", { withCredentials: true });
        const a = s.data?.userid ? s.data : null;
        if (!a) {
          alert("로그인 해주세요");
          navigate("/login");
          return;
        }
        setSession(a);

        // 2) 예약 상세 / 좌석 로딩
        const [detailRes, seatRes] = await Promise.all([
          axios.get(`http://192.168.0.57:80/api/reservation/detail/${id}`, { withCredentials: true }),
          axios.get(`http://192.168.0.57:80/api/reservation/seat/${id}`,   { withCredentials: true }),
        ]);
        setMovie(detailRes.data);
        setSeat(seatRes.data || []);
      }catch(e){
        console.error(e);
      }
    })();
  }, [id, navigate]);

  if (!movie) return <p className="loading">로딩중...</p>;

  return (
    <>
      <Header />
      <div className="reservation-page">
        <div className="page-header">
          <h2>예매 상세</h2>
          <div className="sub">{session.name} 님</div>
        </div>

        <div className="detail-card">
          <div className="poster">
            <img src={`http://192.168.0.57:80/images/${movie.poster}`} alt="포스터" />
          </div>

          <div className="info">
            <h3 className="title">{movie.title}</h3>
            <div className="meta">
              <div><span className="label">상영일시</span><span className="value">{movie.show_date.slice(5)} / {movie.show_time.slice(0,5)}</span></div>
              <div><span className="label">상영관</span><span className="value">{movie.name}</span></div>
            </div>

            <div className="seats">
              <div className="seats-title">좌석</div>
              {seat.length === 0 ? (
                <div className="empty">좌석 정보가 없습니다.</div>
              ) : (
                <div className="seat-chips">
                  {seat.map(s => (
                    <span key={s.id} className="chip">
                      {s.seat_rows}-{s.seat_cols}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="actions">
              <Link className="btn btn-ghost" to="/mypage">마이페이지</Link>
              <button className="btn btn-primary" onClick={() => navigate('/')}>메인페이지로</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Reservation;
