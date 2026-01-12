import { Injectable } from '@angular/core';
import {
  CanActivateFn,
  Router
} from '@angular/router';

export const AdminGuard: CanActivateFn = (route, state) => {
  const role = localStorage.getItem('role');
  const router = new Router();

  if (role === 'ADMIN') {
    return true;
  } else {
    router.navigate(['/']);
    return false;
  }
};
