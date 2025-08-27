import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import jsPDF from 'jspdf';

interface CarrierQuote {
  carrier: string;
  service: string;
  price: number;
  weight: number;
  dimensions: string;
  handlingUnit: string;
  quantity: number;
  freightClass: string;
  commodity: string;
  labelBaseURL: string;
}

@Component({
  selector: 'app-rate-results-documents-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './rate-results-documents-page.component.html',
  styleUrl: './rate-results-documents-page.component.css'
})
export class RateResultsDocumentsPageComponent {
  selectedCarrier: any;
  bol = {
    pickup: {
      warehouse: '',
      address: '',
      shipperName: '',
      shipperContact: ''
    },
    destination: {
      warehouse: '',
      address: '',
      consigneeName: '',
      consigneeContact: ''
    },
    items: {
      handlingUnit: 'Pallet',
      quantity: 1,
      weight: '',
      length: '',
      width: '',
      height: '',
      commodity: '',
      freightClass: ''
    }
  };

  constructor(private router: Router) {
    const navigation = this.router.getCurrentNavigation();
    this.selectedCarrier = navigation?.extras.state?.['selectedCarrier'];
    const shipmentData = navigation?.extras.state?.['shipmentData'];

    if (shipmentData) {
      const dims = shipmentData.Items.Dimensions;
      this.bol.items.weight = dims.Weight;
      this.bol.items.length = dims.Length;
      this.bol.items.width = dims.Width;
      this.bol.items.height = dims.Height;
      this.bol.items.freightClass = dims.Class;
      this.bol.items.quantity = shipmentData.Items.Quantity;
      this.bol.items.handlingUnit = shipmentData.Items.Handling_unit;
    }
    console.log('selected carrier:', this.selectedCarrier);
  }

  onBol() {
    if (!this.selectedCarrier) {
      alert('No carrier selected.');
      return;
    }
    const bolData = {
      carrier: this.selectedCarrier,
      pickup: this.bol.pickup,
      destination: this.bol.destination,
      items: this.bol.items
    };

    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text('BILL OF LADING', 10, 10);

    doc.setFontSize(12);
    doc.text(`Carrier: ${bolData.carrier?.carrier || ''}`, 10, 20);
    doc.text(`Service: ${bolData.carrier?.service || ''}`, 10, 27);
    doc.text(`Price: $${bolData.carrier?.price || ''}`, 10, 34);

    doc.text('Pickup Information:', 10, 45);
    doc.text(`Warehouse: ${bolData.pickup.warehouse}`, 10, 52);
    doc.text(`Address: ${bolData.pickup.address}`, 10, 59);
    doc.text(`Shipper: ${bolData.pickup.shipperName}`, 10, 66);
    doc.text(`Contact: ${bolData.pickup.shipperContact}`, 10, 73);

    doc.text('Destination Information:', 10, 85);
    doc.text(`Warehouse: ${bolData.destination.warehouse}`, 10, 92);
    doc.text(`Address: ${bolData.destination.address}`, 10, 99);
    doc.text(`Consignee: ${bolData.destination.consigneeName}`, 10, 106);
    doc.text(`Contact: ${bolData.destination.consigneeContact}`, 10, 113);

    doc.text('Items:', 10, 125);
    doc.text(`Handling Unit: ${bolData.items.handlingUnit}`, 10, 132);
    doc.text(`Quantity: ${bolData.items.quantity}`, 10, 139);
    doc.text(`Weight: ${bolData.items.weight}`, 10, 146);
    doc.text(`Dimensions: ${bolData.items.length} x ${bolData.items.width} x ${bolData.items.height}`, 10, 153);
    doc.text(`Freight Class: ${bolData.items.freightClass}`, 10, 160);
    doc.text(`Commodity: ${bolData.items.commodity}`, 10, 167);

    doc.save('bill_of_lading.pdf');

    console.log('BOL PDF Generated:', bolData);
  }

  ngOnInit() {
    if (!this.selectedCarrier) {
      this.router.navigate(['/rates/results']);
    }
  }
}