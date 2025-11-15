package com.stockmanager.service;

import com.stockmanager.dto.StockRequest;
import com.stockmanager.dto.StockResponse;
import com.stockmanager.entity.Stock;
import com.stockmanager.repository.StockRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class StockServiceTest {
    
    @Mock
    private StockRepository stockRepository;
    
    @InjectMocks
    private StockService stockService;
    
    @Test
    public void testCreateStocks_ValidData() {
        // Arrange
        Long userId = 1L;
        StockRequest request = new StockRequest();
        request.setStockName("AAPL");
        request.setQuantity(10);
        request.setBuyPrice(new BigDecimal("150.00"));
        request.setTotalPrice(new BigDecimal("1500.00"));
        
        Stock savedStock = new Stock();
        savedStock.setId(1L);
        savedStock.setUserId(userId);
        savedStock.setStockName("AAPL");
        savedStock.setQuantity(10);
        savedStock.setBuyPrice(new BigDecimal("150.00"));
        savedStock.setTotalPrice(new BigDecimal("1500.00"));
        
        when(stockRepository.saveAll(any())).thenReturn(Arrays.asList(savedStock));
        
        // Act
        List<StockResponse> result = stockService.createStocks(userId, Arrays.asList(request));
        
        // Assert
        assertNotNull(result);
        assertEquals(1, result.size());
        assertEquals("AAPL", result.get(0).getStockName());
        assertEquals(10, result.get(0).getQuantity());
        verify(stockRepository, times(1)).saveAll(any());
    }
    
    @Test
    public void testCreateStocks_InvalidTotalPrice() {
        // Arrange
        Long userId = 1L;
        StockRequest request = new StockRequest();
        request.setStockName("AAPL");
        request.setQuantity(10);
        request.setBuyPrice(new BigDecimal("150.00"));
        request.setTotalPrice(new BigDecimal("1000.00")); // Wrong total
        
        // Act & Assert
        assertThrows(RuntimeException.class, () -> {
            stockService.createStocks(userId, Arrays.asList(request));
        });
        
        verify(stockRepository, never()).saveAll(any());
    }
}
