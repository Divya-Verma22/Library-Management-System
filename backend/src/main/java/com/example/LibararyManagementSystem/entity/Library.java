package com.example.LibararyManagementSystem.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "libraries")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Library {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String libraryName;

    private String address;
}