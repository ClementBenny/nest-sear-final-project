import { Component } from '@angular/core';
import { ApiService } from '../api-service';
import { ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {
  productsdetails: any;
  id: number = 0;

  constructor(private apiService: ApiService,private cdr: ChangeDetectorRef,private route: ActivatedRoute) {}

  ngOnInit() {
    this.id = this.route.snapshot.params['id'];
    this.apiService.getProductsdetails(this.id).subscribe((data: any) => {
      this.productsdetails = data;
      this.cdr.markForCheck();
    });
  }
}