package com.datasystems.sis.entity;

import jakarta.persistence.*;

@Entity
@Table(name="grades")
public class Grade {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(optional=false) private Student student;
    private String subject; private String term; private String examType;
    private double marksObtained; private double maximumMarks;
    public Grade(){}
    public Long getId(){return id;} public Student getStudent(){return student;} public void setStudent(Student v){student=v;}
    public String getSubject(){return subject;} public void setSubject(String v){subject=v;}
    public String getTerm(){return term;} public void setTerm(String v){term=v;}
    public String getExamType(){return examType;} public void setExamType(String v){examType=v;}
    public double getMarksObtained(){return marksObtained;} public void setMarksObtained(double v){marksObtained=v;}
    public double getMaximumMarks(){return maximumMarks;} public void setMaximumMarks(double v){maximumMarks=v;}
}
