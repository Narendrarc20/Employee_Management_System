import axios from 'axios';

const API_BASE_URL = "http://localhost:8080/api/employees";

class EmployeeService {
    getAllEmployees() {
        return axios.get(API_BASE_URL);
    }

    createEmployee(employee) {
        return axios.post(API_BASE_URL, employee);
    }

    getEmployeeById(id) {
        return axios.get(`${API_BASE_URL}/${id}`);
    }

    updateEmployee(id, employee) {
        return axios.put(`${API_BASE_URL}/${id}`, employee);
    }

    deleteEmployee(id) {
        return axios.delete(`${API_BASE_URL}/${id}`);
    }
}

export default new EmployeeService();