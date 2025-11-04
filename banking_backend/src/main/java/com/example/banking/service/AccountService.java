package com.example.banking.service;

import com.example.banking.entity.Account;
import com.example.banking.exception.ResourceNotFoundException;
import com.example.banking.repository.AccountRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class AccountService {

    @Autowired
    private AccountRepository accountRepository;

    public Account createAccount(Account account) {
        account.setAccountNumber(generateAccountNumber());
        if (account.getBalance() == null) account.setBalance(0.0);
        return accountRepository.save(account);
    }

    public Account getAccount(Long id) {
        return accountRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Account not found with id: " + id));
    }

    public List<Account> getAllAccounts() {
        return accountRepository.findAll();
    }

    @Transactional
    public Account deposit(Long id, Double amount) {
        if (amount == null || amount <= 0) throw new IllegalArgumentException("Amount must be positive");
        Account acc = getAccount(id);
        acc.setBalance(acc.getBalance() + amount);
        return accountRepository.save(acc);
    }

    @Transactional
    public Account withdraw(Long id, Double amount) {
        if (amount == null || amount <= 0) throw new IllegalArgumentException("Amount must be positive");
        Account acc = getAccount(id);
        if (acc.getBalance() < amount) throw new IllegalArgumentException("Insufficient balance");
        acc.setBalance(acc.getBalance() - amount);
        return accountRepository.save(acc);
    }

    @Transactional
    public void transfer(Long fromId, Long toId, Double amount) {
        if (fromId.equals(toId)) throw new IllegalArgumentException("From and To accounts must differ");
        withdraw(fromId, amount);
        deposit(toId, amount);
    }

    private String generateAccountNumber() {
        return UUID.randomUUID().toString().replaceAll("-", "").substring(0, 16).toUpperCase();
    }
}
