const typeDefs = `#graphql
  type User {
    id: ID!
    username: String!
    email: String!
    createdAt: String
    updatedAt: String
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type Employee {
    id: ID!
    first_name: String!
    last_name: String!
    email: String!
    gender: String
    designation: String
    salary: Float
    date_of_joining: String
    department: String
    position: String
    employee_photo: String
    createdAt: String
    updatedAt: String
  }

  input SignupInput {
    username: String!
    email: String!
    password: String!
  }

  input LoginInput {
    email: String!
    password: String!
  }

  input EmployeeInput {
    first_name: String!
    last_name: String!
    email: String!
    gender: String
    designation: String
    salary: Float
    date_of_joining: String
    department: String
    position: String
    employee_photo: String
  }

  input EmployeeUpdateInput {
    first_name: String
    last_name: String
    email: String
    gender: String
    designation: String
    salary: Float
    date_of_joining: String
    department: String
    position: String
    employee_photo: String
  }

  type Query {
    hello: String
    getAllEmployees: [Employee!]!
    searchEmployeeById(id: ID!): Employee
    searchEmployees(department: String, position: String): [Employee!]!
    me: User
  }

  type Mutation {
    signup(input: SignupInput!): User!
    login(input: LoginInput!): AuthPayload!

    addEmployee(input: EmployeeInput!): Employee!
    updateEmployeeById(id: ID!, input: EmployeeUpdateInput!): Employee!
    deleteEmployeeById(id: ID!): Employee!
  }
`;

module.exports = typeDefs;