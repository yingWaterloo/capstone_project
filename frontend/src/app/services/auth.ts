import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { Router } from '@angular/router';
import { LOGIN, SIGNUP } from '../graphql/operations';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  constructor(
    private apollo: Apollo,
    private router: Router
  ) {}

  signup(userData: { username: string; email: string; password: string }) {
    return this.apollo.mutate({
      mutation: SIGNUP,
      variables: {
        input: userData
      }
    });
  }

  login(credentials: { email: string; password: string }) {
    return this.apollo.mutate<any>({
      mutation: LOGIN,
      variables: {
        input: credentials
      }
    });
  }

  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}