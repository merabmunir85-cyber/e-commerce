import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { ApiUrlService } from "./api-url.service";
import { ProductsFilter } from "../models/product-filter.model";
import { Observable } from "rxjs";
import { Product } from "../models/product.model";
import { User } from "../models/user.model";

@Injectable({
    providedIn: 'root',
})
export class ApiHttpService {
    baseUrl: any;
    constructor(private http: HttpClient) {
    }
getProductsByFilter(): Observable<Product[]> {
    return this.http.get<Product[]>(ApiUrlService.getProductsByFilterUrl());
  }
getUsersByFilter(): Observable<User[]> {
    return this.http.get<User[]>(ApiUrlService.getUsersByFilterUrl());
  }
}

