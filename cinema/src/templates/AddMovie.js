import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Header from "../include/Header.js";
import "../css/AddMovie.css";

function AddMovie() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [poster, setPoster] = useState(null);
    const [runtime, setRuntime] = useState('');
    const [preview, setPreview] = useState(null);

    const navigate = useNavigate();

    const handleFile = (file) => {
        setPoster(file);
        if (file) {
            const url = URL.createObjectURL(file);
            setPreview(url);
        } else {
            setPreview(null);
        }
    };
    
    const handleSubmit = async (event) => {
        event.preventDefault();

        const formData = new FormData();

        formData.append('title', title);
        formData.append('description', description);
        formData.append('runtime', Number(runtime));
        formData.append('file', poster);

        await axios.post('http://192.168.0.57:80/api/add', formData, {
            headers: { 'Content-Type': 'multipart/form-data'},
        });
        navigate('/');
    };
    
    return(
        <>
        <Header />
        <div className="add-page">
            <div className="page-header">
                <h2>영화 등록</h2>
                <button className="btn btn-ghost" type="button" onClick={() => navigate(-1)}>뒤로가기</button>
            </div>

            <form className="movie-form" onSubmit={handleSubmit}>
                <div className="form-grid">
                    <div className="form-left">
                        <div className="poster-drop">
                            {preview ? (
                                <img src={preview} alt="포스터 미리보기" />
                            ) : (
                                <div className="poster-empty">포스터 미리보기</div>
                            )}
                            <label className="file-btn">
                                이미지 선택
                                <input type="file" accept="image/*" onChange={(e) => handleFile(e.target.files?.[0] ?? null)} />
                            </label>
                        </div>
                        <small className="hint">권장 비율: 358X512 (세로형)</small>
                    </div>

                    <div className="form-right">
                        <div className="row">
                            <label>제목</label>
                            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="제목" />
                        </div>
                        <div className="row">
                            <label>설명</label>
                            <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="설명" />
                        </div>
                        <div className="row">
                            <label>러닝타임(분)</label>
                            <input type="number" value={runtime} onChange={(e) => setRuntime(e.target.value)} placeholder="러닝타임" />
                        </div>

                        <div className="form-actions">
                            <button className="btn btn-primary" type="submit">등록</button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
        </>
    );
}

export default AddMovie;