import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);
  private url = "https://dummyjson.com/recipes";

  getProducts() {
    return this.http.get<any>(this.url);
  }

  getRecipeById(id: number) {
    return this.http.get<any>(`${this.url}/${id}`);
  }
}