package com.example.megacinema.DAO;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;

import com.example.megacinema.DTO.TheaterDTO;

@Mapper
public interface TheaterDAO {

	TheaterDTO getTheater(int id);
	List<TheaterDTO> list();
}
