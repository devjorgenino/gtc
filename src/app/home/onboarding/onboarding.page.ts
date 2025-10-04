import { Component } from '@angular/core';

@Component({
  selector: 'app-onboarding',
  templateUrl: './onboarding.page.html',
  styleUrls: ['./onboarding.page.scss'],
})
export class OnboardingPage {

  constructor(
  ) { }


  startLogin(){
    console.log('inicar session');
  }

  startSignUp(){
    console.log('registrase');
  }
}
