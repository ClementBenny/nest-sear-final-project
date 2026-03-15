import { Component } from '@angular/core';
import { ApiService } from '../api-service';
import { ChangeDetectorRef } from '@angular/core';
import { Card } from "../card/card";

@Component({
  selector: 'app-products',
  imports: [Card],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  products: any[] = [];
  
  constructor(private apiService: ApiService,private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.apiService.getProducts().subscribe((data: any) => {
      this.products = data;
      this.cdr.markForCheck();
    });
  }
}
