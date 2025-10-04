import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';

@Component( {
  selector: 'app-truck-form',
  templateUrl: './truck-form.component.html',
  styleUrls: [ './truck-form.component.scss' ],
} )
export class TruckFormComponent implements OnInit {

  truckForm: FormGroup;
  submitted: boolean;

  constructor(
    private fb: FormBuilder
  ) {
    this.createForm();
  }

  get f() { return this.truckForm.controls; }

  ngOnInit() { }

  onSubmit(): void {
    this.submitted = true;
    if ( this.truckForm.valid ) {

    }
  }

  createForm(): void {
    this.truckForm = this.fb.group(
      {

      }
    );
  }
}
