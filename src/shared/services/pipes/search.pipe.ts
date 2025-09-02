import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search'
})
export class SearchPipe implements PipeTransform {

  transform(items: any[], filter: Object): any {
		if (!items || !filter) {
			return items;
		}
		let string = filter.toString().toLowerCase();
		return items.filter(item => Object.values(item).join('').toLocaleLowerCase().includes(string));
	}

}
