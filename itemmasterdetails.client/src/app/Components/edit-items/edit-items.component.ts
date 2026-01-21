import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Item } from '../../Models/item';
import { ItemCategory } from '../../Models/item-category';
import { ItemsService } from '../../Services/items.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-items',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './edit-items.component.html',
  styleUrls: ['./edit-items.component.css']
})
export class EditItemsComponent implements OnInit {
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

  // Temporary ID counter for new items
  private tempIdCounter = -1;

  constructor(
    private service: ItemsService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe({
      next: (params) => {
        const id = params.get('id');
        if (id) {
          this.service.getCategoryAndItemById(Number(id)).subscribe({
            next: (res) => {
              this.itemList = res.items || [];
              this.itemCategory = {
                itemCategoryID: res.itemCategoryID,
                name: res.name,
                items: this.itemList
              };

              // Set the category ID for new items
              this.itemObj.itemCategoryID = res.itemCategoryID;
            },
            error: (err) => {
              console.error('Error fetching item category:', err);
            }
          });
        }
      }
    });
  }

  addItem(): void {
    if (this.itemObj.name.trim() !== '' && this.itemObj.name !== null) {
      // Create a deep copy of the item object
      const newItem: Item = {
        ...this.itemObj,
        itemID: this.tempIdCounter--, // Use negative IDs for new items
        itemCategoryID: this.itemCategory.itemCategoryID // Set correct category ID
      };

      this.itemList.unshift(newItem);

      // Reset form
      this.itemObj = {
        itemID: 0,
        name: '',
        itemNumber: '',
        color: '',
        standardCost: 0,
        listPrice: 0,
        size: 0,
        weight: 0,
        itemCategoryID: this.itemCategory.itemCategoryID
      };
    }
  }

  deleteItem(item: Item): void {
    const index = this.itemList.findIndex(i =>
      i.name === item.name &&
      i.color === item.color &&
      i.itemNumber === item.itemNumber
    );

    if (index > -1) {
      this.itemList.splice(index, 1);
    }
  }

  updateItemCategory(): void {
    // Prepare items for update
    const itemsToUpdate = this.itemList.map(item => {
      // If item has negative ID, it's new - set ID to 0 for backend
      if (item.itemID < 0) {
        return {
          ...item,
          itemID: 0,
          itemCategoryID: this.itemCategory.itemCategoryID
        };
      }
      return item;
    });

    const categoryToUpdate: ItemCategory = {
      ...this.itemCategory,
      items: itemsToUpdate
    };

    console.log('Updating with:', categoryToUpdate); // Debug log

    this.service.updateItemAndCategory(this.itemCategory.itemCategoryID, categoryToUpdate)
      .subscribe({
        next: () => {
          alert('Updated Successfully');
          this.router.navigate(['/items']);
        },
        error: (err) => {
          console.error('Error updating item category:', err);
          alert('Error updating item category: ' + err.message);
        }
      });
  }
}
