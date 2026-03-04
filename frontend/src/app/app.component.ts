import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; // Import indispensable

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet], // Ajoutez RouterOutlet ici
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent { }