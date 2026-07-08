package com.example.LibararyManagementSystem.repository;

import com.example.LibararyManagementSystem.entity.Library;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LibraryRepository extends JpaRepository<Library, Long> {
}