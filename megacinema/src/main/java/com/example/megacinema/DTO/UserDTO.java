package com.example.megacinema.DTO;

import java.util.Date;

import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Getter
@Setter
@ToString
public class UserDTO {
	private int id;
	private String userid;
	private String passwd;
	private String name;
	private String email;
	private String usertype;
	private Date created_date;
}
