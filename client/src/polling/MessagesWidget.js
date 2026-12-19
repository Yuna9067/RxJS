import { interval, of } from 'rxjs';
import { ajax } from 'rxjs/ajax';
import { switchMap, map, catchError } from 'rxjs/operators';
import { cut, formatDate } from './format';

export class MessagesWidget {
    constructor(container, url, period = 5000) {
        const table = document.createElement('table');
        const thead = document.createElement('thead');
        const headRow = document.createElement('tr');

        ['От', 'Тема', 'Получено'].forEach((title) => {
            const th = document.createElement('th');
            th.textContent = title;
            headRow.append(th);
        });

        thead.append(headRow);
        this.tbody = document.createElement('tbody');
        table.append(thead, this.tbody);
        container.replaceChildren(table);

        interval(period).pipe(
            switchMap(() => ajax.getJSON(url).pipe(
                map((r) => r.messages ?? []),
                catchError(() => of([]))
            )),
        ).subscribe((messages) => this.add(messages));
    }

    add(messages) {
        [...messages].reverse().forEach((m) => {
            const tr = document.createElement('tr');

            [m.from, cut(m.subject), formatDate(m.received)].forEach((text) => {
                const td = document.createElement('td');
                td.textContent = text;
                tr.append(td);
            });
            this.tbody.prepend(tr);
        });
    }
}