import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { tap } from 'rxjs';

export const authInterceptorInterceptor: HttpInterceptorFn = (req, next) => {

  const router = inject(Router);

  const token = localStorage.getItem("token")

  const peticion = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });
  return next(peticion).pipe(
    tap(
      () => {},
      (error: any) => {
        if (error instanceof HttpErrorResponse) {
          if (error.status !== 401) {
            return;
          }

          localStorage.removeItem("token");
          router.navigate(['/auth/login']);
        }
      }
    )
  );
};
