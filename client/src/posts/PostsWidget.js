import { from, of } from 'rxjs';
import { ajax } from 'rxjs/ajax';
import { switchMap, mergeMap, map, toArray, catchError } from 'rxjs/operators';

const fmt = (ts) => new Date(Number(ts)).toLocaleString('ru-RU');

export class PostsWidget {
  constructor(container, api) {
    this.container = container;

    ajax.getJSON(`${api}/posts/latest`).pipe(
      switchMap((r) => from(r.data)),
      mergeMap((post) =>
        ajax.getJSON(`${api}/posts/${post.id}/comments/latest`).pipe(
          map((c) => ({ ...post, comments: c.data })),
          catchError(() => of({ ...post, comments: [] })),
        )),
      toArray(),
      map((posts) => posts.sort((a, b) => b.created - a.created)),
      catchError(() => of([])),
    ).subscribe((posts) => this.render(posts));
  }

  createAvatar(src) {
    const img = document.createElement('img');
    img.className = 'avatar';
    img.src = src;
    img.alt = '';
    return img;
  }

  renderComment(c) {
    const comment = document.createElement('div');
    comment.className = 'comment';

    const body = document.createElement('div');

    const author = document.createElement('b');
    author.textContent = c.author;

    const date = document.createElement('span');
    date.className = 'date';
    date.textContent = ` ${fmt(c.created)}`;

    const content = document.createElement('div');
    content.textContent = c.content;

    body.append(author, date, content);
    comment.append(this.createAvatar(c.avatar), body);
    return comment;
  }

  renderPost(p) {
    const post = document.createElement('div');
    post.className = 'post';

    const header = document.createElement('div');
    header.className = 'post-header';

    const info = document.createElement('div');
    const author = document.createElement('b');
    author.textContent = p.author;
    const date = document.createElement('div');
    date.className = 'date';
    date.textContent = fmt(p.created);
    info.append(author, date);
    header.append(this.createAvatar(p.avatar), info);

    const title = document.createElement('h3');
    title.textContent = p.title;

    const cover = document.createElement('img');
    cover.className = 'cover';
    cover.src = p.image;
    cover.alt = '';

    const comments = document.createElement('div');
    comments.className = 'comments';
    const commentsTitle = document.createElement('b');
    commentsTitle.textContent = 'Latest comments';
    comments.append(commentsTitle, ...p.comments.map((c) => this.renderComment(c)));

    post.append(header, title, cover, comments);
    return post;
  }

  render(posts) {
    this.container.replaceChildren(...posts.map((p) => this.renderPost(p)));
  }
}