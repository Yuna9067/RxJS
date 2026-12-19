const express = require('express');
const cors = require('cors');
const { faker } = require('@faker-js/faker')

const app = express();
app.use(cors());

const now = () => Math.floor(Date.now() / 1000);

app.get('/messages/unread', (req, res) => {
    const count = faker.number.int({ min: 1, max: 3});
    const messages = Array.from({ length: count }, () => ({
        id: faker.string.uuid(),
        from: faker.internet.email(),
        subject: faker.lorem.sentence(),
        body: faker.lorem.paragraph(),
        received: now(),
    }));
    res.json({ status: 'ok', timestamp: now(), messages })
});

app.get('/posts/latest', (req, res) => {
    const data = Array.from({ length: 10 }, () => ({
        id: faker.string.uuid(),
        author_id: faker.string.uuid(),
        title: faker.lorem.sentence(),
        author: faker.person.fullName(),
        avatar: faker.image.avatar(),
        image: faker.image.urlPicsumPhotos({ width: 600, height: 300 }),
        created: Date.now(),
    }));
    res.json({ status: 'ok', data });
});

app.get('/posts/:id/comments/latest', (req, res) => {
    const data = Array.from({ length: 3 }, () => ({
        id: faker.string.uuid(),
        post_id: req.params.id,
        author_id: faker.string.uuid(),
        author: faker.person.fullName(),
        avatar: faker.image.avatar(),
        content: faker.lorem.sentence(),
        created: Date.now(),
    }));
    res.json({ status: 'ok', data });
});

module.exports = app;

if (require.main === module) {
    app.listen(process.env.PORT || 7070, () => console.log('Server started'));
};