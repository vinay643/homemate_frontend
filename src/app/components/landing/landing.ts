// import { Component } from "@angular/core";
// import { CommonModule } from '@angular/common';
// import { RouterModule, Router } from "@angular/router";
// import { Navbar } from '../navbar/navbar';
// import { Footer } from '../footer/footer';

// @Component({
//   selector: "app-landing",
//   standalone: true,
//   imports: [CommonModule, RouterModule, Navbar, Footer],
//   templateUrl: "./landing.html",
//   styleUrls: ["./landing.css"],
// })
// export class Landing {

//   constructor(private router: Router) {}
// services = [
//   {
//     name: "Cleaning",
//      price: 399,
//     description: "Professional home and office cleaning services.",
//     image: "https://images.pexels.com/photos/374016/pexels-photo-374016.jpeg"
//   },
//   {
//     name: "Plumbing",
//      price: 399,
//     description: "Reliable solutions for all plumbing needs.",
//     image: "https://images.pexels.com/photos/4792496/pexels-photo-4792496.jpeg"
//   },
//   {
//     name: "Electrician",
//      price: 399,
//     description: "Certified electricians for safe installations.",
//     image: "https://images.pexels.com/photos/8005397/pexels-photo-8005397.jpeg"
//   },
//   {
//     name: "Carpentry",
//      price: 399,
//     description: "Expert carpenters for furniture and repairs.",
//     image: "https://images.pexels.com/photos/209235/pexels-photo-209235.jpeg"
//   },
//   {
//     name: "Painting",
//      price: 399,
//     description: "Professional painting for interiors and exteriors.",
//     image: "https://images.pexels.com/photos/585419/pexels-photo-585419.jpeg"
//   },
//   {
//     name: "Maintenance",
//      price: 399,
//     description: "All-round home maintenance services.",
//     image: "https://images.pexels.com/photos/4792487/pexels-photo-4792487.jpeg"
//   }
// ];


// onServiceSelect(service: any) {
//   const role = localStorage.getItem("role");

//   if (!role) {
//     this.router.navigate(["/login"]);
//   } else if (role === "USER") {
//     this.router.navigate(["/booking"], {
//       queryParams: {
//         name: service.name,
//         image: service.image,
//         price: service.price,
//         description: service.description
//       },
//     });
//   } else {
//     alert("Only users can book services.");
//   }
// }

// }

import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // 1. CDR add kiya
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Navbar } from '../navbar/navbar';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterModule, HttpClientModule, Navbar, Footer],
  templateUrl: './landing.html',
  styleUrls: ['./landing.css'],
})
export class Landing implements OnInit {

  services: any[] = [];
  loading = true;

  // 2. Constructor mein CDR inject kiya
  constructor(
    private router: Router, 
    private http: HttpClient,
    private cdr: ChangeDetectorRef 
  ) {}

  ngOnInit(): void {
    this.loadServices();
  }

  loadServices(): void {
    this.loading = true; // Ensure loading starts
    this.http.get<any[]>('http://localhost:8080/services').subscribe({
      next: (data) => {
        // 3. New reference using spread operator
        this.services = [...data];
        this.loading = false;
        console.log('Services loaded on landing:', this.services);
        
        // 4. Force detection for standalone control flow (@if/@for)
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load services', err);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  getIcon(serviceName: string): string {
    if (!serviceName) return 'bi-gear';
    switch (serviceName.toLowerCase()) {
      case 'cleaning': return 'bi-bucket';
      case 'plumbing': return 'bi-droplet';
      case 'electrician': return 'bi-lightning-charge';
      case 'carpentry': return 'bi-hammer';
      case 'painting': return 'bi-brush';
      case 'maintenance': return 'bi-tools';
      default: return 'bi-gear';
    }
  }

  onServiceSelect(service: any): void {
    const role = localStorage.getItem('role');

    if (!role) {
      this.router.navigate(['/login']);
    } else if (role === 'USER') {
      this.router.navigate(['/booking'], {
        queryParams: {
          name: service.name,
          price: service.price
        }
      });
    } else {
      alert('Only users can book services.');
    }
  }
}