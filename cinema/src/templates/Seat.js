import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import "../css/Seat.css";
import Header from "../include/Header";

function Seat() {
  const { schedule_id } = useParams();
  const [selectSeat, setSelectSeat] = useState([]);
  const [overSeat, setOverSeat] = useState(null);
  const [theater, setTheater] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      const [theaterres, overSeatres] = await Promise.all([
        axios.get("http://192.168.0.57:80/api/theater/" + schedule_id),
        axios.get("http://192.168.0.57:80/api/overseat/" + schedule_id),
      ]);
      setTheater(theaterres.data);
      setOverSeat(overSeatres.data);
    })();
  }, [schedule_id]);

  const handleSubmit = () => {
    const neworder = {
      seat: selectSeat,
      theater_id: Number(theater.id),
      schedule: Number(schedule_id),
    };
    axios.post("http://192.168.0.57:80/api/seat", neworder).then(() => {
      navigate("/");
    });
  };

  if (!theater) return <p className="loading">로딩중...</p>;

  const reservedKeys = new Set((overSeat || []).map((o) => `${o.seat_rows}-${o.seat_cols}`));

  return (
    <>
    <Header />
    <div className="seat-page">
      <h2 className="title">{theater.name}</h2>

      <div className="seat-card">
        <div className="screen">SCREEN</div>

        <table className="seat-table" aria-label="좌석 배치">
          <tbody>
            {Array.from({ length: theater.total_row }, (_, rIndex) => {
              const r = rIndex + 1;
              return (
                <tr key={r}>
                  {Array.from({ length: theater.total_cols }, (_, cIndex) => {
                    const c = cIndex + 1;
                    const key = `${r}-${c}`;
                    const disabled = reservedKeys.has(key);
                    const checked = selectSeat.includes(key);

                    return (
                      <td key={key}>
                        <label
                          className={`seat ${disabled ? "seat-disabled" : checked ? "seat-checked" : ""}`}
                          title={key}
                        >
                          <input
                            type="checkbox"
                            name="seat"
                            value={key}
                            disabled={disabled}
                            checked={checked}
                            onChange={(e) => {
                              const value = e.target.value;
                              if (e.target.checked) {
                                setSelectSeat((prev) => [...prev, value]);
                              } else {
                                setSelectSeat((prev) => prev.filter((v) => v !== value));
                              }
                            }}
                          />
                        </label>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="legend">
          <span className="dot available" /> 예약 가능
          <span className="dot selected" /> 선택됨
          <span className="dot soldout" /> 예약 완료
        </div>
      </div>

      <div className="actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleSubmit}
          disabled={selectSeat.length === 0}
        >
          예매하기
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => navigate(-1)}>
          뒤로가기
        </button>
      </div>
    </div>
    </>
  );
}

export default Seat;
