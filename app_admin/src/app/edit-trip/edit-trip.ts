import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { TripData } from '../services/trip-data';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-edit-trip',
  imports: [CommonModule, ReactiveFormsModule],
  providers: [TripData],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTrip implements OnInit {

  public editForm!: FormGroup;
  private tripCode: string = '';

  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private tripDataService: TripData
  ) {}

  ngOnInit(): void {

    this.tripCode = this.route.snapshot.paramMap.get('tripCode') || '';

    this.editForm = this.formBuilder.group({
      code: ['', Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });

    this.tripDataService.getTrip(this.tripCode)
      .subscribe({
        next: (trip: Trip) => {
          this.editForm.patchValue(trip);
        },
        error: (error: any) => {
          console.log(error);
        }
      });
  }

  public onSubmit(): void {

    this.tripDataService.updateTrip(
      this.tripCode,
      this.editForm.value
    ).subscribe({
      next: () => {
        this.router.navigateByUrl('/');
      },
      error: (error: any) => {
        console.log(error);
      }
    });
  }
}