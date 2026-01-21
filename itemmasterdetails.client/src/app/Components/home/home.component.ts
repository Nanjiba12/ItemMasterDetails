import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule], 
  template: `
        <div class="container text-center mt-5">
            <h1 class="display-4">Welcome to Item Master Details</h1>
            <p class="lead">Manage your items and categories efficiently</p>
            <div class="mt-4">
                <a routerLink="/items" class="btn btn-primary btn-lg me-2">
                    <i class="bi bi-eye"></i> View Items
                </a>
                <a routerLink="/addItem" class="btn btn-success btn-lg">
                    <i class="bi bi-plus-circle"></i> Add New Item
                </a>
            </div>
            
            <!-- Additional features -->
            <div class="row mt-5">
                <div class="col-md-4 mb-4">
                    <div class="card h-100 shadow-sm">
                        <div class="card-body text-center">
                            <i class="bi bi-box-seam display-4 text-primary mb-3"></i>
                            <h5 class="card-title">Manage Items</h5>
                            <p class="card-text">Add, edit, and delete items with detailed information.</p>
                            <a routerLink="/items" class="btn btn-outline-primary">Go to Items</a>
                        </div>
                    </div>
                </div>
                <div class="col-md-4 mb-4">
                    <div class="card h-100 shadow-sm">
                        <div class="card-body text-center">
                            <i class="bi bi-tags display-4 text-success mb-3"></i>
                            <h5 class="card-title">Categories</h5>
                            <p class="card-text">Organize items into categories for better management.</p>
                            <a routerLink="/items" class="btn btn-outline-success">Manage Categories</a>
                        </div>
                    </div>
                </div>
                <div class="col-md-4 mb-4">
                    <div class="card h-100 shadow-sm">
                       <div class="card-body text-center">
                         <i class="bi bi-bar-chart display-4 text-info mb-3"></i>
                           <h5 class="card-title">Reports</h5>
                           <p class="card-text">View reports and analytics for your inventory.</p>
                           <button class="btn btn-outline-info" disabled>Coming Soon</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `,
  styles: [`
        .card {
            transition: transform 0.3s;
        }
        .card:hover {
            transform: translateY(-5px);
        }
    `]
})
export class HomeComponent { }
