import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-admin-provider',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './admin-provider.html',
  styleUrls: ['./admin-provider.css']
})
export class AdminProvider {

  providerForm = new FormGroup({
    name: new FormControl('', Validators.required),
    skill: new FormControl('', Validators.required)
  });

  constructor(private http: HttpClient) {}

  addProvider(): void {
    if (this.providerForm.invalid) return;

    this.http.post(
      'http://localhost:8080/providers',
      this.providerForm.value,
      { headers: { 'X-ROLE': 'ADMIN' } }
    ).subscribe({
      next: () => {
        Swal.fire('Success', 'Provider added successfully', 'success');
        this.providerForm.reset();
      },
      error: () => {
        Swal.fire('Error', 'Failed to add provider', 'error');
      }
    });
  }
}

