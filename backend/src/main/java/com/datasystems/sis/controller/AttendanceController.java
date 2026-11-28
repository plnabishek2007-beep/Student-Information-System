package com.datasystems.sis.controller;

import com.datasystems.sis.entity.Attendance;
import com.datasystems.sis.repository.AttendanceRepository;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins="http://localhost:5173")
public class AttendanceController {
    private final AttendanceRepository repository;
    public AttendanceController(AttendanceRepository repository){this.repository=repository;}
    @GetMapping public List<Attendance> all(){return repository.findAll();}
    @PostMapping("/bulk") @PreAuthorize("hasAnyRole('ADMIN','TEACHER')")
    public ResponseEntity<List<Attendance>> save(@RequestBody List<Attendance> records){
        return ResponseEntity.status(HttpStatus.CREATED).body(repository.saveAll(records));
    }
}
