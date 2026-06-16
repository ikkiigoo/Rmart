package com.boniewijaya2021.springboot.controller;

import com.boniewijaya2021.springboot.entity.Category;
import com.boniewijaya2021.springboot.entity.Product;
import com.boniewijaya2021.springboot.entity.User;
import com.boniewijaya2021.springboot.repository.CategoryRepository;
import com.boniewijaya2021.springboot.repository.ProductRepository;
import com.boniewijaya2021.springboot.repository.UserRepository;
import com.boniewijaya2021.springboot.service.AdminProductService;
import com.boniewijaya2021.springboot.utility.MessageModel;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.validation.annotation.Validated;
import org.springframework.security.access.prepost.PreAuthorize;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.Valid;
import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = {"https://localhost:3000", "https://localhost:3001"}, allowCredentials = "true")
@Validated
public class AdminController {

    private static final Logger logger = LoggerFactory.getLogger(AdminController.class);

    @Autowired
    private ProductRepository productRepository;
    
    @Autowired
    private CategoryRepository categoryRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private AdminProductService adminProductService;

    @GetMapping("/products")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<MessageModel> getAllProductsForAdmin(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) String search) {
        return adminProductService.getAllProductsForAdmin(page, size, categoryId, search);
    }

    @GetMapping("/dashboard/stats")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<MessageModel> getDashboardStats() {
        Map<String, Object> result = new HashMap<>();
        MessageModel msg = new MessageModel();

        try {
            long totalProducts = productRepository.count();
            long totalUsers = userRepository.count();
            long totalCategories = categoryRepository.count();
            long lowStockProducts = productRepository.countByStockLessThan(10);

            result.put("totalProducts", totalProducts);
            result.put("totalUsers", totalUsers);
            result.put("totalOrders", 0);
            result.put("totalRevenue", 0);
            result.put("lowStockProducts", lowStockProducts);
            result.put("pendingOrders", 0);

            msg.setStatus(true);
            msg.setMessage("Dashboard stats retrieved successfully");
            msg.setData(result);

            return ResponseEntity.status(HttpStatus.OK).body(msg);

        } catch (Exception e) {
            logger.error("Failed to retrieve dashboard stats", e);
            msg.setStatus(false);
            msg.setMessage("Failed to retrieve dashboard stats");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(msg);
        }
    }

    @PostMapping("/products")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<MessageModel> createProduct(@RequestBody @Valid Product product) {
        MessageModel msg = new MessageModel();

        try {
            if (product.getRating() == null) {
                product.setRating(new java.math.BigDecimal("0.0"));
            }
            if (product.getSold() == null) {
                product.setSold(0);
            }
            if (product.getDiscount() == null) {
                product.setDiscount(0);
            }
            
            product.setCreatedAt(LocalDateTime.now());
            product.setUpdatedAt(LocalDateTime.now());
            
            Product savedProduct = productRepository.save(product);
            
            // Populate category name for response
            if (savedProduct.getCategoryId() != null) {
                Optional<Category> category = categoryRepository.findById(savedProduct.getCategoryId());
                savedProduct.setCategory(category.map(Category::getName).orElse("Unknown"));
            }
            
            msg.setStatus(true);
            msg.setMessage("Product created successfully");
            msg.setData(savedProduct);

            return ResponseEntity.status(HttpStatus.CREATED).body(msg);

        } catch (Exception e) {
            logger.error("Failed to create product", e);
            msg.setStatus(false);
            msg.setMessage("Failed to create product: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(msg);
        }
    }

    @PutMapping("/products/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<MessageModel> updateProduct(@PathVariable @NotNull Long id, @RequestBody @Valid Product product) {
        MessageModel msg = new MessageModel();

        try {
            Optional<Product> existingProduct = productRepository.findById(id);
            if (existingProduct.isEmpty()) {
                msg.setStatus(false);
                msg.setMessage("Product not found");
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(msg);
            }

            product.setId(id);
            product.setUpdatedAt(LocalDateTime.now());
            Product updatedProduct = productRepository.save(product);
            
            // Populate category name for response
            if (updatedProduct.getCategoryId() != null) {
                Optional<Category> category = categoryRepository.findById(updatedProduct.getCategoryId());
                updatedProduct.setCategory(category.map(Category::getName).orElse("Unknown"));
            }
            
            msg.setStatus(true);
            msg.setMessage("Product updated successfully");
            msg.setData(updatedProduct);

            return ResponseEntity.status(HttpStatus.OK).body(msg);

        } catch (Exception e) {
            logger.error("Failed to update product with ID: {}", id, e);
            msg.setStatus(false);
            msg.setMessage("Failed to update product");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(msg);
        }
    }

    @DeleteMapping("/products/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Transactional
    public ResponseEntity<MessageModel> deleteProduct(@PathVariable @NotNull Long id) {
        MessageModel msg = new MessageModel();

        try {
            if (!productRepository.existsById(id)) {
                msg.setStatus(false);
                msg.setMessage("Product not found");
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(msg);
            }

            productRepository.deleteById(id);
            
            msg.setStatus(true);
            msg.setMessage("Product deleted successfully");

            return ResponseEntity.status(HttpStatus.OK).body(msg);

        } catch (Exception e) {
            logger.error("Failed to delete product with ID: {}", id, e);
            msg.setStatus(false);
            msg.setMessage("Failed to delete product");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(msg);
        }
    }

    @GetMapping("/users")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<MessageModel> getAllUsers() {
        Map<String, Object> result = new HashMap<>();
        MessageModel msg = new MessageModel();

        try {
            List<User> users = userRepository.findAll();
            result.put("users", users);
            
            msg.setStatus(true);
            msg.setMessage("Users retrieved successfully");
            msg.setData(result);

            return ResponseEntity.status(HttpStatus.OK).body(msg);

        } catch (Exception e) {
            logger.error("Failed to retrieve users", e);
            msg.setStatus(false);
            msg.setMessage("Failed to retrieve users");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(msg);
        }
    }

    @GetMapping("/analytics/sales")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<MessageModel> getSalesAnalytics() {
        Map<String, Object> result = new HashMap<>();
        MessageModel msg = new MessageModel();

        try {
            // Mock sales data - in production, query from orders table
            List<Map<String, Object>> salesData = Arrays.asList(
                Map.of("month", "Jan", "sales", 120, "revenue", 2400000),
                Map.of("month", "Feb", "sales", 190, "revenue", 3800000),
                Map.of("month", "Mar", "sales", 300, "revenue", 6000000),
                Map.of("month", "Apr", "sales", 280, "revenue", 5600000),
                Map.of("month", "May", "sales", 450, "revenue", 9000000),
                Map.of("month", "Jun", "sales", 380, "revenue", 7600000)
            );
            
            result.put("salesData", salesData);
            
            msg.setStatus(true);
            msg.setMessage("Sales analytics retrieved successfully");
            msg.setData(result);

            return ResponseEntity.status(HttpStatus.OK).body(msg);

        } catch (Exception e) {
            logger.error("Failed to retrieve sales analytics", e);
            msg.setStatus(false);
            msg.setMessage("Failed to retrieve sales analytics");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(msg);
        }
    }

    @GetMapping("/analytics/categories")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<MessageModel> getCategoryAnalytics() {
        Map<String, Object> result = new HashMap<>();
        MessageModel msg = new MessageModel();

        try {
            // Mock category data - in production, query from products/orders
            List<Map<String, Object>> categoryData = Arrays.asList(
                Map.of("name", "Groceries", "value", 45, "color", "#4CAF50"),
                Map.of("name", "Beverages", "value", 25, "color", "#2196F3"),
                Map.of("name", "Household", "value", 20, "color", "#FF9800"),
                Map.of("name", "Personal Care", "value", 10, "color", "#9C27B0")
            );
            
            result.put("categoryData", categoryData);
            
            msg.setStatus(true);
            msg.setMessage("Category analytics retrieved successfully");
            msg.setData(result);

            return ResponseEntity.status(HttpStatus.OK).body(msg);

        } catch (Exception e) {
            logger.error("Failed to retrieve category analytics", e);
            msg.setStatus(false);
            msg.setMessage("Failed to retrieve category analytics");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(msg);
        }
    }

    @GetMapping("/analytics/revenue")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<MessageModel> getRevenueAnalytics() {
        Map<String, Object> result = new HashMap<>();
        MessageModel msg = new MessageModel();

        try {
            // Mock revenue data - in production, query from orders table
            List<Map<String, Object>> revenueData = Arrays.asList(
                Map.of("month", "Jan", "revenue", 2400000, "profit", 480000),
                Map.of("month", "Feb", "revenue", 3800000, "profit", 760000),
                Map.of("month", "Mar", "revenue", 6000000, "profit", 1200000),
                Map.of("month", "Apr", "revenue", 5600000, "profit", 1120000),
                Map.of("month", "May", "revenue", 9000000, "profit", 1800000),
                Map.of("month", "Jun", "revenue", 7600000, "profit", 1520000)
            );
            
            result.put("revenueData", revenueData);
            
            msg.setStatus(true);
            msg.setMessage("Revenue analytics retrieved successfully");
            msg.setData(result);

            return ResponseEntity.status(HttpStatus.OK).body(msg);

        } catch (Exception e) {
            logger.error("Failed to retrieve revenue analytics", e);
            msg.setStatus(false);
            msg.setMessage("Failed to retrieve revenue analytics");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(msg);
        }
    }

    @GetMapping("/sales-report")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<MessageModel> getSalesReport(
            @RequestParam(required = false) String dateFrom,
            @RequestParam(required = false) String dateTo,
            @RequestParam(required = false) String categoryFilter,
            @RequestParam(required = false) String statusFilter) {
        Map<String, Object> result = new HashMap<>();
        MessageModel msg = new MessageModel();

        try {
            // Mock sales report data - in production, query from orders/order_items
            List<Map<String, Object>> salesData = Arrays.asList(
                Map.of(
                    "id", "ORD001",
                    "date", "2024-01-15",
                    "product", "Organic Apples (1kg)",
                    "category", "Groceries",
                    "quantity", 2,
                    "unitPrice", 25000,
                    "totalAmount", 50000,
                    "customer", "John Doe",
                    "status", "completed"
                ),
                Map.of(
                    "id", "ORD002",
                    "date", "2024-01-15",
                    "product", "Whole Grain Bread",
                    "category", "Groceries",
                    "quantity", 1,
                    "unitPrice", 15000,
                    "totalAmount", 15000,
                    "customer", "Jane Smith",
                    "status", "completed"
                )
            );
            
            List<Map<String, Object>> chartData = Arrays.asList(
                Map.of("date", "2024-01-10", "sales", 1200000, "orders", 45),
                Map.of("date", "2024-01-11", "sales", 1800000, "orders", 67),
                Map.of("date", "2024-01-12", "sales", 2200000, "orders", 89),
                Map.of("date", "2024-01-13", "sales", 1900000, "orders", 72),
                Map.of("date", "2024-01-14", "sales", 2500000, "orders", 95),
                Map.of("date", "2024-01-15", "sales", 2800000, "orders", 108)
            );
            
            result.put("salesData", salesData);
            result.put("chartData", chartData);
            
            msg.setStatus(true);
            msg.setMessage("Sales report retrieved successfully");
            msg.setData(result);

            return ResponseEntity.status(HttpStatus.OK).body(msg);

        } catch (Exception e) {
            logger.error("Failed to retrieve sales report", e);
            msg.setStatus(false);
            msg.setMessage("Failed to retrieve sales report");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(msg);
        }
    }
}