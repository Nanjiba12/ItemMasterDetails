import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Item } from '../../Models/item';
import { ItemCategory } from '../../Models/item-category';
import { ItemsService } from '../../Services/items.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-items',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './add-items.component.html',
  styleUrls: ['./add-items.component.css']
})
export class AddItemsComponent {
  itemObj: Item = {
    itemID: 0,
    name: '',
    itemNumber: '',
    color: '',
    standardCost: 0,
    listPrice: 0,
    size: 0,
    weight: 0,
    itemCategoryID: 0
  };

  itemList: Item[] = [];

  itemCategory: ItemCategory = {
    name: '',
    itemCategoryID: 0,
    items: []
  };

  constructor(private service: ItemsService, private router: Router) { }

  addItem(): void {
    if (this.itemObj.name.trim() !== '' && this.itemObj.name !== null) {
      const newItem = {
        ...this.itemObj,
        itemID: 0, // Make sure new items have ID = 0
        itemCategoryID: 0 // This will be set when category is saved
      };
      this.itemList.unshift(newItem);

      this.itemObj = {
        itemID: 0,
        name: '',
        itemNumber: '',
        color: '',
        standardCost: 0,
        listPrice: 0,
        size: 0,
        weight: 0,
        itemCategoryID: 0
      };
    }
  }
  deleteItem(item: Item): void {
    const index = this.itemList.findIndex(i =>
      i.name === item.name &&
      i.color === item.color &&
      i.itemNumber === item.itemNumber
    );

    if(index > -1) {
    this.itemList.splice(index, 1);
  }
    }
  addItemCategory(): void {
    if (this.itemCategory.name.trim() === '') {
      alert('Please enter a category name');
      return;
    }

    // Set category ID for all items
    const itemsWithCategory = this.itemList.map(item => ({
      ...item,
      itemCategoryID: 0 // Will be set by backend
    }));

    const categoryToAdd: ItemCategory = {
      ...this.itemCategory,
      items: itemsWithCategory
    };

    this.service.addItemAndCategory(categoryToAdd).subscribe({
      next: () => {
        alert('Item Category added successfully');
        this.router.navigate(['/items']);
      },
      error: (err) => {
        console.error('Error adding item category:', err);
        alert('Error adding item category');
      }
    });
  }
}



