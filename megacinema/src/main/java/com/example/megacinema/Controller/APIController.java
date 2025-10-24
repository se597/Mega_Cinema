package com.example.megacinema.Controller;

import java.io.File;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.ClassPathResource;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.megacinema.DAO.BoardDAO;
import com.example.megacinema.DAO.MovieDAO;
import com.example.megacinema.DAO.ReservationDAO;
import com.example.megacinema.DAO.ScheduleDAO;
import com.example.megacinema.DAO.SeatDAO;
import com.example.megacinema.DAO.TheaterDAO;
import com.example.megacinema.DAO.UserDAO;
import com.example.megacinema.DTO.BoardDTO;
import com.example.megacinema.DTO.MovieDTO;
import com.example.megacinema.DTO.ReservationDTO;
import com.example.megacinema.DTO.ScheduleDTO;
import com.example.megacinema.DTO.SeatDTO;
import com.example.megacinema.DTO.TheaterDTO;
import com.example.megacinema.DTO.UserDTO;

import jakarta.servlet.http.HttpSession;

@RestController
@RequestMapping("/api")
public class APIController {

	@Autowired
	UserDAO user;
	
	@Autowired
	MovieDAO movie;
	
	@Autowired
	ScheduleDAO schedule;
	
	@Autowired
	SeatDAO seat;
	
	@Autowired
	TheaterDAO theater;
	
	@Autowired
	ReservationDAO reservation;
	
	@Autowired
	BoardDAO board;

	//mainAPI
	@GetMapping
	public List<MovieDTO> Main() {
		return movie.top5();
	}
	//영화리스트
	@GetMapping("/movies")
	public List<MovieDTO> movies(){
		return movie.list();
	}
	//세션 받기
	@GetMapping("/session")
	public Map<String, Object> getSession(HttpSession session) {
	    Map<String, Object> result = new HashMap<>();

	    Integer userId = (Integer) session.getAttribute("userid");
	    String name = (String) session.getAttribute("name");
	    String usertype = (String) session.getAttribute("usertype");

	    if (userId != null) {
	        result.put("userid", userId);
	        result.put("name", name);
	        result.put("usertype", usertype);
	    } else {
	        // 세션 없을 때
	        result.put("userid", null);
	        result.put("name", null);
	        result.put("usertype", null);
	    }
	    return result;
	
	}
	//로그인API
	@PostMapping("/login")
	public Map<String, Object> login(@ModelAttribute UserDTO dto, HttpSession session) {
		Map<String, Object> result = new HashMap<>();
		UserDTO userdto = user.login(dto);
		if(userdto != null) {
			session.setAttribute("name", userdto.getName());
			session.setAttribute("userid", userdto.getId());
			session.setAttribute("usertype", userdto.getUsertype());
			
			result.put("success", true);
			result.put("message", "로그인 성공");
		} else {
			result.put("success", false);
	        result.put("message", "아이디 또는 비밀번호가 틀렸습니다.");
		}
		
		return result;
	}
	//로그아웃API
	@GetMapping("/logout")
	public void logout(HttpSession session) {
		session.invalidate();
	}
	//영화상세정보API
	@GetMapping("/movie/{id}")
	public MovieDTO movie(@PathVariable("id") int id) {
		return movie.detail(id);	
	}
	//상영날짜 불러오기API
	@GetMapping("/showdate/{id}")
	public List<ScheduleDTO> showdate(@PathVariable("id") int id) {
		return schedule.showdate(id);
	}
	//영화 날짜로 상영시간받기API
	@GetMapping("/showtime/{id}/{date}")
	public List<ScheduleDTO> showtime(@PathVariable("id") int id, @PathVariable("date") LocalDate date){
		return schedule.showtime(date, id);
	}
	//영화 스케줄 조회 API
	@GetMapping("/schedule/{id}")
	public List<ScheduleDTO> schedule(@PathVariable("id") int id){
		return schedule.dateandtime(id);
	} 
	//상영관 리스트 API
	@GetMapping("/theaters")
	public List<TheaterDTO> theaters(){
		return theater.list();
	}
	//상영관 좌석조회 API
	@GetMapping("/theater/{id}")
	public TheaterDTO hteater_id(@PathVariable("id") int id) {
		return theater.getTheater(id);
	}
	//예약된 좌석조회 API
	@GetMapping("/overseat/{id}")
	public List<SeatDTO> overseat(@PathVariable("id") int id){
		return seat.overseat(id);
	}
	
	@GetMapping("reservation/movie/{id}")
	public List<ReservationDTO> reservation(@PathVariable("id") int id){
		return reservation.detail(id);
	}
	
	@GetMapping("reservation/detail/{id}")
	public ReservationDTO reservation_detail(@PathVariable("id") int id){
		return reservation.reservation_detail(id);
	}
	
