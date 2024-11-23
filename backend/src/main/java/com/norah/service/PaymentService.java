package com.norah.service;


import com.norah.model.Order;
import com.norah.response.PaymentResponse;
import com.stripe.exception.StripeException;



public interface PaymentService {
    public PaymentResponse createPaymentLink(Order order) throws StripeException;
}
