package com.norah.model;

import jakarta.persistence.Embeddable;
import lombok.Data;

@Data
@Embeddable
public class ContactInformation {
    private String email;
    private String phone;
    private String facebook;
    private String instagram;
}
