package com.example.demo.controller;

import com.example.demo.entity.Employee;
import com.example.demo.service.EmployeeService;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api")
public class EmployeeController {

    private final EmployeeService service;

    public EmployeeController(EmployeeService service) {
        this.service = service;
    }

    @GetMapping("/employees")
    public Page<Employee> getEmployees(
            @RequestParam int page,
            @RequestParam int size
    ) {
        return service.getEmployees(page, size);
    }

    @GetMapping("/load")
    public String loadEmployees() {
        return service.loadEmployees();
    }
    @GetMapping("/test")
    public String test() {
        return "test ok";
    }
}

