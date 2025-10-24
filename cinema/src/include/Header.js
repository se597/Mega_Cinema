import { Link, useNavigate, useLocation } from "react-router-dom";
import "../css/Header.css";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Header(){
  const [session, setSession] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    axios.get("http://192.168.0.57:80/api/session", { withCredentials: true })
      .then(res => setSession(res.data))
      .catch(() => {});
  }, []);

  const logout = async () => {
    await axios.get("http://192.168.0.57:80/api/logout", { withCredentials: true });
    alert("로그아웃 되었습니다.");
    navigate("/loading");
  };

  return (
    <header className="site-header">
      <div className="logo">
        <Link to="/">
          <img src="http://192.168.0.57:80/images/logo.png" alt="megacinema" />
        </Link>
      </div>

      <div className="menu">{/* 필요시 메뉴 링크 추가 */}
        <Link className="link" to="/">홈</Link>
        <Link className="link" to="/movies">영화</Link>
        <Link className="link" to="/community">커뮤니티</Link>
        <Link className="link" to="/notice">공지사항</Link>
      </div>

      <div className="login">
        {session?.userid ? (
          <div className="login-box">
            {session?.usertype === "admin" ? (
              <>
                <Link className="link" to="/admin">{session.name}</Link>
                <span className="welcome">님 환영합니다</span>
                <button className="btn btn-ghost sm" onClick={logout}>로그아웃</button>
              </>
            ) : (
              <>
                <Link className="link" to="/mypage">{session.name}</Link>
                <span className="welcome">님 환영합니다</span>
                <button className="btn btn-ghost sm" onClick={logout}>로그아웃</button>
              </>
            )}
          </div>
        ) : (
          <button className="btn btn-primary sm" onClick={() => navigate("/login", { state: { from: location }, replace: true })}>
            로그인
          </button>
        )}
      </div>
    </header>
  );
}
