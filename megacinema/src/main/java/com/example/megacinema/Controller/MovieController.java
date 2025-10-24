package com.example.megacinema.Controller;

import java.io.File;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import com.example.megacinema.DAO.MovieDAO;
import com.example.megacinema.DAO.ReservationDAO;
import com.example.megacinema.DAO.ScheduleDAO;
import com.example.megacinema.DAO.SeatDAO;
import com.example.megacinema.DAO.TheaterDAO;
import com.example.megacinema.DAO.UserDAO;
import com.example.megacinema.DTO.MovieDTO;
import com.example.megacinema.DTO.ReservationDTO;
import com.example.megacinema.DTO.ScheduleDTO;
import com.example.megacinema.DTO.SeatDTO;
import com.example.megacinema.DTO.TheaterDTO;
import com.example.megacinema.DTO.UserDTO;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;

@Controller
public class MovieController {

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
	
	//메인 페이지 이동
	@GetMapping("/")
	public String home(Model model) {
		List<MovieDTO> list = movie.list();
		model.addAttribute("movies", list);
		return "main";
	}
	
	//로그인 페이지이동
	@GetMapping("/login")
	public String loginpage() {
		return "login";
	}
	
	//로그인 실행
	@PostMapping("/login")
	public String login(UserDTO dto, HttpSession session) {
		System.out.println(dto);
		UserDTO userdto = user.login(dto);
		if(userdto != null) {
			session.setAttribute("name", userdto.getName());
			session.setAttribute("userid", userdto.getId());
			session.setAttribute("usertype", userdto.getUsertype());
			return "redirect:/";
		}
		
		return "login";
	}
	
	//로그아웃
	@GetMapping("/logout")
	public String logout(HttpSession session) {
		session.invalidate();
		return "redirect:/";
	}
	
	@GetMapping("/join")
	public String join() {
		return "join";
	}
	
	@PostMapping("/join")
	public String dojoin(UserDTO dto) {
		user.join(dto);
		return "login";
	}
	
	//영화 상세내용보기
	@GetMapping("/detail/{id}")
	public String detail(@PathVariable("id") int id, Model model) {
		MovieDTO dto = movie.detail(id);
		model.addAttribute("dto", dto);
		return "detail";
	}
	
	//선택한 영화 상영일 선택페이지로
	@GetMapping("/schedule/{id}")
	public String schedule(@PathVariable("id") int id, Model model) {
		MovieDTO movies = movie.detail(id);
		List<ScheduleDTO> date = schedule.showdate(id);
		model.addAttribute("movie",movies);
		model.addAttribute("dates", date);
		return "schedule";
	}
	
	//날짜 띄워주기
	@GetMapping("/schedule/time/{movieId}/{date}")
	@ResponseBody
	public List<ScheduleDTO> getTimes(@PathVariable("movieId") int movieId,
			@PathVariable("date") LocalDate date) {
	    return schedule.showtime(date, movieId);
	}
	
	//좌석 예매페이지로 가기
	@GetMapping("/seat")
	public String seatPage(
	    @RequestParam("movieId") int movieId,
	    @RequestParam("showDate") LocalDate showDate,
	    @RequestParam("showTime") LocalTime showTime,
	    @RequestParam("theater") int theater_id,
	    Model model) {
		int id = schedule.select_id(showDate, showTime, movieId, theater_id);
		//예약된 좌석 값 뽑기
		List<SeatDTO> overseat = seat.overseat(id); //예약된 좌석 번호
		TheaterDTO theaterdto = theater.getTheater(id); // 상영관 정보

		List<String> reservedKeys = overseat.stream()
			    .map(seat -> seat.getSeat_rows() + "-" + seat.getSeat_cols())
			    .collect(Collectors.toList());

		model.addAttribute("reservedKeys", reservedKeys);
		model.addAttribute("schedule",id);
		model.addAttribute("theater", theaterdto);
		//model.addAttribute("overseat", overseat); // 이미 예약된 좌석들
	    // 필요한 데이터 조회하고 model에 담기		
	    return "seat"; // 좌석 선택 페이지
	}
	
