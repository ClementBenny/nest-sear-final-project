import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ApiService } from '../api-service';
import { Card } from "../card/card";

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [Card],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  products: any[] = [];
  
  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.apiService.getProducts().subscribe((data: any) => {
      this.products = data.recipes;
      this.cdr.markForCheck();
    });
  }
}