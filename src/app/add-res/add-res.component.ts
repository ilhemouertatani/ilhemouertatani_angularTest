import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import{ ResidenceService} from '../Services/residences.service'
import { Router } from '@angular/router';

@Component({
  selector: 'app-addres',
  templateUrl: './add-res.component.html',
  styleUrl: './add-res.component.css'
})
export class AddresComponent implements OnInit {
  resForm!: FormGroup;

  constructor(private resservice: ResidenceService, private router: Router) {}

  ngOnInit(): void {
    this.resForm = new FormGroup({
      name: new FormControl('', [
        Validators.required,
        Validators.maxLength(50)
      ]),
      address: new FormControl('', [
        Validators.required,
        Validators.minLength(5)
      ]),
      image: new FormControl('', [
        Validators.required
      ]),
      status: new FormControl('', [
        Validators.required
      ])
    });
  }

  submitForm() {
    if (this.resForm.invalid) {
      this.resForm.markAllAsTouched();
      return;
    }

    this.resservice.Createres(this.resForm.value).subscribe(() => {
      this.router.navigate(['/listres']);
    });
  }
}