import { Component, OnInit } from '@angular/core';
import { CommonComponentComponent } from '../../../../shared/components/common-component/common-component.component';
import { Field } from '../../../../shared/components/common-form/models/field';
import { InputType } from '../../../../shared/components/common-form/models/TypeInput';
import { FormGroup } from '@angular/forms';
import { CommonFormComponent } from '../../../../shared/components/common-form/common-form.component';
import { NoteService } from '../../services/note.service';
import { Note } from '../../models/note';
import { UserService } from '../../../users/services/user.service';
import { filter } from 'rxjs';
import { CreateNote } from '../../models/createNote';


@Component({
  selector: 'app-create-note',
  standalone: true,
  imports: [CommonComponentComponent, CommonFormComponent],
  templateUrl: './create-note.component.html',
  styleUrl: './create-note.component.css'
})
export class CreateNoteComponent implements OnInit {

  constructor(private noteService: NoteService, private userService: UserService) {}

  loading: boolean = false;
    errorMessage: string | undefined;
    fields:Field[] = [
      {
        name: "note-sujet",
        type: InputType.Text,
        label: "Nom Sujet",
        required: false,
        default: ""
      },

      {
        name: "test-select",
        type: InputType.Select,
        label: "Sujet de la note",
        required: false,
        options: [{
          name: 'nameHere',
          id: "idHere"
        }],
        default: "",
      },

      {
        name: "note-description",
        type: InputType.Text,
        label: "Description",
        required: false,
        default: ""
      },

      {
        name: "note-date-debut",
        type: InputType.Date,
        label: "Date du DS",
        required: false,
        default: ""
      },

      {
        name: "note-date-fin",
        type: InputType.Date,
        label: "Date limite du dépot",
        required: false,
        default: ""
      },
    ]

    onSubmit(form: FormGroup) {
      if (form.valid) {

        const currentUser =  this.userService.currentUser$.pipe(
          filter(user => user !== null)
        ).subscribe(user => {
          // TODO Cleanup ce truc
          let groupId = 1;
          if (user.group?.id != undefined) {
            groupId = user.group?.id
          }

          const newForm: CreateNote = {
            subject: form.value["test-select"],
            description: form.value["note-description"],
            testDateTime: new Date(),
            depositDateTime: new Date(),
            assignedTeacherId: user.id,
            groupId: groupId
          }

          console.log(newForm);

          this.noteService.createNote(newForm, 'Automne').subscribe({
            next: (response) => {
              console.log('Note crée: ', response);
            },
            error: (err) => {
              console.error('Erreur en créant la note: ', err);
            },
          });
        })
        // this.loading = true;
        // this.groupService.createGroupe(form.value).subscribe(
        //   groupe => {
        //     this.loading = false;
        //     this.errorMessage = undefined;
        //     this.groups.push(groupe);
        //   },
        //   error => {
        //     this.authService.getNotConnectedUser(error);
        //     this.loading = false;
        //     this.errorMessage = error.error.message;
        //     console.error('Erreur lors de l\'édition d\'un groupe : ', error);
        //
        //   }
        // );
      } else {
        this.errorMessage = 'Formulaire invalide';
      }
    }

  ngOnInit() {
    this.loading = false;
  }
}
