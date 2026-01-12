import { Injectable } from '@angular/core';
import {
  CanActivateFn,
  Router
} from '@angular/router';

export const UserGuard: CanActivateFn = (route, state) => {
  const role = localStorage.getItem('role');
  const router = new Router();

  if (role === 'USER') {
    return true;
  } else {
    router.navigate(['/']);
    return false;
  }
};
