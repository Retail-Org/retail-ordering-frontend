import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  name = '';
  email = '';
  password = '';
  loading = false;
  message = '';

  constructor(private auth: AuthService, private router: Router){}

  register(){

    this.loading = true;
    this.message = '';

    const data = {
      name: this.name,
      email: this.email,
      password: this.password
    };

    this.auth.register(data).subscribe(res=>{

      this.router.navigate(['/login'], {
        queryParams: {
          registered: '1'
        }
      });

    },error=>{
      this.loading = false;
      this.message = 'Registration failed. Please try again.';
    });

  }

}