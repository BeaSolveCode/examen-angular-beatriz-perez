import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { SeriesService } from '../../services/series';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new',
  standalone: true,
  imports: [ReactiveFormsModule], 
  templateUrl: './new.html',
  styleUrl: './new.css'
})
export class NewComponent {
  // Inyectamos lo necesario
  private seriesService = inject(SeriesService);
  private router = inject(Router);

  //  formulario con sus validaciones
  seriesForm = new FormGroup({
    title: new FormControl('', [
      Validators.required, 
      Validators.minLength(3) // Validación: mínimo 3 caracteres
    ]),
    channel: new FormControl('', [
      Validators.required
    ]),
    rating: new FormControl('', [
      Validators.required, 
      Validators.min(0), // nota mínima 0
      Validators.max(10) // nota máxima 10
    ])
  });

  // 2. Función que se ejecuta al pulsar el botón
  onSubmit() {
    if (this.seriesForm.valid) {
      // Enviamos el objeto a la API
      this.seriesService.create(this.seriesForm.value).subscribe({
        next: (response) => {
          
          alert('Serie creada correctamente. ID asignado: ' + response.id);
          
          // Redirigimos automáticamente a Home
          this.router.navigate(['/home']);
        },
        error: (error) => {
          console.error('Error al crear la serie', error);
        }
      });
    }
  }
}