import { Injectable } from "@angular/core";
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface LoginPayload {
  email: string;
  password: string;
}

interface RegisterPayload extends LoginPayload {
  username: string;
}


@Injectable({ providedIn: "root" })
export class UserService {

private API = 'http://localhost:5000/api/users';

  constructor(private http: HttpClient) {}

  login(data: LoginPayload): Observable<any> {
    return this.http.post(`${this.API}/login`, data);
  }

  register(data: RegisterPayload): Observable<any> {
    return this.http.post(`${this.API}/register`, data);
  }
  
  getCurrentUser() {

  }

}
