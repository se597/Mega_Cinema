import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import "../css/Admin_detail.css";
import Header from "../include/Header";

function Admin_detail() {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [schedule, setSchedule] = useState([]);
    const [theater, setTheater] = useState([]);

    const [theaterId, setTheaterId] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const navigate = useNavigate();


    useEffect(() => {
        console.log(id);
        (async () => {
            const [movieres, scheduleres, theaterres] = await Promise.all([
                axios.get('http://192.168.0.57:80/api/movie/' + id),
                axios.get('http://192.168.0.57:80/api/schedule/' + id),
                axios.get('http://192.168.0.57:80/api/theaters'),
            ]);
            setMovie(movieres.data);
            setSchedule(scheduleres.data);
            setTheater(theaterres.data);
        })();
    }, []);

    const fetchData = async () => {
        const [movieres, scheduleres] = await Promise.all([
                axios.get('http://192.168.0.57:80/api/movie/' + id),
                axios.get('http://192.168.0.57:80/api/schedule/' + id),
            ]);
            setMovie(movieres.data);
            setSchedule(scheduleres.data);
    };

    function DeleteMovie(id){
        axios.delete('http://192.168.0.57:80/api/deletemovie/' + id).then(() => {
            navigate('/');
        });
    }

    function DeleteSchedule(sc_id){
        axios.delete('http://192.168.0.57:80/api/deleteschedule/' + sc_id).then(() => {
            fetchData();
        });
    };
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!theaterId || !date || !time) return;

        const formData = new FormData();

        formData.append('movie_id', id);
        formData.append('theater_id', theaterId);
        formData.append('show_date', date);
        formData.append('show_time', time);

        axios.post('http://192.168.0.57:80/api/newschedule', formData).then(() => {
            fetchData();
        });
        setTheaterId("");
        setDate("");
        setTime("");
    };

    if(!movie){
        return( <p>로딩중...</p> )
    }

    return(
        <>
        <Header />
        <div className="detail-page">
            <div className="page-header">
                <h2>{movie.title}</h2>
                <div className="actions">
                    <button className="btn-danger" onClick={() => DeleteMovie(id)}>영화삭제</button>
                </div>
            </div>

        <div className="info-grid">
            <div className="poster">
                <img src={`http://192.168.0.57:80/images/${movie.poster}`} width="358px" height="512px" alt={movie.title} />
            </div>
            <div className="meta">
                <div className="meta-box">
                    <div className="meta-row">
                        <span className="label">상영시간</span>
                        <span className="value">{movie.runtime} 분</span>
                    </div>
                </div>

                    <p className="description">{movie.description}</p>

                    <form className="schedule-form" onSubmit={handleSubmit}>
                        <h3>상영 추가</h3>
                        <div className="form-row">
                            <label>상영관</label>
                            <select value={theaterId} onChange={(e) => setTheaterId(e.target.value)}>
                                <option>--상영관 선택--</option>
                                {theater.map((t) => (
                                    <option key={t.id} value={t.id}>{t.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-row">
                            <label>날짜</label>
                            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                        </div>
                        <div className="form-row">
                            <label>시간</label>
                             <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
                        </div>
                        <div className="form-actions">
                            <button className="btn btn-primary" type="submit">추가</button>
                        </div>
                    </form>
            </div>
        </div>
          
        <div className="table-wrap">
            <h3>상영 스케줄</h3>
            <table className="schedule-table">
                <thead>
                    <tr>
                        <th>상영관</th>
                        <th>상영 날짜</th>
                        <th>상영 시간</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {schedule.map((s) => (
                        <tr key={s.id}>
                            <td>{s.name}</td>
                            <td>{s.show_date}</td>
                            <td>{s.show_time}</td>
                            <td>
                                <button className="btn btn-ghost" type="button" onClick={() => DeleteSchedule(s.id)} >삭제</button>
                            </td>
                        </tr>
                    ))}
                    {schedule.length === 0 && (
                        <tr>
                            <td colSpan="4" className="empty">등록된 스케줄이 없습니다.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
        </div>
        </>
    );

};

export default Admin_detail;
