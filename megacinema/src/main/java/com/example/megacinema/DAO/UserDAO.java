package com.example.megacinema.DAO;

import org.apache.ibatis.annotations.Mapper;

import com.example.megacinema.DTO.UserDTO;

@Mapper
public interface UserDAO {
	UserDTO login(UserDTO dto);
	void join(UserDTO dto);
	UserDTO detail(int id);
	void update(UserDTO dto);
	void pwd_update(UserDTO dto);
	UserDTO check(String id);
}
