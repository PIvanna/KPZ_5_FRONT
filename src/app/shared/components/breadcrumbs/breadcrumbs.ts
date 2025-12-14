import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BreadcrumbItem } from '../../interfaces/breadcrumb.interface';

@Component({
  selector: 'app-breadcrumbs',
  imports: [CommonModule, RouterModule],
  templateUrl: './breadcrumbs.html',
  styleUrl: './breadcrumbs.scss',
})
export class Breadcrumbs {
  @Input() items: BreadcrumbItem[] = [];

  get breadcrumbs(): BreadcrumbItem[] {
    // Завжди додаємо Dashboard як перший елемент
    const dashboardItem: BreadcrumbItem = {
      label: 'Панель управління',
      route: '/dashboard'
    };
    
    return [dashboardItem, ...this.items];
  }
}
