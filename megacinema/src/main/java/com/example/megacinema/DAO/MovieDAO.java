package com.example.megacinema.DAO;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;

import com.example.megacinema.DTO.MovieDTO;
@Mapper
public interface MovieDAO {
	List<MovieDTO> top5();
	List<MovieDTO> list();
	MovieDTO detail(int id);
	void insert(MovieDTO dto);
	void delete(int id);
}
