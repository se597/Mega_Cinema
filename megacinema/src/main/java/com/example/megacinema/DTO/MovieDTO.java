package com.example.megacinema.DTO;

import org.springframework.web.multipart.MultipartFile;

import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Getter
@Setter
@ToString
public class MovieDTO { //영화 정보
	 private int id;
	 private int movie_id;
	 private String title;
	 private String description;
	 private String poster;
	 private int runtime;
	 private MultipartFile file;
}
