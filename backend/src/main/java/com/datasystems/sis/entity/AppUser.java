package com.datasystems.sis.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "users")
public class AppUser {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(unique=true, nullable=false) private String username;
    @Column(nullable=false) private String password;
    @Enumerated(EnumType.STRING) private Role role;
    private String displayName;
    private boolean enabled = true;
    public enum Role { ADMIN, TEACHER, STUDENT, PARENT }
    public AppUser() {}
    public AppUser(String username, String password, Role role, String displayName) {
        this.username=username; this.password=password; this.role=role; this.displayName=displayName;
    }
    public Long getId(){return id;} public String getUsername(){return username;} public void setUsername(String v){username=v;}
    public String getPassword(){return password;} public void setPassword(String v){password=v;}
    public Role getRole(){return role;} public void setRole(Role v){role=v;}
    public String getDisplayName(){return displayName;} public void setDisplayName(String v){displayName=v;}
    public boolean isEnabled(){return enabled;}
}
