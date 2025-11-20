import React, { useEffect, useState } from 'react'
import { getAllEmployees } from '../Services/EmployeeService'; // It will be used when print all the employees in same page without dividing into pages
import { useNavigate } from 'react-router-dom';
import { deleteEmployee } from '../Services/EmployeeService';
import { getEmployeesByPage } from '../Services/EmployeeService';

function Employeelist() {

   const [employee, setEmployee] = useState([])
   const [page, setPage] = useState(0);
   const [totalPages, setTotalPages] = useState(0);
   const [size] = useState(6);

   const navigate = useNavigate();

   useEffect(() =>{
        listEmployees();
   }, [page])

   function listEmployees(){
        getEmployeesByPage(page, size).then((response) => {    // getAllEmployees()  -> It will be used when print all the employees in same page without dividing into pages
            console.log("Backend response:", response.data);
            setEmployee(response.data.content);
            setTotalPages(response.data.totalPages);
        }).catch(error => {
            console.log(error);
        })
   }

   function addnewems(){
        navigate('/add-employee');
   }

   function updateEmployee(id){
        navigate(`/update-employee/${id}`);
   }

   function removeEmployee(id){
        deleteEmployee(id).then((response) => {
            listEmployees();
        }).catch(error => {
            console.log(error);
        })
   }

   function prevPage(){
       if (page > 0) setPage(page - 1);
   }

   function nextPage(){
       if (page < totalPages - 1) setPage(page + 1);
   }

  return (
    <div className='container'>

        <h2 className='mb-3'>LIST OF EMPLOYEES</h2>
        
        <button type="button" className="btn btn-success mb-2" onClick={addnewems}> + Add Employee</button>
        
        <div style={{ maxHeight: "400px", overflowY: "auto" }}>
            <table className='table table-striped table-bordered'>
                <thead>
                    <tr>
                        <th className='text-center'> Employee Id</th>
                        <th className='text-center'> Employee First Name</th>
                        <th className='text-center'> Employee Second Name</th>
                        <th className='text-center'> Employee Email</th>
                        <th className='text-center'>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        employee.map(emp => 
                        (
                            <tr key={emp.id}>
                                <td className='text-center'>{emp.id}</td>
                                <td>{emp.firstName}</td>
                                <td>{emp.lastName}</td>
                                <td>{emp.email}</td>
                                <td>
                                <button className='btn btn-primary' onClick={() => updateEmployee(emp.id)} style={{marginLeft:'35px'}}>Update</button>

                                <button className='btn btn-danger' onClick={() => removeEmployee(emp.id)} style={{marginLeft:'35px'}}>Delete</button>
                                </td>
                            </tr>

                        ))
                    }
                </tbody>
            </table>
        </div>
        

        <div className='d-flex justify-content-center align-items-center mb-4'>
            <button type="button" className="btn btn-secondary me-4 mb-4" onClick={prevPage} disabled={page ===0}>Previous</button>
            <span className='align-self-center mb-4'>
                Page {page + 1} of {totalPages}
            </span>
            <button type="button" className="btn btn-secondary ms-4 mb-4" onClick={nextPage} disabled={page === totalPages - 1}>Next</button>
        </div>
    </div>
  )
}

export default Employeelist