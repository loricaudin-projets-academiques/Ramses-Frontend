import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-research-bar',
  template: `
        <label for="default-search" class="mb-2 text-sm font-medium text-gray-900 sr-only">Search</label>
    <div class="relative">
        <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
            <svg class="w-4 h-4 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
            </svg>
        </div>
        <input 
          type="search" 
          id="default-search" 
          class="block py-2.5 px-4 w-full font-bold ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-yellow-50 focus:ring-yellow-500 focus:border-yellow-500" 
          [placeholder]="placeholder" 
          required 
          (input)="onSearch($event)" 
        />
    </div>
    `,
  standalone: true,
})
export class ResearchBarComponent {
  @Input() window = '';
  @Output() searchChange = new EventEmitter<string>();

  get placeholder(): string {
    if (this.window === 'group') {
      return 'Nom, semestre, code...';
    }
    return 'Nom, numéro étudiant...';
  }

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchChange.emit(input.value);
  }
}
