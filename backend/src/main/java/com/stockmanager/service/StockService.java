package com.stockmanager.service;

import com.stockmanager.dto.StockRequest;
import com.stockmanager.dto.StockResponse;
import com.stockmanager.entity.Stock;
import com.stockmanager.repository.StockRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class StockService {
    
    @Autowired
    private StockRepository stockRepository;
    
    public List<StockResponse> getAllStocks(Long userId) {
        return stockRepository.findByUserId(userId).stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    @Transactional
    public List<StockResponse> createStocks(Long userId, List<StockRequest> stockRequests) {
        validateStockRequests(stockRequests);
        
        List<Stock> stocks = stockRequests.stream()
                .map(request -> {
                    Stock stock = new Stock();
                    stock.setUserId(userId);
                    stock.setStockName(request.getStockName());
                    stock.setQuantity(request.getQuantity());
                    stock.setBuyPrice(request.getBuyPrice());
                    stock.setTotalPrice(request.getTotalPrice());
                    return stock;
                })
                .collect(Collectors.toList());
        
        List<Stock> savedStocks = stockRepository.saveAll(stocks);
        
        return savedStocks.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    @Transactional
    public StockResponse updateStock(Long userId, Long stockId, StockRequest stockRequest) {
        validateStockRequest(stockRequest);
        
        Stock stock = stockRepository.findByIdAndUserId(stockId, userId)
                .orElseThrow(() -> new RuntimeException("Stock not found or unauthorized"));
        
        stock.setStockName(stockRequest.getStockName());
        stock.setQuantity(stockRequest.getQuantity());
        stock.setBuyPrice(stockRequest.getBuyPrice());
        stock.setTotalPrice(stockRequest.getTotalPrice());
        
        Stock updatedStock = stockRepository.save(stock);
        return convertToResponse(updatedStock);
    }
    
    @Transactional
    public void deleteStock(Long userId, Long stockId) {
        Stock stock = stockRepository.findByIdAndUserId(stockId, userId)
                .orElseThrow(() -> new RuntimeException("Stock not found or unauthorized"));
        
        stockRepository.delete(stock);
    }
    
    private void validateStockRequests(List<StockRequest> stockRequests) {
        for (StockRequest request : stockRequests) {
            validateStockRequest(request);
        }
    }
    
    private void validateStockRequest(StockRequest request) {
        BigDecimal calculatedTotal = request.getBuyPrice()
                .multiply(new BigDecimal(request.getQuantity()));
        
        if (calculatedTotal.compareTo(request.getTotalPrice()) != 0) {
            throw new RuntimeException(
                "Total price mismatch for " + request.getStockName() + 
                ". Expected: " + calculatedTotal + ", Got: " + request.getTotalPrice()
            );
        }
    }
    
    private StockResponse convertToResponse(Stock stock) {
        return new StockResponse(
            stock.getId(),
            stock.getStockName(),
            stock.getQuantity(),
            stock.getBuyPrice(),
            stock.getTotalPrice(),
            stock.getCreatedAt(),
            stock.getUpdatedAt()
        );
    }
}
