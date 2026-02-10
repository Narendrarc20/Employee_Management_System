    package com.example.employeemanagement.controller;

    import com.example.employeemanagement.dto.EmployeeDTO;
    import com.example.employeemanagement.service.EmployeeService;
    import io.swagger.v3.oas.annotations.Operation;
    import jakarta.validation.Valid;
    import lombok.RequiredArgsConstructor;
    import org.springframework.http.ResponseEntity;
    import org.springframework.web.bind.annotation.*;

    import java.util.List;

    @RestController
    @RequestMapping("/api/employees")
    @RequiredArgsConstructor
    @CrossOrigin(origins = "http://localhost:3000")
    public class EmployeeController {

        private final EmployeeService service;


        @PostMapping
        public ResponseEntity<EmployeeDTO> createEmployee(@Valid @RequestBody EmployeeDTO employeeDTO) {
            // Log this to see if email is null here
            System.out.println("Received Email: " + employeeDTO.getEmail());
            return ResponseEntity.ok(service.createEmployee(employeeDTO));
        }

        @Operation(summary = "Get all employees", description = "Returns a list of all active employees in the system")
        @GetMapping
        public List<EmployeeDTO> getAllEmployees() {
            return service.getAllEmployees();
        }

        // 1. GET by ID
        @GetMapping("/{id}")
        public ResponseEntity<EmployeeDTO> getEmployeeById(@PathVariable Long id) {
            return ResponseEntity.ok(service.getEmployeeById(id));
        }

        // 2. UPDATE (PUT)
        @PutMapping("/{id}")
        public ResponseEntity<EmployeeDTO> updateEmployee(@PathVariable Long id, @Valid @RequestBody EmployeeDTO employeeDTO) {
            return ResponseEntity.ok(service.updateEmployee(id, employeeDTO));
        }

        // 3. DELETE
        @DeleteMapping("/{id}")
        public ResponseEntity<String> deleteEmployee(@PathVariable Long id) {
            service.deleteEmployee(id);
            return ResponseEntity.ok("Employee deleted successfully with ID: " + id);
        }
    }