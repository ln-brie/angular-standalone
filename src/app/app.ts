import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MenuComponent } from "./components/shared-module/menu/menu";
import { HeaderComponent } from "./components/shared-module/header/header";

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, MenuComponent, HeaderComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
}
