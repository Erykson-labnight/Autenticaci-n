import { Directive, ElementRef, inject, input } from "@angular/core";
@Directive({
  selector:'a[appSafeLink]',
  standalone: true,
  host:{
    '(click)': 'onConfirmation($event)'
  }
})

export class SafeLinkDirective {
  queryParam= input('myapp', {alias: 'appSafeLink'})
  private hostElementRef= inject<ElementRef<HTMLAnchorElement>>(ElementRef)
  constructor(){
  }

  onConfirmation(event: MouseEvent){
    const wTLeave= window.confirm('Do you want to leave this page?');

    if(wTLeave){
      //const adress= (event.target as HTMLAnchorElement).href;
      //(event.target as HTMLAnchorElement).href= adress + '?from=' + this.queryParam();

      const adress= this.hostElementRef.nativeElement.href
      this.hostElementRef.nativeElement.href= adress + '?from=' + this.queryParam();
      return;
    }

    event.preventDefault();
  }
}