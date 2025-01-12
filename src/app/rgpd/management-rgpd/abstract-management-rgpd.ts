import { Directive } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

@Directive({})
export class AbstractManagementRgpd {

    protected isLoading = true;

    constructor(protected router: Router,
        protected route: ActivatedRoute
    ) { }

    onClickBack(): void {
        this.router.navigate(['../'], { relativeTo: this.route });
    }

}