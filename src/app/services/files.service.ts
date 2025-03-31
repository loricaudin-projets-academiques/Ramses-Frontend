import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FilesService {

  constructor() { }

  sendFiles(listFiles: FileList) {
    console.log("Liste des fichiers à envoyer : " + listFiles);
  }
}
