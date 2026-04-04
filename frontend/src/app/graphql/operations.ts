import { gql } from 'apollo-angular';

export const LOGIN = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      token
      user {
        id
        username
        email
      }
    }
  }
`;

export const SIGNUP = gql`
  mutation Signup($input: SignupInput!) {
    signup(input: $input) {
      id
      username
      email
    }
  }
`;

export const GET_ALL_EMPLOYEES = gql`
  query GetAllEmployees {
    getAllEmployees {
      id
      first_name
      last_name
      email
      department
      position
      designation
      salary
      employee_photo
    }
  }
`;

export const GET_EMPLOYEE_BY_ID = gql`
  query SearchEmployeeById($id: ID!) {
    searchEmployeeById(id: $id) {
      id
      first_name
      last_name
      email
      gender
      designation
      salary
      date_of_joining
      department
      position
      employee_photo
    }
  }
`;

export const ADD_EMPLOYEE = gql`
  mutation AddEmployee($input: EmployeeInput!) {
    addEmployee(input: $input) {
      id
      first_name
      last_name
      email
    }
  }
`;

export const UPDATE_EMPLOYEE = gql`
  mutation UpdateEmployeeById($id: ID!, $input: EmployeeUpdateInput!) {
    updateEmployeeById(id: $id, input: $input) {
      id
      first_name
      last_name
      email
      department
      position
    }
  }
`;

export const DELETE_EMPLOYEE = gql`
  mutation DeleteEmployeeById($id: ID!) {
    deleteEmployeeById(id: $id) {
      id
      first_name
      last_name
    }
  }
`;

export const SEARCH_EMPLOYEES = gql`
  query SearchEmployees($department: String, $position: String) {
    searchEmployees(department: $department, position: $position) {
      id
      first_name
      last_name
      email
      department
      position
    }
  }
`;