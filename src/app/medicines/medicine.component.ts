import { ChangeDetectorRef, Component, inject, OnInit } from "@angular/core";
import { Medicine } from "./medicine.model";
import { MedicineService } from "./medicine.service";
import { TableModule } from "primeng/table";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ButtonModule } from "primeng/button";
import Swal from "sweetalert2";
import { DialogModule } from "primeng/dialog";
import { InputTextModule } from "primeng/inputtext";

@Component({
    selector: 'app-medicine',
    templateUrl: './medicine.component.html',
    imports: [TableModule, ReactiveFormsModule, ButtonModule, DialogModule, InputTextModule, FormsModule]
})
export class MedicineComponent implements OnInit{
    constructor(private cdr: ChangeDetectorRef) { }

    private api = inject(MedicineService);
    displayModal: boolean = false;
    modalMode: 'create' | 'edit' | 'sell' = 'create';
    isEditMode: boolean = false;
    currentMedicineId: string | null = null;
    currentMedicineForSale: any = null;
    sellQuantity: number = 1;

    newMedicine = {
        name: '',
        laboratory: '',
        manufacturingDate: '',
        expirationDate: '',
        stock: 0,
        unitPrice: 0
    };


    saveMedicine() {
        // Validar campos básicos
        if (!this.newMedicine.name || !this.newMedicine.laboratory) {
            Swal.fire('Error', 'El nombre y laboratorio son obligatorios', 'warning');
            return;
        }

        if (this.isEditMode) {
            // **ACTUALIZAR** medicamento existente
            this.updateMedicine();
        } else {
            // **CREAR** nuevo medicamento
            this.createMedicine();
        }
    }

    // **NUEVO**: Método para actualizar
    updateMedicine() {
        this.api.updateMedicine(this.currentMedicineId!, this.newMedicine).subscribe({
            next: (updated) => {
                Swal.fire('Éxito', 'Medicamento actualizado correctamente', 'success');
                this.closeModal();
                this.fetchMedicines();
            },
            error: (err) => {
                console.error('Error al actualizar:', err);
                Swal.fire('Error', 'No se pudo actualizar el medicamento', 'error');
            }
        });
    }

    // **NUEVO**: Método para crear (extrae tu lógica actual)
    createMedicine() {
        this.api.createMedicine(this.newMedicine).subscribe({
            next: (created) => {
                Swal.fire('Éxito', 'Medicamento creado correctamente', 'success');
                this.closeModal();
                this.fetchMedicines();
            },
            error: (err) => {
                console.error(err);
                Swal.fire('Error', 'No se pudo crear el medicamento', 'error');
            }
        });
    }
delete(_t18: any) {
throw new Error('Method not implemented.');
}
    edit(medicine: any) {
        console.log('Editando medicamento:', medicine);

        // Activar modo edición
        this.isEditMode = true;
        this.currentMedicineId = medicine.id;

        // Llenar el formulario con los datos existentes
        this.newMedicine = {
            name: medicine.name,
            laboratory: medicine.laboratory,
            manufacturingDate: medicine.manufacturingDate,
            expirationDate: medicine.expirationDate,
            stock: medicine.stock,
            unitPrice: medicine.unitPrice
        };

        // Abrir el modal
        this.displayModal = true;
    }
    sell(medicine: any) {
        if (medicine.stock <= 0) {
            Swal.fire('Error', 'No hay stock disponible', 'warning');
            return;
        }
        this.modalMode = 'sell';
        this.currentMedicineForSale = medicine;
        this.sellQuantity = 1;
        this.displayModal = true;
    }


    loading = false;
    error: string | null = null;
    medicines: Medicine[] = [];

    ngOnInit(): void {
        this.fetchMedicines();
    }

    showModal() {
        this.modalMode = 'create';
        this.isEditMode = false;
        this.currentMedicineId = null;
        this.newMedicine = {
            name: '', laboratory: '', manufacturingDate: '',
            expirationDate: '', stock: 0, unitPrice: 0
        };
        this.displayModal = true;
    }

    hideModal() {
        this.displayModal = false;
        this.modalMode = 'create';
        this.currentMedicineForSale = null;
        this.sellQuantity = 1;
    }

    closeModal() {
        this.displayModal = false;
        this.isEditMode = false;
        this.currentMedicineId = null;
        this.newMedicine = {
            name: '',
            laboratory: '',
            manufacturingDate: '',
            expirationDate: '',
            stock: 0,
            unitPrice: 0
        };
    }

    //Traer todos los medicamentos
    fetchMedicines(){
        this.loading = true;
        this.error = null;

        this.api.getAll().subscribe({
            next: (data) => {
                this.medicines = data.content;
                console.log(this.medicines)
                this.loading = false;
                this.cdr.detectChanges();
            },
            error: (e)=>{
                this.error = e?.message ?? 'Error Desconocido';
                this.loading = false;
            },
        });
    }

    //Borrar medicamentos
    deleteMedicine(id: string) {
        Swal.fire({
            title: '¿Desea eliminar el medicamento?',
            text: "Esta acción no se puede revertir",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar'
        }).then((result) => {
            if (result.isConfirmed) {
                this.api.deleteMedicine(id).subscribe({
                    next: () => {
                        Swal.fire(
                            'Eliminado!',
                            'El medicamento ha sido eliminado.',
                            'success'
                        );
                        this.fetchMedicines(); 
                    },
                    error: () => {
                        Swal.fire(
                            'Error',
                            'No se pudo eliminar el medicamento',
                            'error'
                        );
                    }
                });
            }
        });
    }

    getModalTitle(): string {
        switch (this.modalMode) {
            case 'create': return 'Crear Medicamento';
            case 'edit': return 'Editar Medicamento';
            case 'sell': return 'Vender Medicamento';
            default: return 'Modal';
        }
    }

    confirmSale() {
        // Tu lógica de venta aquí
        this.api.sellMedicine(this.currentMedicineForSale.id, this.sellQuantity).subscribe({
            next: () => {
                Swal.fire('Éxito', 'Venta realizada correctamente', 'success');
                this.hideModal();
                this.fetchMedicines();
            },
            error: (err) => {
                Swal.fire('Error', 'No se pudo realizar la venta', 'error');
            }
        });
    }
    

}