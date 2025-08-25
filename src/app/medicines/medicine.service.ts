import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Medicine } from "./medicine.model";
import { Page } from "./page.model";

@Injectable({providedIn: 'root'})
export class MedicineService{
    private inventaryUrl = 'http://localhost:8081/api/medicine';
    private saleUrl = 'http://localhost:8082/sales';

    constructor(private http: HttpClient){}

    getAll(): Observable<Page<Medicine>>{
        return this.http.get<Page<Medicine>>(this.inventaryUrl);
    }

    deleteMedicine(id: string): Observable<void>{
        return this.http.delete<void>(`${this.inventaryUrl}/${id}`);
    }

    createMedicine(medicine: any){
        return this.http.post<Medicine>(`${this.inventaryUrl}`, medicine);
    }

    updateMedicine(id: string, medicine: any): Observable<Medicine>{
        return this.http.patch<Medicine>(`${this.inventaryUrl}/${id}`, medicine)
    }

    sellMedicine(medicineId: string, quantity: number): Observable<any>{
        return this.http.post<any>(`${this.saleUrl}/${medicineId}`, {
            quantity: quantity
        })
    }

}