package com.example.employeemanagement.mapper;

import com.example.employeemanagement.dto.EmployeeDTO;
import com.example.employeemanagement.entity.Employee;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface EmployeeMapper {

    // MapStruct automatically matches fields with the same name (id, name, email, etc.)
    Employee toEntity(EmployeeDTO dto);

    EmployeeDTO toDto(Employee entity);
}