package com.example.demo.service;

import com.example.demo.entity.Employee;
import com.example.demo.repository.EmployeeRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class EmployeeService {

    private final EmployeeRepository repository;

    public EmployeeService(EmployeeRepository repository) {
        this.repository = repository;
    }

    public String loadEmployees() {

        List<Employee> list = new ArrayList<>();

        for (int i = 1; i <= 1000; i++) {
            list.add(new Employee(
                    "Employee_" + i,
                    "employee" + i + "@gmail.com"
            ));
        }

        repository.saveAll(list);

        return "1000 employees inserted successfully";
    }

    public Page<Employee> getEmployees(int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return repository.findAll(pageable);
    }
}

