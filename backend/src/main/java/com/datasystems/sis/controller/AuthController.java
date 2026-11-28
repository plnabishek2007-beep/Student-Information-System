package com.datasystems.sis.controller;

import com.datasystems.sis.entity.AppUser;
import com.datasystems.sis.repository.AppUserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins="http://localhost:5173")
public class AuthController {
    private final AppUserRepository users;
    public AuthController(AppUserRepository users){this.users=users;}
    @GetMapping("/me")
    public ResponseEntity<Map<String,Object>> me(Authentication authentication){
        if(authentication==null) return ResponseEntity.status(401).build();
        AppUser u=users.findByUsername(authentication.getName()).orElseThrow();
        return ResponseEntity.ok(Map.of("username",u.getUsername(),"name",u.getDisplayName(),"role",u.getRole().name()));
    }
}
