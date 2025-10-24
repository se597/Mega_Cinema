package com.example.megacinema.DAO;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import com.example.megacinema.DTO.ScheduleDTO;


@Mapper
public interface ScheduleDAO {
	List<ScheduleDTO> showdate(int id);
	List<ScheduleDTO> showtime(@Param("date") LocalDate date, @Param("movieId") int movieId);
	int select_id(@Param("date") LocalDate date, @Param("time") LocalTime time, @Param("movieId") int movieId, @Param("theater_id") int theater_id);
	List<ScheduleDTO> dateandtime(int id);
	void delete(int id);
	void insert(ScheduleDTO dto);
	
}
