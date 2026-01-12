import { Component } from "@angular/core";
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from "@angular/router";
import { Navbar } from '../navbar/navbar';
import { Footer } from '../footer/footer';

@Component({
  selector: "app-landing",
  standalone: true,
  imports: [CommonModule, RouterModule, Navbar, Footer],
  templateUrl: "./landing.html",
  styleUrls: ["./landing.css"],
})
export class Landing {

  constructor(private router: Router) {}
services = [
  {
    name: "Cleaning",
     price: 399,
    description: "Professional home and office cleaning services.",
    image: "https://images.pexels.com/photos/374016/pexels-photo-374016.jpeg"
  },
  {
    name: "Plumbing",
     price: 399,
    description: "Reliable solutions for all plumbing needs.",
    image: "https://images.pexels.com/photos/4792496/pexels-photo-4792496.jpeg"
  },
  {
    name: "Electrician",
     price: 399,
    description: "Certified electricians for safe installations.",
    image: "https://images.pexels.com/photos/8005397/pexels-photo-8005397.jpeg"
  },
  {
    name: "Carpentry",
     price: 399,
    description: "Expert carpenters for furniture and repairs.",
    image: "https://images.pexels.com/photos/209235/pexels-photo-209235.jpeg"
  },
  {
    name: "Painting",
     price: 399,
    description: "Professional painting for interiors and exteriors.",
    image: "https://images.pexels.com/photos/585419/pexels-photo-585419.jpeg"
  },
  {
    name: "Maintenance",
     price: 399,
    description: "All-round home maintenance services.",
    image: "https://images.pexels.com/photos/4792487/pexels-photo-4792487.jpeg"
  }
];


onServiceSelect(service: any) {
  const role = localStorage.getItem("role");

  if (!role) {
    this.router.navigate(["/login"]);
  } else if (role === "USER") {
    this.router.navigate(["/booking"], {
      queryParams: {
        name: service.name,
        image: service.image,
        price: service.price,
        description: service.description
      },
    });
  } else {
    alert("Only users can book services.");
  }
}

}
