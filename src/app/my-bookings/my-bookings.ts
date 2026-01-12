import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // 1. CDR add kiya
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-my-bookings',
  standalone: true,
  imports: [CommonModule, HttpClientModule, RouterModule],
  templateUrl: './my-bookings.html',
  styleUrls: ['./my-bookings.css']
})
export class MyBookingsComponent implements OnInit {

  bookings: any[] = [];
  loading = true;

  // 2. Constructor mein CDR inject kiya
  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.fetchMyBookings();
  }

  fetchMyBookings(): void {
    const userName = localStorage.getItem('name') || '';
    this.loading = true; // Loading start

    this.http.get<any[]>(
      'http://localhost:8080/bookings/my',
      {
        headers: {
          'X-ROLE': 'USER',
          'X-USER': userName
        }
      }
    ).subscribe({
      next: (data) => {
        // 3. Spread operator se naya reference banaya
        this.bookings = [...data];
        this.loading = false;
        console.log('User bookings loaded:', this.bookings);
        
        // 4. Forcefully UI ko bataya ki data badal gaya hai
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load bookings', err);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  statusClass(status: string): string {
    if (!status) return 'default';
    switch (status.toUpperCase()) {
      case 'REQUESTED': return 'requested';
      case 'ASSIGNED': return 'assigned';
      case 'COMPLETED': return 'completed';
      case 'PAYMENT_FAILED': return 'failed';
      default: return 'default';
    }
  }
}