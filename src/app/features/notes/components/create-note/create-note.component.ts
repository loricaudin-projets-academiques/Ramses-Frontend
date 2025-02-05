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
import { DataloaderService } from '../../services/dataloader.service';


@Component({
  selector: 'app-create-note',
  standalone: true,
  imports: [CommonComponentComponent, CommonFormComponent],
  templateUrl: './create-note.component.html',
  styleUrl: './create-note.component.css'
})
export class CreateNoteComponent implements OnInit {

  loading: boolean = false;
    errorMessage: string | undefined;
    fields:Field[] = [
      {
        name: "note-sujet",
        type: InputType.Select,
        label: "Sujet de la note",
        required: false,
        options: [],
        default: "",
      },

      {
        name: "note-groupe",
        type: InputType.Select,
        label: "Groupe associé",
        required: false,
        options: [],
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

    constructor(private noteService: NoteService, private userService: UserService, private dataLoaderService: DataloaderService) {
      this.initModuleList();
      this.initGroupList();
    }

    initModuleList() {
      this.dataLoaderService.loadTsv('assets\\modules.tsv').subscribe(data => {
        //console.log('Modules chargés:', data);
        const modules = data.map(row => ({
          id: row[0],
          label: row[3],
          cursus: row[2],
          unit: row[1]
        }));
        // TODO acceder a fields[1] autrement car là c'est hard coded c'est moche
        modules.forEach((element) => {
          this.fields[0].options?.push({id: element.id, name: element.label})
        });
      });

    }

    initGroupList() {
      this.dataLoaderService.loadTsv('assets\\groupes.tsv').subscribe(data => {
        //console.log('Groupes chargés:', data);
        const groups = data.map(row => ({
          id: row[0],
          cursus: row[0].startsWith('S') ? row[0].substr(0, 2) : row[0],
          semester: row[1]
        }));

        groups.forEach((element) => {
          this.fields[1].options?.push({id: element.id, name: element.cursus})
        });
      });
    }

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
            subject: form.value["note-sujet"],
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
