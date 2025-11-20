import React, { useEffect, useState } from 'react'
import { createEmployee, updateEmployee } from '../Services/EmployeeService';
import { useNavigate, useParams } from 'react-router-dom';
import { getById } from '../Services/EmployeeService';


function EmployeeComponent() {

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');

    const {id} = useParams();

    const [errors, setErrors] = useState({
        firstName: '',
        lastName: '',
        email: ''
    })

    const navigate = useNavigate();

    useEffect(() =>{
        if(id){
            getById(id).then((response) => {
                setFirstName(response.data.firstName);
                setLastName(response.data.lastName);
                setEmail(response.data.email);
            }).catch(error => {
                console.log(error);
            })  
        }
    },[id])

function saveOrUpdateEmployee(event) {
    event.preventDefault();
    if(validateForm()){
        const employee = { firstName, lastName, email };
        console.log(employee);

    if(id) {
        // Update existing employee
        updateEmployee(id,employee).then((response) => {
            console.log(response.data);
            navigate('/employee');
        }).catch(error => {
            console.log(error);
        })
        
    }
    else{
        createEmployee(employee).then((response) => {
        console.log(response.data);
        navigate('/employee');
        }).catch(error => {
            console.log(error);
        })
    }

    
    }
    
    // Here you can add the logic to send 'employee' data to the backend service
}

function validateForm() {
    let valid = true;
    const errorcopy = {... errors};

    if (!firstName) {
        errorcopy.firstName = 'First Name is required';
        valid = false;
    } else {
        errorcopy.firstName = '';
    }

    if (!lastName) {
        errorcopy.lastName = 'Last Name is required';
        valid = false;
    } else {
        errorcopy.lastName = '';
    }

    if (!email) {
        errorcopy.email = 'Email is required';
        valid = false;
    } else {
        errorcopy.email = '';
    }

    setErrors(errorcopy);
    return valid;

}

function pageTitle(){
    if(id)
        {
            return <h2 className='text-center'>UPDATE EMPLOYEE</h2>
        }
    else
        {
            return <h2 className='text-center'>ADD EMPLOYEE</h2>
        }
}


  return (
    <div>
        <div className='container'>
            <div className='row'>
                <div className='card col-md-6 offset-md-3 offset-md-3'>

                    {pageTitle()}

                    <div className='card-body'>
                        <form>
                            <div className='form-group mb-2'>
                                <label className='form-label'>First Name :</label>
                                <input
                                    type="text"
                                    placeholder='Enter First Name'
                                    name='firstName'
                                    className={`form-control ${errors.firstName ?  'is-invalid' : ''}`}
                                    value={firstName}
                                    onChange={(event) => setFirstName(event.target.value)}
                                />
                                {errors.firstName && <div className='invalid-feedback'>{errors.firstName}</div>}
                            </div>

                            <div className='form-group mb-2'>
                                <label className='form-label'>Last Name :</label>
                                <input
                                    type="text"
                                    placeholder='Enter Last Name'
                                    name='lastName'
                                    className={`form-control ${errors.lastName ?  'is-invalid' : ''}`}
                                    value={lastName}
                                    onChange={(event) => setLastName(event.target.value)}
                                />
                                {errors.lastName && <div className='invalid-feedback'>{errors.lastName}</div>}
                            </div>

                            <div className='form-group mb-2'>
                                <label className='form-label'>Email :</label>
                                <input
                                    type="text"
                                    placeholder='Enter Email'
                                    name='email'
                                    className={`form-control ${errors.email ?  'is-invalid' : ''}`}
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                />
                                {errors.email && <div className='invalid-feedback'>{errors.email}</div>}
                            </div>
                            <button className='btn btn-primary' type='submit' onClick={saveOrUpdateEmployee}>Submit</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default EmployeeComponent