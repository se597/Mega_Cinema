import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import dayjs from "dayjs";
import Header from "../include/Header.js";
import "../css/Content.css";

function Noticed(){
    const { id } = useParams();
    const [content, setContent] = useState(null);
    const [session, setSession] = useState(null);
    const navigate=useNavigate();

    const deletedesu = () => {
         axios.delete('http://192.168.0.57/api/delete/notice/' + id).then(() => {
            navigate('/notice');
         });
    };

    useEffect(() => {
        axios.get('http://192.168.0.57/api/session').then((res) => {
            setSession(res.data);
        })
    }, []);

    useEffect(() => {
        axios.get('http://192.168.0.57/api/notice/' + id).then((res) => {
            setContent(res.data);
        })
    }, []);


    if(!content) return (<p>로딩중...</p>);

    return (
        <>
        <Header />
        <div className="content-wrap">
            <article className="post-card">
                <header className="post-header">
                    <h1 className="post-title">{content.title}</h1>
                    <div className="post-meta">
                        <span className="post-author">{content.name}</span>
                        <span className="dot">.</span>
                        <time className="post-date">{dayjs(content.date).format("YY-MM-DD HH:mm")}</time>
                        { session?.usertype === 'admin' ? (
                            <>
                            <div className="break"></div>
                            <button onClick={() => navigate('/edit_notice/'+id)}>수정</button>
                            <button onClick={() => deletedesu()}>삭제</button>
                            </>
                        ) : (
                            <></>
                        )}
                    </div>
                </header>
                <section className="post-body">
                    {content.content}
                </section>
            </article>
            <button className="back-btn" onClick={() => navigate(-1)}>뒤로가기</button>
        </div>
        </>
    );
};
export default Noticed;