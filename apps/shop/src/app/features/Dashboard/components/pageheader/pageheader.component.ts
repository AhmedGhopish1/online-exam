import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideBookOpenCheck, LucideChevronLeft } from '@lucide/angular';

@Component({
  selector: 'app-pageheader',
  imports: [RouterLink,LucideChevronLeft,LucideBookOpenCheck],
  templateUrl: './pageheader.component.html',
  styleUrl: './pageheader.component.css',
})
export class PageheaderComponent {

  readonly heading = input.required<string>();

  // when set, the back arrow box is shown (leave it empty on the first page)
  readonly backLink = input<string | readonly unknown[] | null>(null);

}