	//좌석 예매하기
	@PostMapping("/seat")
	public String seat(@RequestParam("seat") List<String> selected,
			@RequestParam("theater_id") int id, @RequestParam("schedule_id") int schedule_id,
			HttpSession session) {
		int userid =(int) session.getAttribute("userid");
		
		List<Integer> seat_id = new ArrayList<>();
		for ( String key : selected) {
			int key1 = Integer.parseInt(key.split("-")[0]);
			int key2 = Integer.parseInt(key.split("-")[1]);
			seat_id.add(seat.search_id(key1, key2, id));
		}
		
		reservation.insert1(userid, schedule_id);
		int last_id = reservation.lastid();
		for (Integer seat : seat_id) {
			reservation.insert2(last_id, seat);
		}
		return "redirect:/";
	}
	
	//마이페이지 이동/관리자 페이지 이동
	@GetMapping("/mypage")
	public String mypage(HttpSession session, Model model) {
		if(session.getAttribute("name") != null) {
			String name = (String) session.getAttribute("name");
			String type = (String) session.getAttribute("usertype");
			Integer id = (int) session.getAttribute("userid");
			if(type.equals("user")) {
				List<ReservationDTO> detail = reservation.detail(id);
				System.out.println(detail);
				model.addAttribute("name",name);
				model.addAttribute("detail",detail);
				return "mypage";
			} else if(type.equals("admin")) {
				List<MovieDTO> list = movie.list();
				model.addAttribute("movies", list);
				return "adminpage";
			}
		}
		return "login";
	}
	
	//영화 추가페이지 이동
	@GetMapping("/addform")
	public String addform() {
		return "addform";
	}
	
	//영화추가
	@PostMapping("/movieadd")
	public String movieadd(MovieDTO dto, HttpServletRequest req) {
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
		
		//영화정보 업로드하는 로직 짜셔야 합니다 이미지도 포함이에요 이제 실전이다 ㅈ만아
		return "redirect:/";
	}
	
	//관리자 영화 관리
	@GetMapping("/admin_detail/{id}")
	public String a_detail(@PathVariable(name = "id")int id, Model model) {
		MovieDTO moviedto = movie.detail(id);
		List<ScheduleDTO> showdate = schedule.dateandtime(id);
		List<TheaterDTO> theaters = theater.list();
		System.out.println(theaters);
		model.addAttribute("theaters",theaters);
		model.addAttribute("movie",moviedto);
		model.addAttribute("date_times",showdate);
		return "admin_detail";
	}
	
	//영화상영 일정삭제
	@ResponseBody
	@DeleteMapping("/schedule/delete/{id}")
	public String schedule_delete(@PathVariable(name = "id") int id) {
		schedule.delete(id);
		return "ok";
	}
	
	//영화상영 일정추가
	@ResponseBody
	@PostMapping("schedule/add")
	public String schedule_add(@RequestParam("movie_id") int movie_id, @RequestParam("theater") int theater, @RequestParam("show_date") LocalDate date, @RequestParam("show_time") LocalTime time) {
		ScheduleDTO dto = new ScheduleDTO();
		dto.setMovie_id(movie_id);
		dto.setTheater_id(theater);
		dto.setShow_date(date);
		dto.setShow_time(time);
		schedule.insert(dto);
		return "ok";
	}
	
	//영화삭제
	@GetMapping("/movie/delete/{id}")
	public String movie_delete(@PathVariable(name = "id") int id) {
		movie.delete(id);
		return "redirect:/mypage";
	}
	
	//개인정보수정폼이동
	@GetMapping("/edit_user")
	public String edit_user(Model model, HttpSession session) {
		model.addAttribute("user", user.detail((int) session.getAttribute("userid")));
		return "user_edit";
	}
	
	//유저 정보 변경
	@PostMapping("/user/update")
	public String user_update(UserDTO dto, HttpSession session) {
		user.update(dto);
		session.setAttribute("name", dto.getName());
		return "redirect:/mypage";
	}
	
	//예매 상세정보
	@GetMapping("/reservationdetail/{id}")
	public String reservationdetail(@PathVariable(name ="id") int id, Model model) {
		ReservationDTO dto = reservation.reservation_detail(id);
		List<ReservationDTO> seat =  reservation.seat(id);
		model.addAttribute("dto", dto);
		model.addAttribute("seat", seat);
		return "예매디테일";
	}
}
