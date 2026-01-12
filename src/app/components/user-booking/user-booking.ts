// import { Component, OnInit } from "@angular/core";
// import {
//   FormGroup,
//   FormControl,
//   Validators,
//   ReactiveFormsModule,
// } from "@angular/forms";
// import { CommonModule } from '@angular/common';
// import { RouterModule } from '@angular/router';
// import { HttpClientModule, HttpClient } from "@angular/common/http";
// import Swal from "sweetalert2";
// import { ActivatedRoute } from "@angular/router";

// @Component({
//   selector: "app-user-booking",
//   standalone: true,
//   imports: [CommonModule, ReactiveFormsModule, HttpClientModule, RouterModule],
//   templateUrl: "./user-booking.html",
//   styleUrls: ["./user-booking.css"],
// })
// export class UserBooking implements OnInit {

//   bookingForm = new FormGroup({
//     serviceName: new FormControl("", Validators.required),
//     address: new FormControl("", [
//       Validators.required,
//       Validators.minLength(10),
//     ]),
//   });

//   constructor(
//     private http: HttpClient,
//     private route: ActivatedRoute
//   ) {}

//   get role(): string | null {
//     return localStorage.getItem('role');
//   }

//   ngOnInit() {
//     this.route.queryParams.subscribe((params) => {
//       if (params["service"]) {
//         this.bookingForm.patchValue({ serviceName: params["service"] });
//       }
//     });
//   }

//   get f() {
//     return this.bookingForm.controls;
//   }

//   bookService() {
//     if (this.bookingForm.invalid) return;

//     Swal.fire({
//       title: "Booking your service...",
//       didOpen: () => Swal.showLoading(),
//       allowOutsideClick: false,
//     });

//     const data = {
//       userName: localStorage.getItem("name"),
//       phone: localStorage.getItem("phone"),
//       serviceName: this.bookingForm.value.serviceName,
//       address: this.bookingForm.value.address,
//     };

//     this.http
//       .post("http://localhost:8080/bookings", data, {
//         headers: { "X-ROLE": "USER" },
//       })
//       .subscribe({
//         next: () => {
//           Swal.close();
//           Swal.fire(
//             "Success!",
//             "Your service has been booked successfully!",
//             "success"
//           );
//           this.bookingForm.reset();
//         },
//         error: () => {
//           Swal.close();
//           Swal.fire("Error", "Booking could not be completed", "error");
//         },
//       });
//   }
// }

import { Component, OnInit } from "@angular/core";
import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule,
} from "@angular/forms";
import { CommonModule } from "@angular/common";
import { RouterModule, ActivatedRoute, Router } from "@angular/router";
import { HttpClientModule, HttpClient } from "@angular/common/http";
import Swal from "sweetalert2";

@Component({
  selector: "app-user-booking",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule, RouterModule],
  templateUrl: "./user-booking.html",
  styleUrls: ["./user-booking.css"],
})
export class UserBooking implements OnInit {

  selectedService!: {
    name: string;
    image: string;
    description: string;
    price: number;
  };

  bookingForm = new FormGroup({
    address: new FormControl("", [
      Validators.required,
      Validators.minLength(10),
    ]),
  });

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  // ✅ expose role safely to template
  get role(): string | null {
    return localStorage.getItem("role");
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (!params["name"]) {
        this.router.navigate(["/services"]);
        return;
      }

      this.selectedService = {
        name: params["name"],
        image: params["image"],
        description: params["description"],
        price: +params["price"],
      };
    });
  }

  bookService(): void {
    if (this.bookingForm.invalid) return;

    if (this.role !== "USER") {
      Swal.fire("Access Denied", "Only users can book services", "error");
      return;
    }

    Swal.fire({
      title: "Booking your service...",
      didOpen: () => Swal.showLoading(),
      allowOutsideClick: false,
    });

    const data = {
      userName: localStorage.getItem("name"),
      phone: localStorage.getItem("phone"),
      serviceName: this.selectedService.name,
      address: this.bookingForm.value.address,
    };

    this.http.post("http://localhost:8080/bookings", data, {
      headers: { "X-ROLE": "USER" }, // TEMP
    }).subscribe({
      next: () => {
        Swal.fire("Booked!", "Your service is scheduled.", "success");
        this.bookingForm.reset();
        this.router.navigate(["/my-bookings"]);
      },
      error: () => {
        Swal.fire("Error", "Booking failed", "error");
      },
    });
  }
}
