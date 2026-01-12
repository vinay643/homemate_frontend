import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // 1. Add ChangeDetectorRef
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-manage-providers',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './manage-provider.html'
})
export class ManageProvidersComponent implements OnInit {

  providers: any[] = [];

  // 2. Inject it in the constructor
  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadProviders();
  }

  loadProviders() {
    this.http.get<any[]>('http://localhost:8080/providers', {
      headers: { 'X-ROLE': 'ADMIN' }
    }).subscribe({
      next: (data) => {
        this.providers = data;
        console.log('Data assigned to variable:', this.providers);
        
        // 3. Manually trigger UI update
        this.cdr.detectChanges(); 
      },
      error: (err) => console.error('API Error:', err)
    });
  }

  toggleAvailability(p: any) {
    this.http.put(
      `http://localhost:8080/providers/${p.id}/availability?available=${!p.available}`,
      {},
      { headers: { 'X-ROLE': 'ADMIN' } }
    ).subscribe({
      next: () => this.loadProviders(),
      error: (err) => console.error('Update Error:', err)
    });
  }
}