# API Route Contract (Starter)

## Auth
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`
- `POST /auth/logout`

## Users
- `GET /users/me`
- `PATCH /users/me`
- `PATCH /users/me/privacy`
- `GET /admin/users`
- `PATCH /admin/users/:id/role`

## Events + QR
- `GET /events`
- `POST /events`
- `GET /events/:eventId`
- `PATCH /events/:eventId`
- `POST /events/:eventId/qr-code`

## RSVP + Waitlist
- `POST /events/:eventId/rsvp`
- `GET /events/:eventId/rsvps`
- `POST /events/:eventId/waitlist/promote`

## Check-ins + Attendance
- `POST /check-ins/scan`
- `POST /check-ins/manual`
- `POST /check-ins/:id/override`
- `GET /events/:eventId/check-ins`
- `GET /attendance/streaks/me`
- `POST /admin/attendance/recalculate`

## Messaging
- `GET /chats`
- `POST /chats`
- `GET /chats/:id/messages`
- `POST /chats/:id/messages`
- `POST /messages/:id/report`
- `POST /admin/moderation/messages/:id/action`

## Sermon Notes
- `GET /sermon-notes`
- `POST /sermon-notes`
- `POST /sermon-notes/:id/publish`
- `POST /sermon-notes/:id/favorite`

## Announcements
- `GET /announcements`
- `POST /announcements`
- `POST /announcements/:id/publish`

## Notifications
- `POST /notifications/devices`
- `PATCH /notifications/preferences`
