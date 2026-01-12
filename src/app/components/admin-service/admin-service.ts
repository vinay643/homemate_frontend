import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-service',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './admin-service.html',
  styleUrls: ['./admin-service.css']
})
export class AdminService {

  serviceForm = new FormGroup({
    name: new FormControl('', Validators.required),
    price: new FormControl('', [Validators.required, Validators.min(1)])
  });

  constructor(private http: HttpClient) {}

  addService(): void {
    if (this.serviceForm.invalid) return;

    this.http.post(
      'http://localhost:8080/services',
      this.serviceForm.value,
      { headers: { 'X-ROLE': 'ADMIN' } }
    ).subscribe({
      next: () => {
        Swal.fire('Success', 'Service added successfully', 'success');
        this.serviceForm.reset();
      },
      error: () => {
        Swal.fire('Error', 'Failed to add service', 'error');
      }
    });
  }
}
