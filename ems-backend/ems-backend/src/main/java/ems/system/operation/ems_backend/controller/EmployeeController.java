package ems.system.operation.ems_backend.controller;

import ems.system.operation.ems_backend.entity.Employee;
import ems.system.operation.ems_backend.service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/employees")
public class EmployeeController
{
    @Autowired
    private EmployeeService employeeService;

    //create
    @PostMapping("/create")
    ResponseEntity<Employee> createEmployee(@RequestBody Employee employee)
    {
        return new ResponseEntity<>(employeeService.createEmployee(employee), HttpStatus.CREATED);
    }
    //getById
    @GetMapping("/{id}")
    ResponseEntity<Employee> getById(@PathVariable Long id)
    {
        try
        {
            return new ResponseEntity<>(employeeService.getById(id), HttpStatus.OK);
        }
        catch (RuntimeException e)
        {
            return new ResponseEntity<>(null,HttpStatus.NOT_FOUND);
        }
    }
    //getAllById
    @GetMapping
    ResponseEntity<List<Employee>> getAllId()
    {
        return new ResponseEntity<>(employeeService.getAllId(),HttpStatus.OK);
    }
    //Update

    @PutMapping("/{id}")
    public ResponseEntity<Employee> updateEmployee(@PathVariable Long id,
                                                   @RequestBody Employee employee) {
        return new ResponseEntity<>(employeeService.updateEmployee(id, employee), HttpStatus.OK);
    }

    //Delete
    @DeleteMapping("/{id}")
    void deleteEmployee(@PathVariable Long id)
    {
        employeeService.deleteEmployee(id);
    }

    @GetMapping("/page")
    public ResponseEntity<Page<Employee>> getEmployeesWithPagination(@RequestParam(defaultValue = "0") int page, @RequestParam(defaultValue = "6") int size)
    {
        return new ResponseEntity<>(employeeService.getEmployeesWithPagination(page, size),HttpStatus.OK);
    }
}
