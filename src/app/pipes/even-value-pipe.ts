import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'evenvalue',
})
export class EvenValuePipe implements PipeTransform {

  transform(value: number[], ...args: unknown[]): number[] {
    let even = value.filter((v) => v % 2 == 0)
    return even;
  }

}
