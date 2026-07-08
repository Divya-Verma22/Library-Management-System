package com.example.LibararyManagementSystem.controller;

import com.example.LibararyManagementSystem.entity.Library;
import com.example.LibararyManagementSystem.repository.LibraryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/libraries")
public class LibraryController {

    @Autowired
    private LibraryRepository libraryRepository;

    @PostMapping
    public Library addLibrary(@RequestBody Library library) {
        return libraryRepository.save(library);
    }

    @GetMapping
    public List<Library> getAllLibraries() {
        return libraryRepository.findAll();
    }

    @DeleteMapping("/{id}")
    public String deleteLibrary(@PathVariable Long id) {
        libraryRepository.deleteById(id);
        return "Library deleted successfully";
    }
    @PutMapping("/{id}")
public Library updateLibrary(@PathVariable Long id, @RequestBody Library libraryDetails) {

    Library library = libraryRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Library not found"));

    library.setLibraryName(libraryDetails.getLibraryName());
    library.setAddress(libraryDetails.getAddress());

    return libraryRepository.save(library);
}
}