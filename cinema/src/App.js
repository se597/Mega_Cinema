import { Route, BrowserRouter as Router, Routes, Outlet, useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

import Schedule from "./templates/Schedule.js";
import Seat from "./templates/Seat.js";
import Main from "./templates/Main.js";
import AddMovie from "./templates/AddMovie.js";
import Admin_detail from "./templates/Admin_detail.js";
import Admin_page from "./templates/Admin_page.js";
import Login from "./templates/Login.js";
import Loading from "./templates/Loading.js";
import Mypage from "./templates/Mypage.js";
import Reservation from "./templates/Reservation.js";
import Join from "./templates/Join.js";
import UserDetail from "./templates/UserDetail.js";
import Community from "./templates/Community.js";
import WriteBoard from "./templates/WriteBoard.js";
import Content from "./templates/Content.js";
import Movies from "./templates/Movies.js";
import Notice from "./templates/Notice.js";
import Noticed from "./templates/NoticeD.js";
import WriteNotice from "./templates/WriteNotice.js";
import EditCon from "./templates/EditCon.js";
import EditNo from "./templates/EditNo.js";

axios.defaults.withCredentials = true;

function RequireAdmin() {
  const [status, setStatus] = useState("loading"); // loading | ok | fail
  const navigate = useNavigate();


  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await axios.get("http://192.168.0.57:80/api/session");
        if (!mounted) return;
        if (res.data?.usertype === "admin") {
          setStatus("ok");
        } else {
          setStatus("fail");
        }
      } catch {
        if (!mounted) return;
        setStatus("fail");
      }
    })();
    return () => { mounted = false; };
  }, []);

  if (status === "loading") {
    return null;
  }

  if (status === "fail") {
    alert("관리자 권한이 없습니다.");
    navigate(-1);
    return null;
  }

  return <Outlet />;

}

function App(){
  return(
    <Router>
      <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/loading" element={<Loading />} />
          <Route path="/login" element={<Login />} />
          <Route path="/join" element={<Join />} />
          <Route path="/mypage" element={<Mypage />} />
          <Route path="/detail" element={<UserDetail />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/reservation/:id" element={<Reservation />} />
          <Route path="/schedule/:id" element={<Schedule />} />
          <Route path="/seat/:schedule_id" element={<Seat />} />
          <Route path="/community" element={<Community />} />
          <Route path="/notice" element={<Notice />} />
          <Route path="/edit_notice/:id" element={<EditNo />} />
          <Route path="/notice/:id" element={<Noticed />} />
          <Route path="/write" element={<WriteBoard />} />
          <Route path="/edit/:id" element={<EditCon />} />
          <Route path="/note/:id"  element={<Content />} />


          <Route element={<RequireAdmin />}>
            <Route path="/admin" element={<Admin_page />} />
            <Route path="/admin/add" element={<AddMovie />} />
            <Route path="/writenotice" element={<WriteNotice />} />
            <Route path="/admin/detail/:id" element={<Admin_detail />} />
          </Route>
      </Routes>
    </Router>
  );
}

export default App;