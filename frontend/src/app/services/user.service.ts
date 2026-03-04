import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // L'URL de base correspond au @RequestMapping("/users") de ton Java
  private apiUrl = 'http://localhost:8080/users';
  
  private userToEdit: any = null;

  constructor(private http: HttpClient) { }

  // --- ACTIONS API ---

  getAllUsers(): Observable<any[]> {
    // Suppression de "/all" car ton Java utilise juste @GetMapping
    return this.http.get<any[]>(this.apiUrl);
  }

  register(user: any): Observable<any> {
    // Garde "/register" car ton Java utilise @PostMapping("/register")
    return this.http.post(`${this.apiUrl}/register`, user);
  }

  updateUser(id: number, user: any): Observable<any> {
    // Suppression de "/update" car ton Java utilise juste @PutMapping("/{id}")
    return this.http.put(`${this.apiUrl}/${id}`, user);
  }

  deleteUser(id: number): Observable<any> {
    // Suppression de "/delete" car ton Java utilise juste @DeleteMapping("/{id}")
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // --- GESTION DU MODE ÉDITION ---
  setUserToEdit(user: any): void {
    this.userToEdit = user;
  }

  getUserToEdit(): any {
    return this.userToEdit;
  }

  clearUserToEdit(): void {
    this.userToEdit = null;
  }
}