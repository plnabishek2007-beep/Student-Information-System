package com.datasystems.sis.controller;

import com.datasystems.sis.entity.Student;
import com.datasystems.sis.repository.StudentRepository;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins="http://localhost:5173")
public class StudentController {
    private final StudentRepository repository;
    public StudentController(StudentRepository repository){this.repository=repository;}
    @GetMapping public List<Student> all(){return repository.findAll();}
    @GetMapping("/{id}") public ResponseEntity<Student> get(@PathVariable Long id){return repository.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());}
    @PostMapping @PreAuthorize("hasAnyRole('ADMIN','TEACHER')")
    public ResponseEntity<Student> create(@RequestBody Student student){
        if(repository.findByAdmissionNumber(student.getAdmissionNumber()).isPresent()) return ResponseEntity.status(HttpStatus.CONFLICT).build();
        if(student.getEnrollmentDate()==null) student.setEnrollmentDate(java.time.LocalDate.now());
        return ResponseEntity.status(HttpStatus.CREATED).body(repository.save(student));
    }
    @PutMapping("/{id}") @PreAuthorize("hasAnyRole('ADMIN','TEACHER')")
    public ResponseEntity<Student> update(@PathVariable Long id,@RequestBody Student student){
        return repository.findById(id).map(existing -> {
            student.setId(id);
            if (student.getEnrollmentDate() == null) student.setEnrollmentDate(existing.getEnrollmentDate());
            return ResponseEntity.ok(repository.save(student));
        }).orElse(ResponseEntity.notFound().build());
    }
    @DeleteMapping("/{id}") @PreAuthorize("hasRole('ADMIN')") public ResponseEntity<Void> delete(@PathVariable Long id){
        if(!repository.existsById(id)) return ResponseEntity.notFound().build();
        repository.deleteById(id); return ResponseEntity.noContent().build();
    }
}
