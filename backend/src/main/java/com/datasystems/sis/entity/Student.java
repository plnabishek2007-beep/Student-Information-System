package com.datasystems.sis.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name="students")
public class Student {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(unique=true, nullable=false) private String admissionNumber;
    private String firstName; private String lastName; private String email; private String phone;
    private String className; private String department; private String rollNumber;
    private LocalDate enrollmentDate; private String status="Active";
    public Student(){}
    public void setId(Long id){this.id=id;}
    public Long getId(){return id;} public String getAdmissionNumber(){return admissionNumber;} public void setAdmissionNumber(String v){admissionNumber=v;}
    public String getFirstName(){return firstName;} public void setFirstName(String v){firstName=v;}
    public String getLastName(){return lastName;} public void setLastName(String v){lastName=v;}
    public String getEmail(){return email;} public void setEmail(String v){email=v;} public String getPhone(){return phone;} public void setPhone(String v){phone=v;}
    public String getClassName(){return className;} public void setClassName(String v){className=v;}
    public String getDepartment(){return department;} public void setDepartment(String v){department=v;}
    public String getRollNumber(){return rollNumber;} public void setRollNumber(String v){rollNumber=v;}
    public LocalDate getEnrollmentDate(){return enrollmentDate;} public void setEnrollmentDate(LocalDate v){enrollmentDate=v;}
    public String getStatus(){return status;} public void setStatus(String v){status=v;}
}
