package com.example.megacinema.DTO;

import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Getter
@Setter
@ToString
public class TheaterDTO {  //상영관
    private int id;
    private int theater_id;
    private String name;
    private int total_row;
    private int total_cols;
}
