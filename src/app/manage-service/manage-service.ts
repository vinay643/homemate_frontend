import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-manage-services',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './manage-service.html'
})
export class ManageServicesComponent implements OnInit {

  services: any[] = [];

  // 1. ChangeDetectorRef ko inject kiya
  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadServices();
  }

  loadServices() {
    this.http.get<any[]>('http://localhost:8080/services').subscribe({
      next: (data) => {
        // 2. Spread operator se naya reference banaya
        this.services = [...data];
        console.log('Services loaded:', this.services);
        // 3. UI update force kiya
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching services:', err);
      }
    });
  }

  deleteService(id: number) {
    if (confirm('Are you sure you want to delete this service?')) {
      this.http.delete(
        `http://localhost:8080/services/${id}`,
        { headers: { 'X-ROLE': 'ADMIN' } }
      ).subscribe({
        next: () => {
          console.log('Deleted successfully');
          this.loadServices(); // List refresh karein
        },
        error: (err) => {
          console.error('Delete failed:', err);
          alert('Could not delete service. Check console for details.');
        }
      });
    }
  }
}