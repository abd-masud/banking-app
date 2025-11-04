package com.example.banking.entity;

import jakarta.persistence.*;
import java.util.Objects;

@Entity
@Table(name = "loans")
public class Loan {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long accountId;

    @Column(nullable = false)
    private Double principal;

    @Column(nullable = false)
    private Double interestRate; // annual percentage

    @Column(nullable = false)
    private Integer tenureMonths;

    @Column(nullable = false)
    private Double emi;

    public Loan() {}

    public Loan(Long accountId, Double principal, Double interestRate, Integer
            tenureMonths, Double emi) {
        this.accountId = accountId;
        this.principal = principal;
        this.interestRate = interestRate;
        this.tenureMonths = tenureMonths;
        this.emi = emi;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getAccountId() {
        return accountId;
    }

    public void setAccountId(Long accountId) {
        this.accountId = accountId;
    }

    public Double getPrincipal() {
        return principal;
    }

    public void setPrincipal(Double principal) {
        this.principal = principal;
    }

    public Double getInterestRate() {
        return interestRate;
    }

    public void setInterestRate(Double interestRate) {
        this.interestRate = interestRate;
    }

    public Integer getTenureMonths() {
        return tenureMonths;
    }

    public void setTenureMonths(Integer tenureMonths) {
        this.tenureMonths = tenureMonths;
    }

    public Double getEmi() {
        return emi;

    }
    public void setEmi(Double emi) {
        this.emi = emi;

    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Loan)) return false;
        Loan loan = (Loan) o;
        return Objects.equals(id, loan.id);

    }
    @Override
    public int hashCode() {
        return Objects.hash(id);
    }
}