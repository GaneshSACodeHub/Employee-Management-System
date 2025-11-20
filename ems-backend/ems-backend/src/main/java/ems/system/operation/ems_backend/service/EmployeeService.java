package ems.system.operation.ems_backend.service;

import ems.system.operation.ems_backend.entity.Employee;
import ems.system.operation.ems_backend.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeService {
    @Autowired
    private EmployeeRepository employeeRepository;

    //Create
    public Employee createEmployee(Employee e)
    {
        return employeeRepository.save(e);
    }

    //getById
    public Employee getById(Long id)
    {
        return employeeRepository.findById(id).orElseThrow(() -> new RuntimeException("Employee Not Found"));
    }

    //getAllById
    public List<Employee> getAllId()
    {
        return employeeRepository.findAll();
    }

    //update
    public Employee updateEmployee(Long id, Employee e)
    {
        Employee existing = getById(id); // fetch existing

        existing.setFirstName(e.getFirstName());
        existing.setLastName(e.getLastName());
        existing.setEmail(e.getEmail());

        return employeeRepository.save(existing);
    }

    //Delete
    public void deleteEmployee(Long id)
    {
        employeeRepository.delete(getById(id));
    }

    //Pagination
    public Page<Employee> getEmployeesWithPagination(int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return employeeRepository.findAll(pageable);
    }



}
