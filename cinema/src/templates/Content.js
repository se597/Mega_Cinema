import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import dayjs from "dayjs";
import Header from "../include/Header.js";
import "../css/Content.css";

function Content(){
    const { id } = useParams();
    const [content, setContent] = useState(null);
    const [reply, setReply] = useState([]);
    const [newreply, setNewreply] = useState('');
    const [session, setSession] = useState(null);
    const navigate = useNavigate();

    const loadreply = async () => {
        const res = await axios.get('http://192.168.0.57/api/reply/' + id)
        setReply(res.data);
    };

    const doreply = async() => {
        const formData = new FormData();
        formData.append("id",id);
        formData.append("content", newreply);
        formData.append("user_id", session.userid)

        await axios.post('http://192.168.0.57/api/newreply', formData);
        await loadreply();
        setNewreply(()=>'');
    };

    const deletedesu = () => {
        axios.delete('http://192.168.0.57/api/delete/content/' + id).then(() => {
            navigate('/community');
        });
    };

    useEffect(() => {
        axios.get('http://192.168.0.57/api/content/' + id).then((res) => {
            setContent(res.data);
            loadreply();
        })
    }, []);

    useEffect(() => {
        axios.get('http://192.168.0.57/api/session').then((res) => {
            setSession(res.data);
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
                        <div className="break"></div>   
                        { session?.userid === content.user_id ? (
                            <>
                                <button onClick={() => navigate('/edit/'+id)}>수정</button>
                                <><button onClick={() => deletedesu()}>삭제</button></>
                            </>
                        ) : (
                            <>
                                { session?.usertype === 'admin' ? (
                                    <><button onClick={() => deletedesu}>삭제</button></>
                                ) : (
                                    <></>
                                )}
                            </>
                        )}
                    </div>
                </header>
                <section className="post-body">
                    {content.content}
                </section>
            </article>

            <session className="reply-section">
                <h2 className="reply-title">댓글</h2>

                {!session?.userid  ? (
                    <div className="reply-box disbled">
                        <textarea readOnly>로그인 후 이용해주세요</textarea>
                        <button disabled>등록</button>
                    </div>
                ) : (
                    <div className="reply-box">
                        <textarea value={newreply} onChange={(e) => setNewreply(e.target.value) }></textarea>
                        <button onClick={doreply}>등록</button>
                    </div>
                )}
            
                {reply.length === 0 ? (
                    <p className="reply-empty">첫 댓글을 달아 공감해주세요.</p>
                ) : (
                    <ul className="reply-list">
                        {reply.map((m) => (
                            <li className="reply-item" key={m.id}>
                                <div className="reply-head">
                                  <span className="reply-author">{m.name}</span>
                                  <time className="reply-date">{dayjs(m.date).format("YY-MM-DD HH:mm")}</time>
                                </div>
                                <p className="reply-content">{m.content}</p>
                            </li>
                        ))}
                    </ul>
                )}
            </session>
        </div>
        </>
    );
};
export default Content;