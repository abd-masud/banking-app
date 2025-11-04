package com.example.banking.service;

import com.example.banking.entity.Loan;
import com.example.banking.entity.Payment;
import com.example.banking.exception.ResourceNotFoundException;
import com.example.banking.repository.LoanRepository;
import com.example.banking.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class LoanService {

    @Autowired
    private LoanRepository loanRepository;

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private EMIService emiService;

    public Loan applyLoan(Loan loan) {
        double emi = emiService.calculateEMI(loan.getPrincipal(), loan.getInterestRate(), loan.getTenureMonths());
        loan.setEmi(emi);
        return loanRepository.save(loan);
    }

    public Loan getLoan(Long id) {
        return loanRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Loan not found with id: " + id));
    }

    public List<Loan> getAllLoans() {
        return loanRepository.findAll();
    }

    public List<Loan> getLoansForAccount(Long accountId) {
        return loanRepository.findByAccountId(accountId);
    }

    @Transactional
    public Payment makePayment(Long loanId, Double amount) {
        Loan loan = getLoan(loanId);
        if (amount == null || amount <= 0) throw new IllegalArgumentException("Amount must be positive");
        Payment payment = new Payment();
        payment.setLoanId(loanId);
        payment.setAmount(amount);
        payment.setPaymentDate(LocalDate.now());
        return paymentRepository.save(payment);
    }
}
