package com.stockmanager.controller;

import com.stockmanager.dto.StockRequest;
import com.stockmanager.dto.StockResponse;
import com.stockmanager.security.JwtUtil;
import com.stockmanager.service.StockService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/stocks")
@CrossOrigin
public class StockController {
    
    @Autowired
    private StockService stockService;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @GetMapping
    public ResponseEntity<List<StockResponse>> getAllStocks(@RequestHeader("Authorization") String authHeader) {
        Long userId = extractUserIdFromToken(authHeader);
        List<StockResponse> stocks = stockService.getAllStocks(userId);
        return ResponseEntity.ok(stocks);
    }
    
    @PostMapping
    public ResponseEntity<?> createStocks(
            @RequestHeader("Authorization") String authHeader,
            @Valid @RequestBody List<StockRequest> stockRequests) {
        try {
            Long userId = extractUserIdFromToken(authHeader);
            List<StockResponse> savedStocks = stockService.createStocks(userId, stockRequests);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedStocks);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<?> updateStock(
            @RequestHeader("Authorization") String authHeader,
            @PathVariable Long id,
            @Valid @RequestBody StockRequest stockRequest) {
        try {
            Long userId = extractUserIdFromToken(authHeader);
            StockResponse updatedStock = stockService.updateStock(userId, id, stockRequest);
            return ResponseEntity.ok(updatedStock);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteStock(
            @RequestHeader("Authorization") String authHeader,
            @PathVariable Long id) {
        try {
            Long userId = extractUserIdFromToken(authHeader);
            stockService.deleteStock(userId, id);
            Map<String, String> response = new HashMap<>();
            response.put("message", "Stock deleted successfully");
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }
    
    private Long extractUserIdFromToken(String authHeader) {
        String token = authHeader.replace("Bearer ", "");
        return jwtUtil.extractUserId(token);
    }
}
