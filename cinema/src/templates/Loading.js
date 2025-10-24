import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function Loading(){
  const navigate = useNavigate();

  useEffect(() => {
    navigate('/');
  }, [navigate]);

  return <p>로딩중...</p>
}

export default Loading;