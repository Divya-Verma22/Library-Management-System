package com.example.LibararyManagementSystem.controller;

import com.example.LibararyManagementSystem.entity.User;
import com.example.LibararyManagementSystem.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    
    @PostMapping
public ResponseEntity<?> addUser(@RequestBody User user) {

    if(userRepository.existsByEmail(user.getEmail())) {
        return ResponseEntity.badRequest()
                .body("Email already exists");
    }

    if(userRepository.existsByPhone(user.getPhone())) {
        return ResponseEntity.badRequest()
                .body("Phone number already exists");
    }

    return ResponseEntity.ok(userRepository.save(user));
}

    @GetMapping
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @GetMapping("/{id}")
    public User getUserById(@PathVariable Long id) {
        return userRepository.findById(id).orElse(null);
    }

    @PutMapping("/{id}")
    public User updateUser(@PathVariable Long id, @RequestBody User userDetails) {
        User user = userRepository.findById(id).orElse(null);

        if (user != null) {
            user.setName(userDetails.getName());
            user.setEmail(userDetails.getEmail());
            user.setPhone(userDetails.getPhone());
            return userRepository.save(user);
        }
        return null;
    }

    @DeleteMapping("/{id}")
    public String deleteUser(@PathVariable Long id) {
        userRepository.deleteById(id);
        return "User deleted successfully";
    }
}