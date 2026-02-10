package com.example.employeemanagement.service;

import com.example.employeemanagement.dto.EmployeeDTO;
import jakarta.validation.Valid;

import java.util.List;

public interface EmployeeService {

    EmployeeDTO createEmployee(EmployeeDTO dto);

    List<EmployeeDTO> getAllEmployees();

    List<EmployeeDTO> findAll();

    EmployeeDTO getEmployeeById(Long id);

    EmployeeDTO updateEmployee(Long id, @Valid EmployeeDTO employeeDTO);

    void deleteEmployee(Long id);
}
