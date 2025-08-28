import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ThemeService } from './theme.service';
import { ButtonComponent } from '../stories/button.component';
// import { ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,ButtonComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  // encapsulation: ViewEncapsulation.None
})
export class AppComponent implements OnInit {
title = 'testdesigntokensbook';

  constructor(private themeService: ThemeService) {}

  ngOnInit() {
    if (!document.documentElement.getAttribute('data-theme')) {
      this.themeService.setTheme('light');
    }
  }

  toggleTheme() {debugger
    const current = document.documentElement.getAttribute('data-theme');
    this.themeService.setTheme(current === 'dark' ? 'light' : 'dark');
  }
}
