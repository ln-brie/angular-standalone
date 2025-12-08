import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { User } from '../../models/user';
import { AuthentificationService } from '../../services/authentification';

@Component({
  selector: 'app-auth',
  imports: [FormsModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class AuthComponent {
  user: User = { username: '', password: '', grantType: "PASSWORD" }
  erreur = signal<string | null>(null)


  constructor(private router: Router, private authService: AuthentificationService) { }

  authenticate() {
    this.authService.findByUsernameAndPassword(this.user).subscribe({
      next: (res) => {
        localStorage.setItem('user', JSON.stringify(this.user))
        localStorage.setItem('tokens', JSON.stringify(res))
        this.router.navigateByUrl('/personnes')
      },
      error: (err) => {
        this.erreur.set("Utilisateur inconnu")
      }
    })
  }

}
