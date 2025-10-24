package com.example.megacinema.DTO;

import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Getter
@Setter
@ToString
public class SeatDTO {  //좌석정보
	private int id;
	private int seatId;
	private int theaterId;
	private int seat_rows; // 예: A
	private int seat_cols; // 예: 5
}
