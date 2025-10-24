package com.example.megacinema.DAO;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;

import com.example.megacinema.DTO.BoardDTO;

@Mapper
public interface BoardDAO {
	List<BoardDTO> list();
	List<BoardDTO> notice();
	void insert(BoardDTO dto);
	void insert2(BoardDTO dto);
	BoardDTO content(int id);
	BoardDTO noticed(int id);
	List<BoardDTO> reply(int id);
	void newreply(BoardDTO dto);
	void deletecontent(int id);
	void deletenotice(int id);
	void edit1(BoardDTO dto);
	void edit2(BoardDTO dto);
}
