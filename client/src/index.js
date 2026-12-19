import './css/style.css';
import { API } from './config';
import { MessagesWidget } from './polling/MessagesWidget';
import { PostsWidget } from './posts/PostsWidget';

new MessagesWidget(document.getElementById('messages'), `${API}/messages/unread`);
new PostsWidget(document.getElementById('posts'), API);