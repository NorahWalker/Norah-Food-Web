package com.norah.controller;

import com.norah.model.CartItem;
import com.norah.model.Order;
import com.norah.model.User;
import com.norah.request.AddCartItemRequest;
import com.norah.request.OrderRequest;
import com.norah.response.PaymentResponse;
import com.norah.service.OrderService;
import com.norah.service.PaymentService;
import com.norah.service.UserService;
import org.aspectj.weaver.ast.Or;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @Autowired
    private PaymentService paymentService;

    @Autowired
    private UserService userService;

    @PostMapping("/order")
    public ResponseEntity<PaymentResponse> createdOrder(@RequestBody OrderRequest req,
                                                        @RequestHeader("Authorization") String jwt) throws Exception {

        User user = userService.findUserByJwtToken(jwt);

        Order order = orderService.createOrder(req, user);

        PaymentResponse res = paymentService.createPaymentLink(order);

        return new ResponseEntity<>(res, HttpStatus.OK);
    }

    @GetMapping("/order/user")
    public ResponseEntity<List<Order>> getOrderHistory(
                                              @RequestHeader("Authorization") String jwt) throws Exception {

        User user = userService.findUserByJwtToken(jwt);

        List<Order> orders = orderService.getUsersOrders(user.getId());

        return new ResponseEntity<>(orders, HttpStatus.OK);
    }
}
