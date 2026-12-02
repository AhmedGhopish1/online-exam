import { Component, inject, OnInit, signal } from '@angular/core';
import { LucideArrowRight, LucideBookOpenCheck, LucideCircleHelp, LucideClock } from '@lucide/angular';
import { DashboardService } from '../../services/dashboard.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PageheaderComponent } from '../../components/pageheader/pageheader.component';
import { Exam } from '../../interfaces/exams';

@Component({
  selector: 'app-exams',
  imports: [RouterLink,PageheaderComponent,LucideArrowRight,LucideClock,LucideCircleHelp,LucideBookOpenCheck],
  templateUrl: './exams.component.html',
  styleUrl: './exams.component.css',
})
export class ExamsComponent implements OnInit {
  private readonly _DashboardService= inject(DashboardService)
  readonly _ActivatedRoute = inject(ActivatedRoute)
  readonly exams = signal<Exam[]>([])
  readonly title = signal('');
  readonly expanded = signal<Set<string>>(new Set());

   ngOnInit() {
          const id = this._ActivatedRoute.snapshot.paramMap.get('diplomaId');
             this._DashboardService.items.set([
        { label: 'Diplomas', link: '/dashboard/diplomas' },
        { label: '...' },
      ]);
      if (id){

      this._DashboardService.getDiplomaById(id).subscribe({
        next: (res) => {
          this.title.set(res.payload.diploma.title);
          this.exams.set(res.payload.diploma.exams);
          
          this._DashboardService.items.set([
        { label: 'Diplomas', link: '/dashboard/diplomas' },
        { label: res.payload.diploma.title, link: '/dashboard/exams' },
        { label: 'Exams' },
      ]);
        },
      });
    }
  }

  toggle(id: string) {
    this.expanded.update((set) => {
      const next = new Set(set);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

}



