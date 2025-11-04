package com.example.banking.service;

import org.springframework.stereotype.Service;

@Service
public class EMIService {
    public double calculateEMI(double principal, double annualRate, int months) {
        if (months <= 0) return 0.0;
        double monthlyRate = (annualRate / 12.0) / 100.0;
        if (monthlyRate == 0) return principal / months;
        double factor = Math.pow(1 + monthlyRate, months);
        return (principal * monthlyRate * factor) / (factor - 1);
    }
}
