package com.example.megacinema.DAO;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

import com.example.megacinema.DTO.ReservationDTO;

@Mapper
public interface ReservationDAO {
	void insert1(@Param("user") int user, @Param("schedule")int schedule);
	
	@Select("select last_insert_id()")
	int lastid();
	
	void insert2(@Param("reservation_id") int reservation_id, @Param("seat_id") int seat_id);
	
	List<ReservationDTO> detail(int id);
	
	ReservationDTO reservation_detail(int id);
	
	List<ReservationDTO> seat(int id);
}
