package com.example.megacinema.DAO;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import com.example.megacinema.DTO.SeatDTO;

@Mapper
public interface SeatDAO {
	List<SeatDTO> overseat(int schedule_id);
	
	Integer search_id(@Param("row")int row,@Param("col")int col, @Param("id") int id);
}
