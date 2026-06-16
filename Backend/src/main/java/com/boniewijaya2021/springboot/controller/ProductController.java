package com.boniewijaya2021.springboot.controller;

import com.boniewijaya2021.springboot.service.ProductService;
import com.boniewijaya2021.springboot.utility.MessageModel;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.RequestMethod;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:3000")
public class ProductController {

    @Autowired
    private ProductService productService;

    @GetMapping
    public ResponseEntity<MessageModel> getAllProducts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) String search) {
        return productService.getAllProducts(page, size, categoryId, search);
    }
    
    @GetMapping("/cart-test")
    public ResponseEntity<MessageModel> getCart() {
        MessageModel msg = new MessageModel();
        msg.setStatus(true);
        msg.setMessage("Cart retrieved successfully");
        java.util.Map<String, Object> data = new java.util.HashMap<>();
        data.put("items", java.util.List.of());
        data.put("total", 0);
        data.put("itemCount", 0);
        msg.setData(data);
        return ResponseEntity.ok(msg);
    }

    @GetMapping("/{id}")
    public ResponseEntity<MessageModel> getProductById(@PathVariable Long id) {
        return productService.getProductById(id);
    }

    @GetMapping("/categories")
    public ResponseEntity<MessageModel> getCategories() {
        return productService.getCategories();
    }

    @GetMapping("/featured")
    public ResponseEntity<MessageModel> getFeaturedProducts() {
        return productService.getFeaturedProducts();
    }

    @GetMapping("/new")
    public ResponseEntity<MessageModel> getNewProducts() {
        return productService.getNewProducts();
    }
}