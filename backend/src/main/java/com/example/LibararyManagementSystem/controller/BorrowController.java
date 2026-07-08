package com.example.LibararyManagementSystem.controller;

import com.example.LibararyManagementSystem.entity.Borrow;
import com.example.LibararyManagementSystem.repository.BorrowRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/borrows")
public class BorrowController {

    @Autowired
    private BorrowRepository borrowRepository;

    @PostMapping
    public Borrow borrowBook(@RequestBody Borrow borrow) {
        return borrowRepository.save(borrow);
    }

    @GetMapping
    public List<Borrow> getAllBorrowRecords() {
        return borrowRepository.findAll();
    }

    @DeleteMapping("/{id}")
    public String deleteBorrowRecord(@PathVariable Long id) {
        borrowRepository.deleteById(id);
        return "Borrow record deleted successfully";
    }
    @PutMapping("/{id}")
public Borrow updateBorrow(@PathVariable Long id, @RequestBody Borrow borrowDetails) {

    Borrow borrow = borrowRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Borrow record not found"));

    borrow.setBorrowDate(borrowDetails.getBorrowDate());
    borrow.setReturnDate(borrowDetails.getReturnDate());

    return borrowRepository.save(borrow);
}
}