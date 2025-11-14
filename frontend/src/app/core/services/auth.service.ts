import { Injectable } from '@angular/core';
import { Apollo, gql } from 'apollo-angular';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { map } from 'rxjs/operators';
import { AuthResponse, LoginInput, RegisterInput, User, ForgotPasswordInput, ResetPasswordInput } from '../../shared/models/user.model';

const LOGIN_MUTATION = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      accessToken
      user {
        _id
        email
        balance
        createdAt
        updatedAt
      }
    }
  }
`;

const REGISTER_MUTATION = gql`
  mutation Register($input: RegisterInput!) {
    register(input: $input) {
      accessToken
      user {
        _id
        email
        balance
        createdAt
        updatedAt
      }
    }
  }
`;

const ME_QUERY = gql`
  query Me {
    me {
      _id
      email
      balance
      createdAt
      updatedAt
    }
  }
`;

const FORGOT_PASSWORD_MUTATION = gql`
  mutation ForgotPassword($input: ForgotPasswordInput!) {
    forgotPassword(input: $input)
  }
`;

const RESET_PASSWORD_MUTATION = gql`
  mutation ResetPassword($input: ResetPasswordInput!) {
    resetPassword(input: $input) {
      _id
      email
    }
  }
`;

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private apollo: Apollo) {
    this.loadCurrentUser();
  }

  login(input: LoginInput): Observable<AuthResponse> {
    return this.apollo.mutate<{ login: AuthResponse }>({
      mutation: LOGIN_MUTATION,
      variables: { input }
    }).pipe(
      map(result => result.data!.login),
      tap(response => this.handleAuthResponse(response))
    );
  }

  register(input: RegisterInput): Observable<AuthResponse> {
    return this.apollo.mutate<{ register: AuthResponse }>({
      mutation: REGISTER_MUTATION,
      variables: { input }
    }).pipe(
      map(result => result.data!.register),
      tap(response => this.handleAuthResponse(response))
    );
  }

  forgotPassword(input: ForgotPasswordInput): Observable<string> {
    return this.apollo.mutate<{ forgotPassword: string }>({
      mutation: FORGOT_PASSWORD_MUTATION,
      variables: { input }
    }).pipe(
      map(result => result.data!.forgotPassword)
    );
  }

  resetPassword(input: ResetPasswordInput): Observable<User> {
    return this.apollo.mutate<{ resetPassword: User }>({
      mutation: RESET_PASSWORD_MUTATION,
      variables: { input }
    }).pipe(
      map(result => result.data!.resetPassword)
    );
  }

  getCurrentUser(): Observable<User> {
    return this.apollo.query<{ me: User }>({
      query: ME_QUERY
    }).pipe(
      map(result => {
        this.currentUserSubject.next(result.data.me);
        return result.data.me;
      })
    );
  }

  logout(): void {
    localStorage.removeItem('token');
    this.currentUserSubject.next(null);
    this.apollo.client.clearStore();
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  private handleAuthResponse(response: AuthResponse): void {
    localStorage.setItem('token', response.accessToken);
    this.currentUserSubject.next(response.user);
  }

  private loadCurrentUser(): void {
    if (this.isAuthenticated()) {
      this.getCurrentUser().subscribe({
        error: () => this.logout()
      });
    }
  }
}
