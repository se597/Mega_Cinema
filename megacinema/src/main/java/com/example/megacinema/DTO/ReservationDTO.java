package com.example.megacinema.DTO;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

import lombok.Getter;
import lombok.Setter;
import lombok.ToString;
@Getter
@Setter
@ToString
public class ReservationDTO {  //예약정보
	private int id;
	private int userId;
	private LocalDateTime reservedAt;
	 
	private int schedule_id;
	private LocalDate show_date;
	private LocalTime show_time;

	private int movie_id;
	private String title;
	private String description;
	private String poster;
	private int runtime;
	
	private int theater_id;
	private String name;
	private int total_row;
	private int total_cols;
	 
	private int seatId;
	private int theaterId;
	private int seat_rows; // 예: A
	private int seat_cols;
	 
	private ScheduleDTO schedule;  // 상영 시간 + 영화 + 상영관
	private List<SeatDTO> seats;   // 예매한 좌석들
}
