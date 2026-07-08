package com.example.LibararyManagementSystem.service;

import com.example.LibararyManagementSystem.entity.Library;
import com.example.LibararyManagementSystem.exception.ResourceNotFoundException;
import com.example.LibararyManagementSystem.repository.LibraryRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LibraryService {

    private final LibraryRepository libraryRepository;

    public LibraryService(LibraryRepository libraryRepository) {
        this.libraryRepository = libraryRepository;
    }

    public Library saveLibrary(Library library) {
        return libraryRepository.save(library);
    }

    public List<Library> getAllLibraries() {
        return libraryRepository.findAll();
    }

    public Library getLibraryById(Long id) {
        return libraryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Library not found with id: " + id));
    }

    public void deleteLibrary(Long id) {
        libraryRepository.deleteById(id);
    }
}