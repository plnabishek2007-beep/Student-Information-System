package com.datasystems.sis.config;

import com.datasystems.sis.entity.*;
import com.datasystems.sis.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;
import java.time.LocalDate;

@Configuration
public class DataSeeder {
    @Bean
    CommandLineRunner seed(AppUserRepository users, StudentRepository students, PasswordEncoder encoder){
        return args -> {
            if(users.count()==0){
                users.save(new AppUser("admin@sis.edu",encoder.encode("admin123"),AppUser.Role.ADMIN,"Alex Morgan"));
                users.save(new AppUser("teacher@sis.edu",encoder.encode("teacher123"),AppUser.Role.TEACHER,"Dr. Maya Chen"));
                users.save(new AppUser("student@sis.edu",encoder.encode("student123"),AppUser.Role.STUDENT,"Arjun Kumar"));
                users.save(new AppUser("parent@sis.edu",encoder.encode("parent123"),AppUser.Role.PARENT,"Priya Kumar"));
            }
            if(students.count()==0){
                String[] classes={"Grade 10-A","Grade 10-B","Grade 11-A","Grade 11-B","Grade 12-A"};
                String[] depts={"Science","Commerce","Arts","Computer Science","Mathematics"};
                for(int i=1;i<=30;i++){
                    Student s=new Student();
                    s.setAdmissionNumber("ADM-2026-"+String.format("%03d",i));
                    s.setRollNumber(String.format("%03d",i));
                    s.setFirstName(i%2==0?"Aarav":"Ananya"); s.setLastName("Student"+i);
                    s.setEmail("student"+i+"@example.edu"); s.setPhone("+91 90000"+String.format("%05d",i));
                    s.setClassName(classes[i%classes.length]); s.setDepartment(depts[i%depts.length]);
                    s.setEnrollmentDate(LocalDate.now().minusDays(i)); s.setStatus(i%11==0?"Inactive":"Active");
                    students.save(s);
                }
            }
        };
    }
}
