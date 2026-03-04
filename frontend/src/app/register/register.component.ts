import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {
  // Objet lié aux champs du formulaire via [(ngModel)]
  user: any = {
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  };

  isEditMode: boolean = false;

  constructor(
    public userService: UserService, 
    public router: Router // Changé en 'public' pour corriger l'erreur TS2341
  ) {}

  ngOnInit(): void {
    // Vérifie si on arrive de la liste après avoir cliqué sur "Modifier"
    const userToEdit = this.userService.getUserToEdit();
    if (userToEdit) {
      this.user = { ...userToEdit }; // Remplit les champs avec les données existantes
      this.isEditMode = true;
    }
  }

  // Méthode principale appelée lors du clic sur le bouton de validation
  onSubmit(): void {
    if (this.isEditMode) {
      this.updateExistingUser(); // Appelle le PUT vers le backend
    } else {
      this.createNewUser(); // Appelle le POST vers le backend
    }
  }

  updateExistingUser(): void {
    this.userService.updateUser(this.user.id, this.user).subscribe({
      next: (response) => {
        alert('Modification réussie !');
        this.finishAction();
      },
      error: (err) => {
        console.error(err);
        alert('Erreur lors de la modification.');
      }
    });
  }

  createNewUser(): void {
    this.userService.register(this.user).subscribe({
      next: (response) => {
        alert('Inscription réussie !');
        this.finishAction();
      },
      error: (err) => {
        console.error(err);
        alert('Erreur lors de l\'inscription. Vérifiez le backend.'); // Message d'erreur visible à l'écran
      }
    });
  }

  // Nettoie le service et redirige vers la liste des utilisateurs
  private finishAction(): void {
    this.userService.clearUserToEdit();
    this.router.navigate(['/user-list']);
  }
}