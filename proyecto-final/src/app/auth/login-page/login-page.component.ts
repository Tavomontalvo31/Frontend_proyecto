import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';
import { AuthRequest, AuthResponse, LoginRequest } from '../../services/auth.types';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css'
})
export class LoginPageComponent {
  email = '';
  password = '';
  error = '';

  constructor(private apiService: ApiService, private router: Router) { }

  onLogin() {
    const credentials: LoginRequest = {
      email: this.email,
      password: this.password
    };

    this.apiService.login(credentials).then((response) => {
      localStorage.setItem('token', response.data.token);
      this.router.navigate(['/rates']);
    }).catch((error) => {
      this.error = error.response?.data?.msg || 'Login failed';
    });
  }
  @Output() close = new EventEmitter<void>();
  closeModal() {
    this.close.emit();
  }
}
