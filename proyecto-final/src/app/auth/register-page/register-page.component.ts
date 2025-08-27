import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { AuthRequest, AuthResponse } from '../../services/auth.types';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register-page.component.html',
  styleUrls: ['./register-page.component.css']
})

export class RegisterPageComponent {
  name = '';
  email = '';
  password = '';
  error = '';

  constructor(private apiService: ApiService, private router: Router) { }

  onRegister() {
    const user: AuthRequest = {
      name: this.name,
      email: this.email,
      password: this.password
    };

    this.apiService.register(user).then((response) => {
      localStorage.setItem('token', response.data.token);
      this.router.navigate(['/home']);
    }).catch((error) => {
      this.error = error.response?.data?.msg || 'Register failed';
    });
  }
}