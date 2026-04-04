import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import {
  GET_ALL_EMPLOYEES,
  GET_EMPLOYEE_BY_ID,
  ADD_EMPLOYEE,
  UPDATE_EMPLOYEE,
  DELETE_EMPLOYEE,
  SEARCH_EMPLOYEES
} from '../graphql/operations';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  constructor(private apollo: Apollo) {}

  getAllEmployees() {
    return this.apollo.watchQuery<any>({
      query: GET_ALL_EMPLOYEES,
      fetchPolicy: 'network-only'
    }).valueChanges;
  }

  getEmployeeById(id: string) {
    return this.apollo.watchQuery<any>({
      query: GET_EMPLOYEE_BY_ID,
      variables: { id },
      fetchPolicy: 'network-only'
    }).valueChanges;
  }

  addEmployee(employee: any) {
    return this.apollo.mutate({
      mutation: ADD_EMPLOYEE,
      variables: { input: employee }
    });
  }

  updateEmployee(id: string, employee: any) {
    return this.apollo.mutate({
      mutation: UPDATE_EMPLOYEE,
      variables: { id, input: employee }
    });
  }

  deleteEmployee(id: string) {
    return this.apollo.mutate({
      mutation: DELETE_EMPLOYEE,
      variables: { id }
    });
  }

  searchEmployees(department?: string, position?: string) {
    return this.apollo.watchQuery<any>({
      query: SEARCH_EMPLOYEES,
      variables: { department, position },
      fetchPolicy: 'network-only'
    }).valueChanges;
  }
}