import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ItemCategory } from '../../Models/item-category';
import { Item } from '../../Models/item';
import { ItemsService } from '../../Services/items.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-view-items',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './view-items.component.html',
  styleUrls: ['./view-items.component.css']
})
export class ViewItemsComponent implements OnInit {
  itemList: ItemCategory[] = [];

  constructor(private service: ItemsService, private router: Router) { }

  ngOnInit(): void {
    this.getList();
  }

  getList(): void {
    this.service.getAllItemWithCategory().subscribe({
      next: (res) => {
        this.itemList = res;
      },
      error: (err) => {
        console.error('Error fetching items:', err);
      }
    });
  }

  deleteItem(item: ItemCategory): void {
    const isConfirm = confirm(`Are you sure to delete ${item.name}?`);
    if (isConfirm) {
      this.service.deleteItemWithCategory(item.itemCategoryID).subscribe({
        next: () => {
          alert('Deleted Successfully');
          this.getList();
        },
        error: (err) => {
          console.error('Error deleting item:', err);
          alert('Error deleting item');
        }
      });
    }
  }

  trackByIndex(index: number, item: any): number {
    return index;
  }

  // Get CSS class for card header based on category ID
  getCardHeaderClass(categoryId: number): string {
    switch (categoryId) {
      case 1: return 'bg-primary text-white';
      case 2: return 'bg-success text-white';
      case 3: return 'bg-info text-white';
      case 4: return 'bg-warning text-white';
      default: return 'bg-secondary text-white';
    }
  }

  // Calculate total value of category
  calculateCategoryTotal(category: ItemCategory): number {
    if (!category.items || category.items.length === 0) {
      return 0;
    }
    return category.items.reduce((total, item) => total + item.listPrice, 0);
  }

  // Calculate profit for an item
  calculateProfit(item: Item): number {
    return item.listPrice - item.standardCost;
  }

  // Get CSS class for profit display
  getProfitClass(item: Item): string {
    const profit = this.calculateProfit(item);
    return profit > 0 ? 'text-success' : 'text-danger';
  }
}
