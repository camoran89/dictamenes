import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DictamenService } from '../../../../core/services';
import { IDictamen } from '../../../../core/models';

/**
 * Componente para listar dictámenes
 */
@Component({
  selector: 'app-dictamen-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dictamen-list.component.html',
  styleUrl: './dictamen-list.component.scss',
})
export class DictamenListComponent implements OnInit {
  private readonly dictamenService = inject(DictamenService);

  dictamenes = signal<IDictamen[]>([]);
  loading = signal(true);
  currentPage = signal(1);
  totalPages = signal(1);
  total = signal(0);

  ngOnInit(): void {
    this.loadDictamenes();
  }

  loadDictamenes(): void {
    this.loading.set(true);
    this.dictamenService.getAll(this.currentPage(), 10).subscribe({
      next: (response) => {
        this.dictamenes.set(response.data);
        this.totalPages.set(response.totalPages);
        this.total.set(response.total);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      },
    });
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage.set(page);
      this.loadDictamenes();
    }
  }

  deleteDictamen(id: string): void {
    if (confirm('¿Está seguro de eliminar este dictamen?')) {
      this.dictamenService.delete(id).subscribe({
        next: () => {
          this.loadDictamenes();
        },
      });
    }
  }
}
