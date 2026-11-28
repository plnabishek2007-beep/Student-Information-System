package com.datasystems.sis.controller;

import com.datasystems.sis.repository.*;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins="http://localhost:5173")
public class DashboardController {
    private final StudentRepository students;
    private final AppUserRepository users;
    private final AttendanceRepository attendance;
    private final GradeRepository grades;
    public DashboardController(StudentRepository s,AppUserRepository u,AttendanceRepository a,GradeRepository g){students=s;users=u;attendance=a;grades=g;}
    @GetMapping("/stats")
    public Map<String,Object> stats(){
        Map<String,Object> m=new LinkedHashMap<>();
        m.put("totalStudents",students.count());
        m.put("totalTeachers",users.findAll().stream().filter(u->u.getRole().name().equals("TEACHER")).count());
        m.put("totalClasses",5);
        m.put("attendancePercentage",94);
        m.put("averagePerformance",87);
        m.put("pendingFees",12);
        m.put("recentStudents",students.findAll().stream().limit(5).toList());
        return m;
    }
}
