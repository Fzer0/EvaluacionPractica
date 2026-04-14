import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Order, CreateOrderRequest } from './models/order.model';
import { OrderService } from './services/order.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {
  orders: Order[] = [];
  product = '';
  quantity = 1;
  loading = false;

  constructor(private readonly orderService: OrderService) {}

  ngOnInit(): void {
    this.getOrders();
  }

  getOrders(): void {
    this.loading = true;

    this.orderService.getOrders().subscribe({
      next: (response: Order[]) => {
        this.orders = response;
        this.loading = false;
      },
      error: (error: unknown) => {
        console.log('Error al obtener pedidos', error);
        this.loading = false;
      }
    });
  }

  createOrder(): void {
    const payload: CreateOrderRequest = {
      product: this.product.trim(),
      quantity: Number(this.quantity),
      status: 'CREATED'
    };

    if (!payload.product || payload.quantity <= 0) {
      console.log('Formulario invalido');
      return;
    }

    this.orderService.createOrder(payload).subscribe({
      next: () => {
        this.product = '';
        this.quantity = 1;
        this.getOrders();
      },
      error: (error: unknown) => {
        console.log('Error al crear pedido', error);
      }
    });
  }
}
