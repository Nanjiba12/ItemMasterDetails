import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ItemCategory } from '../Models/item-category';

@Injectable({
  providedIn: 'root'
})
export class ItemsService {
  baseUrl: string = "https://localhost:7018/api/ItemCategories";

  constructor(private http: HttpClient) { }

  getAllItemWithCategory(): Observable<ItemCategory[]> {
    return this.http.get<ItemCategory[]>(this.baseUrl);
  }

  deleteItemWithCategory(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }

  getCategoryAndItemById(cateId: number): Observable<ItemCategory> {
    return this.http.get<ItemCategory>(`${this.baseUrl}/${cateId}`);
  }

  updateItemAndCategory(cateId: number, category: ItemCategory): Observable<ItemCategory> {
    return this.http.put<ItemCategory>(`${this.baseUrl}/${cateId}`, category);
  }

  addItemAndCategory(category: ItemCategory): Observable<ItemCategory> {
    return this.http.post<ItemCategory>(this.baseUrl, category);
  }
}
