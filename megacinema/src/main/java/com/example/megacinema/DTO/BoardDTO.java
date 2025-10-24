package com.example.megacinema.DTO;

import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Getter
@Setter
@ToString
public class BoardDTO {
	private int id;
	private String title;
	private String content;
	private String name;
	private int user_id;
	private LocalDateTime date;
}
