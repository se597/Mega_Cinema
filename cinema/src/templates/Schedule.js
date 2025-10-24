import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import Header from "../include/Header.js";

import "../css/Schedule.css";

function Schedule() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [date, setDate] = useState([]);
  const [selectDate, setSelectDate] = useState("");
  const [time, setTime] = useState([]);
  const [session, setSession] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      const [movieres, dateres, sessionres] = await Promise.all([
        axios.get("http://192.168.0.57:80/api/movie/" + id),
        axios.get("http://192.168.0.57:80/api/showdate/" + id),
        axios.get('http://192.168.0.57/api/session'),
      ]);
      setMovie(movieres.data);
      setSession(sessionres.data);

      // 중복 제거 + 정렬(옵션)
      const dates = Array.from(new Set(dateres.data.map((x) => x.show_date))).sort();
      setDate(dates);
      if (!selectDate && dates.length > 0) setSelectDate(dates[0]); // 첫 날짜 자동 선택
    })();
  }, [id]);

  useEffect(() => {
    if (!selectDate) return;
    axios
      .get(`http://192.168.0.57:80/api/showtime/${id}/${selectDate}`)
      .then((res) => setTime(res.data));
  }, [selectDate, id]);

  const handleSubmit = (s_id) => {
    if(!session?.userid){
      alert('로그인 후 진행해주세요.')
    } else {
    navigate(`/seat/${s_id}`);
    }
  };

  if (!movie) return <p className="loading">로딩중...</p>;

  return (
    <>
    <Header />
    <div className="schedule-page">
      <div className="header">
        <h2>{movie.title}</h2>
      </div>

      <div className="content-grid">
        <div className="poster">
          <img src={`http://192.168.0.57:80/images/${movie.poster}`} alt={movie.title} />
        </div>

        <div className="selectors">
          <div className="date-card">
            <h3>날짜 선택</h3>
            <div className="date-list">
              {date.map((d) => (
                <button key={d} type="button" className={`date-btn ${d === selectDate ? "active" : ""}`} onClick={() => setSelectDate(d)} title={d} >
                  {d.slice(5)}
                </button>
              ))}
              {date.length === 0 && <div className="empty">선택 가능한 날짜가 없습니다.</div>}
            </div>
          </div>

          <div className="time-card">
            <h3>시간 선택</h3>
            {time.length === 0 ? (
              <div className="empty">해당 날짜의 상영 시간이 없습니다.</div>
            ) : (
              <div className="time-grid">
                {time.map((t) => (
                  <button key={t.id} type="button" className="time-item" onClick={() => handleSubmit(t.id)} title={`${t.show_time} - ${t.name}`} >
                    <div className="time">{t.show_time.slice(0, 5)}</div>
                    <div className="theater">{t.name}</div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <button type="button" className="back-btn" onClick={() => navigate(-1)}>뒤로가기</button>
    </div>
    </>
  );
}
export default Schedule;
