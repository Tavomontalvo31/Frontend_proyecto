import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';
import { LoginPageComponent } from '../../auth/login-page/login-page.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, LoginPageComponent, RouterModule],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css'
})
export class HomePageComponent {
  showLogin = false;

  closeLogin() {
    this.showLogin = false;
  }
}
