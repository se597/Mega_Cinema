import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import Header from "../include/Header";
import "../css/WriteBoard.css";

function EditCon() {
    const { id } = useParams();
    const [ title, setTitle ] = useState('');
    const [ content, setContent ] = useState('');
    const navigate = useNavigate();

    useEffect (() => {
        axios.get('http://192.168.0.57/api/content/' + id).then((res) => {
            setTitle(res.data.title);
            setContent(res.data.content);
        });
    }, []);

    const dopost = async() => {
        const formData = new FormData();

        formData.append("title", title);
        formData.append("content", content);
        formData.append("id", id);

        await axios.post('http://192.168.0.57/api/edit/content', formData).then(() => {
            navigate('/community');
        });
    }

    return (
            <>
            <Header />
            <div className="write-container">
                <h2 className="write-title">글수정</h2>
                <div className="form-group">
                    <label>제목:</label>
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="input-text" placeholder="제목을 입력하세요" />
                </div>
                    <div className="form-group">
                    <label>내용:</label>
                    <textarea value={content} onChange={(e) => setContent(e.target.value)} className="input-textarea" placeholder="내용을 입력하세요" />
                </div>
                <button onClick={dopost} className="submit-btn">수정</button>
            </div>
            </>
        )
}

export default EditCon;