import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // 1. CDR add kiya
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-manage-bookings',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './admin-bookings.html',
  styleUrls: ['./admin-bookings.css']
})
export class AdminBookings implements OnInit {

  bookings: any[] = [];
  loading = true;

  // 2. Constructor mein CDR inject kiya
  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings(): void {
    this.loading = true; // Reloading start
    this.http.get<any[]>(
      'http://localhost:8080/bookings',
      { headers: { 'X-ROLE': 'ADMIN' } }
    ).subscribe({
      next: (data) => {
        // 3. Spread operator for new reference
        this.bookings = [...data];
        this.loading = false;
        console.log('Bookings loaded:', this.bookings);
        // 4. Force UI update
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Fetch error:', err);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  completeBooking(id: number): void {
    Swal.fire({
      title: 'Complete Booking?',
      text: 'Are you sure you want to mark this booking as completed?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, Complete'
    }).then((result) => {
      if (result.isConfirmed) {
        this.http.put(
          `http://localhost:8080/bookings/${id}/complete`,
          {},
          { headers: { 'X-ROLE': 'ADMIN' } }
        ).subscribe({
          next: () => {
            Swal.fire('Updated!', 'Booking marked as completed', 'success');
            this.loadBookings(); // List refresh karein
          },
          error: (err) => {
            console.error('Update error:', err);
            Swal.fire('Error', 'Could not update status', 'error');
          }
        });
      }
    });
  }
}