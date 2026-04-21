# Church App Product Architecture

## 1) Best Tech Stack Choice

### Why this stack
- **Mobile (iOS/Android): React Native + Expo Router + TypeScript**
  - Fast cross-platform delivery, excellent camera/QR support, OTA updates.
- **Admin Web: Next.js 15 + TypeScript + Tailwind + TanStack Query**
  - Great admin productivity and SSR for dashboard/report pages.
- **Backend: Node.js (Fastify) + TypeScript + Zod + Prisma**
  - High-performance APIs, schema validation, clear domain layering.
- **Database: PostgreSQL 16**
  - Strong relational integrity for attendance, RSVP, roles, moderation.
- **Cache/Queue: Redis + BullMQ**
  - Push reminders, scheduled announcements, and note delivery jobs.
- **Realtime: Socket.IO with Redis adapter**
  - Chat + live check-in counters.
- **Auth: JWT (access/refresh), optional OAuth, phone OTP via provider**
  - Supports email, phone, and social login.
- **Storage/CDN: S3-compatible object store**
  - PDFs, announcement images, note attachments.
- **Push Notifications: Expo Notifications / FCM / APNs**
  - Unified pipeline with per-user device tokens.

## 2) High-Level System Design
- **Clients**: Mobile app, Admin dashboard.
- **API Layer**: REST + WebSocket gateway.
- **Core Services**:
  - Auth & RBAC
  - Events + QR Check-in
  - RSVP + Waitlist
  - Attendance & Streaks
  - Messaging + Moderation
  - Sermon Notes Delivery
  - Announcements Targeting
- **Data Layer**: PostgreSQL primary DB, Redis cache and queue.
- **Async Workers**:
  - Scheduled publishing
  - Reminder notifications
  - Aggregation/report snapshots

## 3) Full Feature Breakdown

### A. QR Event Check-in
- Event-specific signed QR token (`eventId + exp + nonce`).
- Mobile scanner validates token and calls `POST /check-ins/scan`.
- Duplicate prevention via unique index (`event_id`, `member_id`) and service check.
- Admin override for second check-in with reason audit trail.
- Manual check-in endpoint/UI fallback.

### B. RSVP + Waitlist
- Member states: `ATTENDING | MAYBE | NOT_ATTENDING`.
- Capacity enforcement for capped events.
- Waitlist auto-promotion when spots open.
- Reminder jobs (24h, 2h before event).
- RSVP vs Actual attendance report.

### C. Sunday Streaks
- Count only verified check-ins for events tagged `SUNDAY_SERVICE`.
- Streak update runs on check-in verification.
- Grace policy (optional): one excused Sunday every X weeks.
- Fields: current streak, longest streak, total Sundays attended.

### D. Communication Space
- Profile + member directory with privacy settings.
- Direct messages and ministry/group channels.
- Real-time delivery and typing/read indicators.
- Moderation: report message, mute, suspend, delete.

### E. Sermon Notes
- Draft/scheduled/published lifecycle.
- Rich text + scripture refs + optional PDF.
- Delivery paths: push + in-app feed + searchable archive.
- Member actions: save, favorite.

### F. Announcements
- Targeting: entire church, ministries, age bands, event attendees.
- Scheduled posts with optional push.
- Feed prioritization + TTL/expiry support.

## 4) API Route Plan (MVP)
- `/auth/*` register/login/refresh/logout/otp
- `/users/*` profile, privacy, role management
- `/events/*` CRUD, capacity, QR generation
- `/rsvps/*` upsert RSVP, waitlist ops, summaries
- `/check-ins/*` scan/manual/override/list
- `/attendance/*` streak summary, admin recalculation
- `/chats/*` threads/messages/reports/moderation
- `/sermon-notes/*` CRUD, publish, favorites
- `/announcements/*` CRUD, target rules, publish
- `/notifications/*` device tokens, preferences

## 5) Mobile App Screen Structure
- **Onboarding/Auth**: welcome, sign in, phone verify.
- **Home**: upcoming event, latest notes, announcements carousel.
- **Events**: list, detail, RSVP CTA, add guest count.
- **Check-in**: QR scanner + manual code fallback.
- **My Activity**: streak card, attendance history, RSVP history.
- **Messages**: inbox, thread, group/ministry chats.
- **Directory**: search members with privacy filters.
- **Sermon Notes**: notes feed, note detail, favorites.
- **Announcements**: feed detail with images/links.
- **Profile/Settings**: privacy, notification prefs, message permissions.

## 6) Admin Dashboard Structure
- **Overview**: attendance, RSVPs, trend charts.
- **Events**: create/edit, QR actions, attendance table.
- **RSVP & Waitlist**: live counts, waitlist promotion controls.
- **Attendance/Streaks**: corrections, grace exceptions, bulk recalculation.
- **Sermon Notes**: editor, schedule, attachment uploads.
- **Announcements**: target builder, schedule, push preview.
- **Members & Roles**: invite, permissions, ministry assignment.
- **Moderation**: reports queue, actions, audit log.

## 7) Attendance Streak Logic (MVP)
1. On verified Sunday check-in, fetch member streak state.
2. Determine previous attended Sunday date.
3. If previous Sunday is exactly 7 days prior -> increment current streak.
4. If gap > 7 days:
   - If grace enabled and no recent grace used -> consume grace, keep streak.
   - Else reset to 1.
5. Update longest streak = max(longest, current).
6. Increment total Sundays attended.

## 8) RSVP + Waitlist Logic (MVP)
- Upsert RSVP by (`event_id`, `member_id`).
- If moving to ATTENDING:
  - if capacity remaining -> confirm.
  - else create waitlist entry with position.
- If ATTENDING cancelled:
  - promote first waitlisted member (FIFO by joined_at).
- Prevent duplicate waitlist rows by unique (`event_id`, `member_id`).

## 9) MVP Build Order
1. Foundation: auth + roles + base UI shell.
2. Events + RSVP + capacity/waitlist.
3. QR check-in + manual fallback + reports.
4. Sunday streak engine + member dashboard cards.
5. Announcements + push pipeline.
6. Sermon notes + favorites + PDF attachments.
7. Realtime messaging + moderation baseline.
8. Hardening: audit logs, observability, QA, accessibility pass.

## 10) Future Features
- Prayer requests + care team routing.
- Giving (one-time/recurring) + tax statements.
- Small groups with leader workflows.
- Volunteer scheduling with shift reminders.
- Livestream integration with live chat and sermon timestamps.
