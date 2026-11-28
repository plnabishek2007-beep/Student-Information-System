package com.datasystems.sis.repository;
import com.datasystems.sis.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
public interface StudentRepository extends JpaRepository<Student, Long> { Optional<Student> findByAdmissionNumber(String admissionNumber); }
