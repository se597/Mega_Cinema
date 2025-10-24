import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import Header from "../include/Header.js";
import "../css/Login.css";

function Login() {
  const [userId, setUserId] = useState("");
  const [pwd, setPwd] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const doLogin = async () => {
    try {
      const formData = new FormData();
      formData.append("userid", userId);
      formData.append("passwd", pwd);

      const res = await axios.post(
        "http://192.168.0.57:80/api/login",
        formData,
        { withCredentials: true }
      );

      if (res.data.success) {
        const from = location.state?.from?.pathname || "/";
        navigate(from, { replace: true });
      } else {
        alert(res.data.message || "로그인 실패");
      }
    } catch (err) {
      console.error(err);
      alert("로그인 중 오류 발생");
    }
  };

  const disabled = !userId || !pwd;

  return (
    <>
      <Header />
      <div className="login-page">
        <div className="auth-card">
          <h2 className="title">로그인</h2>

          <div className="field">
            <label>아이디</label>
            <input
              type="text"
              placeholder="아이디 입력"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
            />
          </div>

          <div className="field">
            <label>비밀번호</label>
            <input
              type="password"
              placeholder="비밀번호 입력"
              value={pwd}
              onChange={(e) => setPwd(e.target.value)}
            />
          </div>

          <div className="actions">
            <button className="btn btn-primary" disabled={disabled} onClick={doLogin}>
              로그인
            </button>
            <button className="btn btn-ghost" onClick={() => navigate("/join")}>
              회원가입
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
