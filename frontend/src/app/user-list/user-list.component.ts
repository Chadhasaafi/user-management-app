import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { UserService } from '../services/user.service'; // Utilise le service pour la cohérence

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})
export class UserListComponent implements OnInit {
  users: any[] = [];

  constructor(
    private userService: UserService, // Utilisation du service centralisé
    public router: Router
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    // Utilise la méthode du service qui pointe vers /api/users/all
    this.userService.getAllUsers().subscribe({
      next: (data) => {
        this.users = data;
        console.log('Données chargées :', data);
      },
      error: (err) => {
        console.error('Erreur de chargement', err);
      }
    });
  }

  // --- MÉTHODE MODIFIER CORRIGÉE ---
  editUser(user: any): void {
    // 1. On stocke l'utilisateur dans le service pour que le formulaire puisse le récupérer
    this.userService.setUserToEdit(user);
    // 2. On redirige vers la page d'inscription (qui passera en mode modification)
    this.router.navigate(['/register']);
  }

  deleteUser(id: number): void {
    if (confirm("Voulez-vous supprimer cet utilisateur ?")) {
      this.userService.deleteUser(id).subscribe({
        next: () => {
          this.loadUsers(); // Recharge la liste après suppression
        },
        error: (err) => console.error("Erreur lors de la suppression", err)
      });
    }
  }

  goToRegister(): void {
    this.userService.clearUserToEdit(); // On vide avant d'ajouter un nouvel utilisateur
    this.router.navigate(['/register']);
  }
}