package com.example.banking.controller;

import com.example.banking.entity.Loan;
import com.example.banking.entity.Payment;
import com.example.banking.service.LoanService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/loans")
@Validated
public class LoanController {

    @Autowired
    private LoanService loanService;

    @PostMapping
    public ResponseEntity<Loan> apply(@RequestBody Loan loan) {
        return ResponseEntity.ok(loanService.applyLoan(loan));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Loan> get(@PathVariable Long id) {
        return ResponseEntity.ok(loanService.getLoan(id));
    }

    @GetMapping
    public ResponseEntity<List<Loan>> getAll() {
        return ResponseEntity.ok(loanService.getAllLoans());
    }

    @GetMapping("/account/{accountId}")
    public ResponseEntity<List<Loan>> getByAccount(@PathVariable Long accountId) {
        return ResponseEntity.ok(loanService.getLoansForAccount(accountId));
    }

    @PostMapping("/{loanId}/pay")
    public ResponseEntity<Payment> pay(@PathVariable Long loanId, @RequestParam Double amount) {
        return ResponseEntity.ok(loanService.makePayment(loanId, amount));
    }
}
