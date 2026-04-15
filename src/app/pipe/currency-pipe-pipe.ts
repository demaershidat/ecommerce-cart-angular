import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyPipe',
  standalone: false,
})
export class CurrencyPipePipe implements PipeTransform {

  private rate = 0.92;

  transform(value: number, currency: string = 'EUR'): string {
    if (value == null) return 'EUR 0.00';

    const converted = value * this.rate;

    return `${currency} ${converted.toFixed(2)}`;
  }
}