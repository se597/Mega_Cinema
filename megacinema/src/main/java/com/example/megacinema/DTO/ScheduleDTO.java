package com.example.megacinema.DTO;

import java.time.LocalDate;
import java.time.LocalTime;

import lombok.Getter;
import lombok.Setter;
import lombok.ToString;
@Getter
@Setter
@ToString
public class ScheduleDTO {  //상영시간
	private int id;
	private int schedule_id;
	private LocalDate show_date;
    private LocalTime show_time;
    
    private int movie_id;
    private int theater_id;
    private String name;

    private MovieDTO movie;
    private TheaterDTO theater;
}
