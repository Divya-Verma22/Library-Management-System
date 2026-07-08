package com.example.LibararyManagementSystem.service;

import com.example.LibararyManagementSystem.entity.Borrow;
import com.example.LibararyManagementSystem.exception.ResourceNotFoundException;
import com.example.LibararyManagementSystem.repository.BorrowRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BorrowService {

    private final BorrowRepository borrowRepository;

    public BorrowService(BorrowRepository borrowRepository) {
        this.borrowRepository = borrowRepository;
    }

    public Borrow saveBorrow(Borrow borrow) {
        return borrowRepository.save(borrow);
    }

    public List<Borrow> getAllBorrows() {
        return borrowRepository.findAll();
    }

    public Borrow getBorrowById(Long id) {
        return borrowRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Borrow record not found with id: " + id));
    }

    public void deleteBorrow(Long id) {
        borrowRepository.deleteById(id);
    }
}