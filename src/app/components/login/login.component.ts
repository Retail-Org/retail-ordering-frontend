import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email = '';
  password = '';
  loading = false;
  message = '';

  constructor(
    private auth: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    if (this.route.snapshot.queryParamMap.get('registered') === '1') {
      this.message = 'Account created successfully. Please log in.';
    }
  }

  login(){

    this.loading = true;
    this.message = '';

    const data = {
      email: this.email,
      password: this.password
    };

    this.auth.login(data).subscribe((res:any)=>{

      const token = res?.token || res?.accessToken || res?.jwt;

      if (!token) {
        this.loading = false;
        this.message = 'Login succeeded, but no token was returned by the API.';
        return;
      }

      localStorage.setItem('token', token);

      const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || '/';
      this.router.navigateByUrl(returnUrl);

    },error=>{
      this.loading = false;
      this.message = 'Invalid email or password.';
    });

  }

}