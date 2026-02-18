import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { SeriesService } from '../../services/series'; 

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  // Inyectamos el servicio
  private seriesService = inject(SeriesService);
  
  // Variable para guardar los datos de la API
  series: any[] = [];

  ngOnInit() {
    
    this.seriesService.getAll().subscribe({
      next: (data: any) => {
        this.series = data;
        console.log(this.series); 
      },
      error: (err) => {
        console.error('Error al cargar series:', err);
      }
    });
  }
}