package com.datasystems.sis.controller;

import com.datasystems.sis.entity.Grade;
import com.datasystems.sis.repository.GradeRepository;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/grades")
@CrossOrigin(origins="http://localhost:5173")
public class GradeController {
    private final GradeRepository repository;
    public GradeController(GradeRepository repository){this.repository=repository;}
    @GetMapping public List<Grade> all(){return repository.findAll();}
    @GetMapping("/student/{studentId}") public List<Grade> student(@PathVariable Long studentId){return repository.findByStudentId(studentId);}
    @PostMapping @PreAuthorize("hasAnyRole('ADMIN','TEACHER')")
    public ResponseEntity<Grade> create(@RequestBody Grade grade){
        if(grade.getMaximumMarks()<=0||grade.getMarksObtained()<0||grade.getMarksObtained()>grade.getMaximumMarks()) return ResponseEntity.badRequest().build();
        return ResponseEntity.status(HttpStatus.CREATED).body(repository.save(grade));
    }
}
