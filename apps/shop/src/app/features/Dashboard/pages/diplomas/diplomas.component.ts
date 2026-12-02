import { Component, signal, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashboardService } from '../../services/dashboard.service';
import { Diploma } from '../../interfaces/diplomas';
import { LucideChevronDown, LucideDownload, LucideGraduationCap } from '@lucide/angular';
import { PageheaderComponent } from '../../components/pageheader/pageheader.component';

@Component({
  selector: 'app-diplomas',
  imports: [RouterLink,LucideDownload,LucideChevronDown,PageheaderComponent,LucideGraduationCap],
  templateUrl: './diplomas.component.html',
  styleUrl: './diplomas.component.css',
})
export class DiplomasComponent {

  private readonly _DashboardService= inject(DashboardService)
  diplomas = signal<Diploma[]>([]);
page = signal(1);
totalPages = signal(1);
total = signal(0);
loading = signal(true);

loadingMore = signal(false);

hasMore = computed(() => this.page() < this.totalPages());
ngOnInit() {
  this.loadPage(1);
    this._DashboardService.items.set([{ label: 'Diplomas' }]);

}

loadPage(p: number) {
  this.loading.set(true);
  this._DashboardService.getAllDeplomas(p).subscribe({
    next: (res) => {
      this.diplomas.set(res.payload.data);
      this.page.set(res.payload.metadata.page);
      this.totalPages.set(res.payload.metadata.totalPages);
      this.total.set(res.payload.metadata.total);
      this.loading.set(false);
    },
  });
}

loadMore() {
  if (!this.hasMore() || this.loadingMore()) return;

  const next = this.page() + 1;
  this.loadingMore.set(true);

  this._DashboardService.getAllDeplomas(next).subscribe({
    next: (res) => {
      this.diplomas.update((old) => [...old, ...res.payload.data]);
      this.page.set(res.payload.metadata.page);
      this.totalPages.set(res.payload.metadata.totalPages);
      this.loadingMore.set(false);
    },
  });
}


}
