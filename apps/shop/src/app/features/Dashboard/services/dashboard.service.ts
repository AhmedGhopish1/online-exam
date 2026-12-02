import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { DiplomasResponse } from '../interfaces/diplomas';
import { url } from '../../../core/config/url';
import { dashBoardApi } from '../../../shared/dashboardApi';
import { DiplomaByIdResponse } from '../interfaces/exams';
import { ExamQuestionsResponse } from '../interfaces/questions';

export interface BreadcrumbItem {
  label: string;
  link?: string;
}

@Service()
export class DashboardService {
  readonly items = signal<BreadcrumbItem[]>([]);
    private readonly _HttpClient=inject(HttpClient);

    getAllDeplomas(page=1,limit=9):Observable<DiplomasResponse>{

        return this._HttpClient.get<DiplomasResponse>(`${url.baseUrl}${dashBoardApi.getAllDiplomas}?page=${page}&limit=${limit}`)

    }
    
    getDiplomaById(id:string):Observable<DiplomaByIdResponse>{
        return this._HttpClient.get<DiplomaByIdResponse>(`${url.baseUrl}${dashBoardApi.getDiplomaById}/${id}`)
    }

    // getAllExams():Observable<any>{
    //     return this._HttpClient.get(`${url.baseUrl}${dashBoardApi.getAllExams}?page=1&limit=20`)
    // }

    getExamById(examId:string):Observable<any>{
        return this._HttpClient.get(`${url.baseUrl}${dashBoardApi.getExamById}/${examId}`)
    }

    getQuestionsByExamId(examId:string):Observable<ExamQuestionsResponse>{
        return this._HttpClient.get<ExamQuestionsResponse>(`${url.baseUrl}${dashBoardApi.getQuestionsByExamId}${examId}`)
    }

}
