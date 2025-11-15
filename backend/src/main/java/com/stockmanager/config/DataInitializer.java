package com.stockmanager.config;

import com.stockmanager.entity.UserInfo;
import com.stockmanager.repository.UserInfoRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initData(UserInfoRepository userInfoRepository) {
        return args -> {
            if (!userInfoRepository.existsByUsername("Testuser")) {
                UserInfo user = new UserInfo();
                user.setUsername("Testuser");
                user.setPassword("Testuser123");
                userInfoRepository.save(user);
                System.out.println("Seed user 'Testuser' created successfully");
            }
        };
    }
}
