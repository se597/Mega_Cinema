import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Header from "../include/Header.js";
import "../css/WriteBoard.css";

function WriteNotice(){
    const [title, setTitle] = useState(null);
    const [content, setContent] = useState(null);
    const navigate = useNavigate();

    const dopost = async () => {
        const res = await axios.get('http://192.168.0.57/api/session');
        const user = (res.data);
        const formData = new FormData();
        formData.append("user_id", user.userid);
        formData.append("title", title);
        formData.append("content", content);

        await axios.post('http://192.168.0.57/api/donotice', formData).then(() => {
            navigate('/notice');
        })
    }

    return (
        <>
        <Header />
        <div className="write-container">
            <h2 className="write-title">공지사항 쓰기</h2>
            <div className="form-group">
                <label>제목:</label>
                <input type="text" onChange={(e) => setTitle(e.target.value)} className="input-text" placeholder="제목을 입력하세요" />
            </div>
                <div className="form-group">
                <label>내용:</label>
                <textarea onChange={(e) => setContent(e.target.value)} className="input-textarea" placeholder="내용을 입력하세요" />
            </div>
            <button onClick={dopost} className="submit-btn">등록</button>
        </div>
        </>
    )
}

export default WriteNotice;