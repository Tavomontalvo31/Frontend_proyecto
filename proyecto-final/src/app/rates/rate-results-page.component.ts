import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-rate-results-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './rate-results-page.component.html',
  styleUrl: './rate-results-page.component.css'
})
export class RateResultsPageComponent implements OnInit {
  quoteResult: any[] = []
  fullRateQuote: any;

  bookCarrier(quote: any) {
    this.router.navigateByUrl('/rates/documents', { state: { selectedCarrier: quote, shipmentData: this.fullRateQuote } });
  }

  constructor(private router: Router) {
    const navigate = this.router.getCurrentNavigation();
    this.quoteResult = navigate?.extras.state?.['quote'] || [];
    console.log('Quotes:', this.quoteResult);
    console.log('Full Rate Quote:', this.fullRateQuote);
  }

  ngOnInit() {
    if (!this.quoteResult || this.quoteResult.length === 0) {
      this.router.navigate(['/rates']);
    }
  }
}
