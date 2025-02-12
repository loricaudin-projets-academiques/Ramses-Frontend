import {Component, inject} from '@angular/core';
import {MenuItem} from "../../../models/menu-item";
import {NoteService} from "../../../../features/notes/services/note.service";
import {OptionsService} from "../../../services/options.service";

@Component({
  selector: 'app-abstract-component',
  standalone: true,
  template: ``,
  imports: []
})
export class AbstractComponent {
  loading: boolean = false;
  softLoading: boolean = false;
  errorMessage: string | undefined;
  softErrorMessage: string | undefined;
  successMessage: string | undefined;
  titlePage: string | undefined;
  menuItems: MenuItem[] = [];
  protected optionsService = inject(OptionsService);

  constructor(
  ) {}
  onChangeLoading(loading: boolean) {
    this.loading = loading;
  }
  onChangeErrorMessage(message: string | undefined) {
    this.errorMessage = message;
  }
  onChangeSoftLoading(loading: boolean): void {
    this.softLoading = loading;
  }
  onChangeSoftErrorMessage(message: string | undefined): void {
    this.softErrorMessage = message;
  }
  onChangeSuccessMessage(message: string | undefined): void {
    this.successMessage = message;
  }
  setTitlePage(titlePage: string): void {
    this.titlePage = titlePage;
  }
  setMenuItems(menuItems: MenuItem[]): void {
    this.menuItems = menuItems;
  }
}
