import { Injectable } from '@angular/core';
import { BaseapiService } from '@shared/services/baseapi.service';
import { EMPTY, Observable } from 'rxjs';
import { Note } from '../models/note';
import { FormGroup } from '@angular/forms';
import { Field } from '@shared/components/common-form/models/field';
import { Option } from '@shared/components/common-form/models/option';
import { OptionsService } from '@shared/services/options.service';
import { GroupService } from '../../groups/services/group.service';
import { StudentData } from '../models/studentData';

@Injectable({
  providedIn: 'root',
})
export class NoteService extends BaseapiService {

  constructor(
    private optionsService: OptionsService,
    public groupService: GroupService,
  ) {
    super();
  }

  private noteUrl = this.baseUrl + '/notes';

  editNoteDetails(id: number, updatedNote: Partial<Note>): Observable<Note> {
    if (!id) {
      throw new Error('Invalid Note ID');
    }

    const url = `${this.noteUrl}/${id}`;
    return this.http.put<Note>(url, updatedNote, {
      headers: this.headers,
    });
  }


  getNotesOfTeacher(id: string | null, count = false): Observable<any> {
    if (id) {
      return this.http.get<Note[]>(`${this.noteUrl}/teacher/${id}`, {
        headers: this.headers,
        params: { count },
      });
    } else {
      return this.http.get<Note[]>(`${this.noteUrl}/teacher`, {
        headers: this.headers,
        params: { count },
      });
    }
  }

  getNoteDetails(id: number | null): Observable<Note> {
    if (id) {
      return this.http.get<Note>(`${this.noteUrl}/${id}/details`, {
        headers: this.headers,
      });
    } else {
      return EMPTY;
    }
  }

  createNote(note: any): Observable<Note>  {
    return this.http.post<Note>(this.noteUrl, note, {
      headers: this.headers,
    });

  }

  async resetInputs(form: FormGroup, fields: Field[]): Promise<{
    groupOptions: Option[],
  }> {
    const optionsGroup = await this.optionsService.getGroupOptions();

    fields[5].options = optionsGroup;

    for (const field of fields) {
      const input = document.getElementById(field.name) as HTMLInputElement;
      if (input) {
        input.value = field.default;
        input.defaultValue = field.default;
        form.value[field.name] = field.default;
      }
    }

    return {
      groupOptions: optionsGroup,
    };
  }

  getStudentNotes (count = false): Observable<Note[]> {
    return this.http.get<Note[]>(`${this.noteUrl}/student`, {
      headers: this.headers,
      params: { count: count.toString() },
    });
  }

  getNotesOfGroup(groupId: number, count = false): Observable<Note[]> {
    return this.http.get<Note[]>(`${this.noteUrl}/group/${groupId}`, {
      headers: this.headers,
      params: { count: count.toString() },
    });
  }

  onInputChange(form: FormGroup, input: HTMLInputElement, fields: Field[], optionsSubject: Option[]) {
    switch (input.id) {
      case 'note-groupId':
        this.groupService.getGroupById(parseInt(input.value)).subscribe({
          next: group => {
            const resourceIds = group.resourceModules?.map((resource) => resource.id);
            const filteredOptions = optionsSubject.filter(value => resourceIds && resourceIds.includes(value.id));
            fields[1].options = filteredOptions;

            // Force Angular change detection by creating a new array reference
            if (fields[1].options) {
              fields[1].options = [...fields[1].options];
            }
            },
        });

        break;
      default:
        break;
    }
  }

    generateStudyReportByEmail(formData: StudentData[]) {
      return this.http.post(`${this.noteUrl}/studyReport/generate/mail`, formData);
    }

    generateStudyReportForDownload(formData: StudentData[]) {
      return this.http.post(`${this.noteUrl}/studyReport/generate/download`, formData, {
        responseType: 'blob',
        observe: 'response'
      });
    }

    updateNote(note: Note): Observable<Note> {
      if (!note.id) {
        throw new Error('Invalid Note ID');
      }

      const { id, ...noteWithoutId } = note;

      const url = `${this.noteUrl}/${note.id}`;
      return this.http.put<Note>(url, noteWithoutId, {
        headers: this.headers,
      });
    }

    getExtensionRequests(): Observable<any[]> {
      return this.http.get<any[]>(`${this.noteUrl}/extension-requests`, {
        headers: this.headers,
      });
    }

    approveExtensionRequest(requestId: number): Observable<any> {
      return this.http.put<any>(`${this.noteUrl}/extension-requests/${requestId}`, {
        status: 'APPROVED'
      }, {
        headers: this.headers,
      });
    }

    rejectExtensionRequest(requestId: number): Observable<any> {
      return this.http.put<any>(`${this.noteUrl}/extension-requests/${requestId}`, {
        status: 'REJECTED'
      }, {
        headers: this.headers,
      });
    }

    requestExtension(extensionData: any): Observable<any> {
      console.log(extensionData);
      return this.http.post<any>(`${this.noteUrl}/extension-requests`, extensionData, {
        headers: this.headers,
      });
    }

    getExtensionRequestsByTeacher(teacherId: string): Observable<any[]> {
      return this.http.get<any[]>(`${this.noteUrl}/extension-requests/teacher/${teacherId}`, {
        headers: this.headers,
      });
    }

  }
