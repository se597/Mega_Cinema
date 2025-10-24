import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import Header from "../include/Header";
import "../css/Join.css";

function Join(){
  const [id, setId] = useState("");
  const [pwd1, setPwd1] = useState("");
  const [pwd2, setPwd2] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [checkPwdOK, setCheckPwdOK] = useState(false);
  const [checkIdOK, setCheckIdOK] = useState(false);

  const navigate = useNavigate();

  const checkpwd = () => {
    const ok = pwd1 && pwd2 && pwd1 === pwd2;
    alert(ok ? "비밀번호가 일치합니다." : "비밀번호가 일치하지 않습니다.");
    setCheckPwdOK(ok);
  };

  const idCheck = async () => {
    if(!id) { alert("아이디를 입력하세요."); return; }
    try {
      const res = await axios.post(`http://192.168.0.57:80/api/idcheck/${id}`);
      if (res.data === true) {
        alert("사용할 수 있는 아이디 입니다.");
        setCheckIdOK(true);
      } else {
        alert("사용중인 아이디입니다.");
        setCheckIdOK(false);
      }
    } catch (e) {
      console.error(e);
      alert("아이디 확인 중 오류가 발생했습니다.");
      setCheckIdOK(false);
    }
  };

  const dojoin = async () => {
    if (!checkIdOK) { alert("아이디를 확인해주세요."); return; }
    if (!checkPwdOK) { alert("비밀번호를 체크해주세요."); return; }
    if (!id) { alert("아이디를 입력하세요."); return; }
    if (!name) { alert("이름을 입력하세요."); return; }
    if (!email) { alert("이메일을 입력하세요."); return; }

    try {
      const formData = new FormData();
      formData.append("userid", id);
      formData.append("passwd", pwd1);
      formData.append("name", name);
      formData.append("email", email);

      await axios.post("http://192.168.0.57:80/api/join", formData);
      navigate("/login");
    } catch (e) {
      console.error(e);
      alert("가입 중 오류가 발생했습니다.");
    }
  };

  const canSubmit = id && name && email && checkIdOK && checkPwdOK;

  return (
    <>
      <Header />
      <div className="join-page">
        <div className="auth-card">
          <h2 className="title">회원가입</h2>

          <div className="row">
            <label>아이디</label>
            <div className="row-flex">
              <input type="text" value={id} onChange={(e) => { setId(e.target.value); setCheckIdOK(false); }} placeholder="아이디 입력" />
              <button type="button" className="btn btn-ghost" onClick={idCheck}> 중복확인 </button>
            </div>
          </div>

          <div className="row">
            <label>비밀번호</label>
            <input type="password" value={pwd1} onChange={(e) => { setPwd1(e.target.value); setCheckPwdOK(false); }} placeholder="비밀번호 입력" />
          </div>

          <div className="row">
            <label>비밀번호 확인</label>
            <div className="row-flex">
              <input type="password" value={pwd2} onChange={(e) => { setPwd2(e.target.value); setCheckPwdOK(false); }} placeholder="비밀번호 재입력" />
              <button type="button" className="btn btn-ghost" onClick={checkpwd}> 비밀번호 확인 </button>
            </div>
          </div>

          <div className="row">
            <label>이름</label>
            <input
              type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="이름 입력" />
          </div>

          <div className="row">
            <label>이메일</label>
            <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="example@domain.com" />
          </div>

          <div className="actions">
            <button className="btn btn-primary" disabled={!canSubmit} onClick={dojoin}> 가입 </button>
            <button className="btn btn-ghost" onClick={() => navigate(-1)}> 뒤로가기 </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Join;
