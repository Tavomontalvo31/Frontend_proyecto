import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-rate-form-page',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './rate-form-page.component.html',
  styleUrl: './rate-form-page.component.css'
})
export class RateFormPageComponent {
  rateQuote = {
    Origin: {
      city: '',
      stateOrProvince: '',
      Zipcode: null
    },
    Destination: {
      city: '',
      stateOrProvince: '',
      Zipcode: null
    },
    Items: {
      Handling_unit: '',
      Quantity: null,
      Dimensions: {
        Width: null,
        Height: null,
        Length: null,
        Class: null,
        Weight: null
      }
    },
  };

  constructor(private apiService: ApiService, private router: Router) { }

  onSubmit() {
    console.log('sending data:', this.rateQuote)

    this.apiService
      .calculateRateQuote(this.rateQuote)
      .then((Response) => {
        this.router.navigate(['/rates/results'], { state: { quote: Response.data.quote, rateQuote: this.rateQuote } });
      })
      .catch((error) => {
        console.error('Sending data error:', error)
      })
  }
}

