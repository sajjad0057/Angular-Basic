import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { NgStyle } from "@angular/common";

@Component({
  selector: 'app-button',
  imports: [NgStyle],
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class Button implements OnInit {
  @Input() text: string;
  @Input() color: string;
  @Output() btnClick = new EventEmitter<void>();

  constructor() {
    this.text = '';
    this.color = '';
  }

  ngOnInit(): void {
    // Initialization logic can be added here if needed
  }

  // onClick(): void {
  //   console.log(`Button clicked with text: "${this.text}" and color: "${this.color}"`);
  // }

  onClick(): void {
    this.btnClick.emit();
  }
}
