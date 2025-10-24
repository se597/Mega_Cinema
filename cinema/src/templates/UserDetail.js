import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import Header from "../include/Header";
import "../css/UserDetail.css";

function UserDetail(){
  const [id, setId] = useState("");
  const [pwd1, setPwd1] = useState("");
  const [pwd2, setPwd2] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [pwdOK, setPwdOK] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try{
        const s = await axios.get("http://192.168.0.57:80/api/session", { withCredentials: true });
        const sess = s.data?.userid ? s.data : null;
        if(!sess){
          alert("로그인 해주세요");
          navigate("/login");
          return;
        }
        const res = await axios.get(`http://192.168.0.57:80/api/userdetail/${sess.userid}`, { withCredentials: true });
        setId(res.data.userid);
        setName(res.data.name || "");
        setEmail(res.data.email || "");
      }catch(e){
        console.error(e);
      }
    })();
  }, [navigate]);

  const checkpwd = () => {
    const ok = !!pwd1 && pwd1 === pwd2;
    alert(ok ? "비밀번호가 일치합니다." : "비밀번호가 일치하지 않습니다.");
    setPwdOK(ok);
  };

  const pwdchange = async () => {
    if(!pwdOK){ alert("비밀번호를 확인해주세요."); return; }
    try{
      const formData = new FormData();
      formData.append("userid", id);
      formData.append("passwd", pwd1);
      await axios.post("http://192.168.0.57:80/api/changepwd", formData, { withCredentials: true });
      alert("비밀번호를 변경하였습니다.");
      setPwd1(""); setPwd2(""); setPwdOK(false);
    }catch(e){
      console.error(e);
      alert("비밀번호 변경 중 오류가 발생했습니다.");
    }
  };

  const doedit = async () => {
    if (!name) { alert("이름을 입력하세요."); return; }
    if (!email) { alert("이메일을 입력하세요."); return; }
    try{
      const formData = new FormData();
      formData.append("userid", id);
      formData.append("name", name);
      formData.append("email", email);
      await axios.post("http://192.168.0.57:80/api/change", formData, { withCredentials: true });
      alert("정보를 변경했습니다.");
    }catch(e){
      console.error(e);
      alert("정보 변경 중 오류가 발생했습니다.");
    }
  };

  const canChangePwd = pwd1 && pwd2;

  return (
    <>
      <Header />

      <div className="user-page">
        <div className="auth-card">
          <h2 className="title">내 정보</h2>

          <div className="row">
            <label>아이디</label>
            <input type="text" value={id} readOnly />
          </div>

          <div className="row two-col">
            <div className="col">
              <label>이름</label>
              <input type="text" value={name} onChange={(e)=>setName(e.target.value)} placeholder="이름" />
            </div>
            <div className="col">
              <label>이메일</label>
              <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="example@domain.com" />
            </div>
          </div>

          <div className="actions">
            <button className="btn btn-primary" onClick={doedit}>정보 변경</button>
            <button className="btn btn-ghost" onClick={()=>navigate(-1)}>뒤로가기</button>
          </div>
        </div>

        <div className="auth-card">
          <h3 className="subtitle">비밀번호 변경</h3>

          <div className="row">
            <label>새 비밀번호</label>
            <input type="password" value={pwd1} onChange={(e)=>{ setPwd1(e.target.value); setPwdOK(false); }} placeholder="새 비밀번호" />
          </div>
          <div className="row">
            <label>비밀번호 확인</label>
            <div className="row-flex">
              <input type="password" value={pwd2} onChange={(e)=>{ setPwd2(e.target.value); setPwdOK(false); }} placeholder="비밀번호 확인" />
              <button type="button" className="btn btn-ghost" onClick={checkpwd}>확인</button>
            </div>
            <small className={`hint ${pwdOK ? "ok" : ""}`}>
              {pwdOK ? "비밀번호가 일치합니다." : "새 비밀번호를 입력 후 확인을 눌러주세요."}
            </small>
          </div>

          <div className="actions">
            <button className="btn btn-primary" disabled={!canChangePwd || !pwdOK} onClick={pwdchange}>
              비밀번호 변경
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default UserDetail;
