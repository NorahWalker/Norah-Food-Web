package com.norah.request;

import com.norah.model.Address;
import lombok.Data;

@Data
public class OrderRequest {

    private Long restaurantId;
    private Long totalAmount;
    private Address deliveryAddress;
}
