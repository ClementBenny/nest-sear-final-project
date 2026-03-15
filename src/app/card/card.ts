import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Router } from 'express';      

@Component({
  selector: 'app-card',
  imports: [RouterLink],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  @Input() product: any;
}
