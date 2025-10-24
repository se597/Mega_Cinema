import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Header from "../include/Header.js";
import "../css/Community.css";

function Notice(){
    const[board, setBoard] = useState([]);
    const [session, setSession] =useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const postPerPage = 5;
    const navigate = useNavigate();

    const indexoflast = currentPage * postPerPage;
    const indexoffirst = indexoflast - postPerPage;
    const currentPost = board.slice(indexoffirst, indexoflast);

    const pagenumber =[];
    for(let i = 1; i <= Math.ceil(board.length / postPerPage); i++){
        pagenumber.push(i);
    }

    useEffect(() => {
        axios.get('http://192.168.0.57:80/api/notice').then((res) =>{
            setBoard(res.data);
        });
    }, []);

    useEffect(() => {
        axios.get('http://192.168.0.57/api/session').then((res) => {
            setSession(res.data);
        });
    }, []);

    const write = () => {
        if (!session?.userid){
            alert('게시글 작성은 로그인 후 이용가능합니다.')
        } else {
            navigate('/writeNotice')
        }
    }

    if(!board) return (<p>로딩중...</p>);

    return (
        <>
        <Header />
        <div className="community-container">
            <h2 className="community-title">공지사항</h2>
            { session?.usertype === 'admin' ? (
                <button type="button" onClick={ write }>글쓰기</button>
            ) : (
                <></>
            )}
            <table className="community-table">
                <thead>
                    <tr>
                        <th>번호</th>
                        <th>제목</th>
                        <th>작성자</th>
                        <th>작성날짜</th>
                    </tr>
                </thead>
                <tbody>
                    {currentPost.map((m) => (
                        <tr key={m.id}>
                            <td>{m.id}</td>
                            <td><Link to={`/notice/${m.id}`}>{m.title}</Link></td>
                            <td>{m.name}</td>
                            <td>{m.date.slice(5,10)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <div className="pagination">
                {pagenumber.map((num) => (
                    <button key={num} onClick={() => setCurrentPage(num)}>{num}</button>
                ))}
            </div>
        </div>
        </>
    );
};
export default Notice;