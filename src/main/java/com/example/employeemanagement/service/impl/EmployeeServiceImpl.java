package com.example.employeemanagement.service.impl;

import com.example.employeemanagement.dto.EmployeeDTO;
import com.example.employeemanagement.entity.Employee;
import com.example.employeemanagement.mapper.EmployeeMapper;
import com.example.employeemanagement.repository.EmployeeRepository;
import com.example.employeemanagement.service.EmployeeService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository repository;
    private final EmployeeMapper mapper;

    @Override
    public EmployeeDTO createEmployee(EmployeeDTO dto) {
        Employee employee = mapper.toEntity(dto);
        employee.setActive(true);
        Employee savedEmployee = repository.save(employee);
        return mapper.toDto(savedEmployee);
    }

    @Override
    public List<EmployeeDTO> getAllEmployees() {
        List<Employee> employees = repository.findAll();

        // Add a print statement here to see if the DB is actually returning data
        System.out.println("Employees found in DB: " + employees.size());

        return employees.stream()
                .map(emp -> mapper.toDto(emp))
                .filter(dto -> dto != null) // Safety check
                .toList();
    }

    @Override
    public List<EmployeeDTO> findAll() {
        return List.of();
    }

    // 1. GET BY ID
    @Override
    public EmployeeDTO getEmployeeById(Long id) {
        Employee employee = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found with id: " + id));
        return mapper.toDto(employee);
    }

    // 2. UPDATE
    @Override
    public EmployeeDTO updateEmployee(Long id, EmployeeDTO dto) {
        Employee existingEmployee = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found with id: " + id));

        // Update fields from DTO to Entity
        existingEmployee.setName(dto.getName());
        existingEmployee.setEmail(dto.getEmail());
        existingEmployee.setDepartment(dto.getDepartment());
        existingEmployee.setDesignation(dto.getDesignation());
        existingEmployee.setRole(dto.getRole());
        existingEmployee.setActive(dto.isActive());

        Employee updatedEmployee = repository.save(existingEmployee);
        return mapper.toDto(updatedEmployee);
    }

    // 3. DELETE
    @Override
    public void deleteEmployee(Long id) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("Cannot delete: Employee not found with id: " + id);
        }
        repository.deleteById(id);
    }
}