	@GetMapping("reservation/seat/{id}")
	public List<ReservationDTO> reservation_seat(@PathVariable("id") int id){
		return reservation.seat(id);
	}
	
	@PostMapping("/seat")
	public void seat(@RequestBody Map<String, Object> data, HttpSession session) {
		int userid =(int) session.getAttribute("userid");
		List<String> seats = (List<String>) data.get("seat");
		int theaterId = (Integer) data.get("theater_id");
		int scheduleId = (Integer) data.get("schedule");
		
		List<Integer> seat_id = new ArrayList<>();
		for ( String key : seats) {
			int key1 = Integer.parseInt(key.split("-")[0]);
			int key2 = Integer.parseInt(key.split("-")[1]);
			seat_id.add(seat.search_id(key1, key2, theaterId));
		}
		
		reservation.insert1(userid, scheduleId);
		int last_id = reservation.lastid();
		for (Integer seat : seat_id) {
			reservation.insert2(last_id, seat);
		}
	}
	
	@PostMapping("/add")
	public void add(@ModelAttribute MovieDTO dto) {
		String filename = "-";
		if (!dto.getFile().isEmpty()) {
			filename = dto.getFile().getOriginalFilename();
			try {
				String uploadPath = new ClassPathResource("static/images/").getFile().getAbsolutePath();
				System.out.println(uploadPath);
				dto.getFile().transferTo(new File(uploadPath + "/" + filename));
			}catch(Exception e) {
				e.printStackTrace();
			}
		}
		dto.setPoster(filename);
		movie.insert(dto);
	}
	
	@DeleteMapping("/deletemovie/{id}")
	public void deletemovie(@PathVariable("id") int id) {
		movie.delete(id);
	}
	
	@DeleteMapping("/deleteschedule/{id}")
	public void deleteschedule(@PathVariable("id") int id) {
		schedule.delete(id);
	}
	
	@PostMapping("/newschedule")
	public void newschedule(@ModelAttribute ScheduleDTO dto) {
		schedule.insert(dto);
	}
	
	@PostMapping("/idcheck/{id}")
	public Boolean idcheck(@PathVariable("id") String id) {
		if (user.check(id) == null) {
			return true;
		} else {
			return false;
		}
	}
	
	@PostMapping("/join")
	public void join(@ModelAttribute UserDTO dto) {
		user.join(dto);
	}
	
	@GetMapping("userdetail/{id}")
	public UserDTO userdetail(@PathVariable("id") int id) {
		return user.detail(id);
	}
	
	@PostMapping("/change")
	public void change(@ModelAttribute UserDTO dto) {
		user.update(dto);
	}
	
	@PostMapping("/changepwd")
	public void changepwd(@ModelAttribute UserDTO dto) {
		user.pwd_update(dto);
	}
	//커뮤니티 게시판 리스트
	@GetMapping("/community")
	public List<BoardDTO> boardlist(){
		return board.list();
	}
	//게시글 등록
	@PostMapping("/dopost")
	public void dopost(@ModelAttribute BoardDTO dto) {
		board.insert(dto);
	}
	//게시글 보기
	@GetMapping("/content/{id}")
	public BoardDTO content(@PathVariable("id") int id) {
		return board.content(id);
	}
	//댓글 출력
	@GetMapping("/reply/{id}")
	public List<BoardDTO> reply(@PathVariable("id") int id){
		return board.reply(id);
	}
	//댓글등록
	@PostMapping("/newreply")
	public void newreply(@ModelAttribute BoardDTO dto) {
		board.newreply(dto);
	}
	//공지사항 보기
	@GetMapping("/notice")
	public List<BoardDTO> notice(){
		return board.notice();
	}
	//공지글보기
	@GetMapping("/notice/{id}")
	public BoardDTO noticed(@PathVariable("id") int id) {
		return board.noticed(id);
	}
	//공지사항 등록
	@PostMapping("/donotice")
	public void donotice(@ModelAttribute BoardDTO dto) {
		board.insert2(dto);
	}
	//게시글삭제
	@DeleteMapping("/delete/content/{id}")
	public void delete_content(@PathVariable("id") int id){
		board.deletecontent(id);
	}
	//공지삭제
	@DeleteMapping("/delete/notice/{id}")
	public void delete_notice(@PathVariable("id") int id) {
		board.deletenotice(id);
	}
	//게시글수정
	@PostMapping("/edit/content")
	public void editcon(@ModelAttribute BoardDTO dto) {
		board.edit1(dto);
	}
	//공지수정
	@PostMapping("/edit/notice")
	public void editnotice(@ModelAttribute BoardDTO dto) {
		board.edit2(dto);
	}
}
