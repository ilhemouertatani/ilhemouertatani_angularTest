import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import{ ResidenceService} from '../Services/residences.service'
import { Residence } from '../models/residences';

@Component({
  selector: 'app-details-res',
  templateUrl: './detail-res.component.html',
  styleUrl: './detail-res.component.css'
})
export class DetailsResComponent implements OnInit {

  residence?: Residence;

  constructor(
    private route: ActivatedRoute,
    private resService: ResidenceService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.resService.getres(id).subscribe((data: any) => {
        this.residence = data;
      });
    }
  }
}