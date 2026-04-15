import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  loginForm = new FormGroup({
    // email: new FormControl('', [Validators.email, Validators.required]),
    username: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required, Validators.minLength(6), Validators.maxLength(20)])
  });

  router = inject(Router)
  authService = inject(AuthService);

  funIngresar() {
    // admin@mail.com - admin54321
    this.authService.funConectarBackendExterno(this.loginForm.value).subscribe(
      (res: any) => {
        console.log(res);

        localStorage.setItem("token", res.token);
        
        this.router.navigate(["/admin/usuario"])
      },
      (error) => {
        console.log(error);
        alert('Credenciales incorrectas')
      }

    );

    // if(this.loginForm.value.email == "admin@gmail.com" && this.loginForm.value.password == 'admin54321') {
    //   this.router.navigate(["/admin/perfil"])
    // } else {
    //   alert('Credenciales incorrectas')
    // }
  }

  funPersonalizado(){
    alert("Personalizado")
  }

}
