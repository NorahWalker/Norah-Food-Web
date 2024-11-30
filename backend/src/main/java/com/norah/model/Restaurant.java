package com.norah.model;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Data
@Entity
@NoArgsConstructor
@AllArgsConstructor
public class Restaurant {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    @OneToOne
    private User owner;

    private String name;

    private String description;
    private String cuisineType;

    @OneToOne
    private Address address;

    @Embedded
    private ContactInformation contactInformation;

    private String openingHours;

    @JsonIgnore
    @OneToMany(mappedBy = "restaurant", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Order> orders=new ArrayList<>();

    @ElementCollection
    @Column(length = 1000)
    private List<String>images;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime registrationDate;

    private boolean open;

    @JsonIgnore
    @OneToMany(mappedBy = "restaurant", cascade = CascadeType.ALL)
    private List<Food> foods=new ArrayList<>();

    @Column(name = "total_revenue")
    private Double totalRevenue = 0.0;

    @Column(name = "total_orders")
    private Integer totalOrders = 0;

    @Column(name = "active_menu_items")
    private Integer activeMenuItems = 0;

    public void incrementTotalOrders() {
        this.totalOrders = (this.totalOrders != null ? this.totalOrders : 0) + 1;
    }

    public void addToRevenue(Double amount) {
        this.totalRevenue = (this.totalRevenue != null ? this.totalRevenue : 0.0) + amount;
    }
}
