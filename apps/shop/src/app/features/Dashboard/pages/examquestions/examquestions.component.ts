import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DashboardService } from '../../services/dashboard.service';
import { PageheaderComponent } from '../../components/pageheader/pageheader.component';

@Component({
  selector: 'app-examquestions',
  imports: [PageheaderComponent],
  templateUrl: './examquestions.component.html',
  styleUrl: './examquestions.component.css',
})
export class ExamquestionsComponent {

  private _ActivatedRoute=inject(ActivatedRoute);
  private _DashboardService=inject(DashboardService);
ngOnInit(){
   const examId = this._ActivatedRoute.snapshot.paramMap.get('examId');

   this._DashboardService.getExamById(examId!).subscribe({
    next:(res)=>{
      console.log(res);
    },
    error:(err)=>{
      console.log(err)
    }
   })


   this._DashboardService.getQuestionsByExamId(examId!).subscribe({
    next:(res)=>{
      console.log('Alll Examsss')
      console.log(res);
    },
    error:(err)=>{
      console.log(err)
    }
   })

}
}
