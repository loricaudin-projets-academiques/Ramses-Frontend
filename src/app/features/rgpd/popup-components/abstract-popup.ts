import { Directive, Inject } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { ElementRef, HostListener } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ConsentService } from '../services/consent/consent.service';
import { UserIdRgpdService } from '../services/user-id-rgpd/user-id-rgpd.service';
import { Subscription } from 'rxjs';

@Directive({})
export class AbstractPopup {

    protected numPagination: number = 1;
    protected nbPagination: number = 0;
    protected tabPagination: number[] = [];
    protected isDisplayed: boolean = false
    protected message !: string;
    protected userId !: string;
    protected subscription !: Subscription;

    constructor(protected dialogRef: MatDialogRef<AbstractPopup>,
        protected consentService: ConsentService,
        @Inject(MAT_DIALOG_DATA) public data: any,
        protected elementRef: ElementRef,
        protected userIdRgpdService: UserIdRgpdService) {
        this.message = data.message;
    }

    setTypeConsent(): void {

    }

    ngOnInit(): void {
        this.userIdRgpdService.setUserId();
        this.subscription = this.userIdRgpdService.getUserId().subscribe((data) => {
            if (data !== "0") {
                this.userId = data;
                this.setTypeConsent();
            }
        })
        for (let i = 0; i < this.nbPagination; i++) {
            this.tabPagination.push(i + 1);
        }
    }

    onClickBack(): void {
        this.dialogRef.close();
    }

    onClickNext(): void {
        if (this.numPagination < this.nbPagination) {
            this.numPagination++;
        }
    }

    onClickBefore(): void {
        if (this.numPagination > 1) {
            this.numPagination--;
        }
    }

    ngAfterViewInit(): void {
        this.isDisplayed = true;
    }

    @HostListener('document:click', ['$event'])
    onDocumentClick(event: MouseEvent): void {
        const clickedInside = this.elementRef.nativeElement.contains(event.target);
        if (!clickedInside && this.isDisplayed) {
            this.dialogRef.close();
        }
    }



}