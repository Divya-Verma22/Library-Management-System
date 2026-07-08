package com.example.LibararyManagementSystem.repository;

import com.example.LibararyManagementSystem.entity.Borrow;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BorrowRepository extends JpaRepository<Borrow, Long> {
}