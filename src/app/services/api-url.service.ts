import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ApiUrlService {
  static getProductsByFilterUrl(): string {
    return 'https://api.escuelajs.co/api/v1/products';
  }
  static getUsersByFilterUrl(): string {
    return 'https://api.escuelajs.co/api/v1/users';
  }
}