Build a production-ready real-time crisis coordination platform called
RapidResponse — a web application designed specifically for hospitality
venues like hotels, resorts, and event spaces that need to eliminate the
deadly communication gap between distressed guests, on-duty staff, and
emergency services the moment a crisis begins. The finished product has
two distinct surfaces: a zero-friction guest reporting interface
accessible instantly via QR code with no login required, and a
password-protected live operations dashboard for staff and management
that shows every active incident on the property in real time, who is
responding, and what the current status is — all updating live without
a page refresh.

The guest-facing interface opens to a single focused screen — calm,
clean, and immediately legible under stress. It shows the property name
and logo at the top, a grid of large-tap emergency category buttons
(Medical, Fire, Security Threat, Assault, Flood, Power Failure, Other),
a location picker that renders an interactive floor map of the property
so the guest can pin exactly where they are, an optional voice note
recorder and photo upload field, and a single large Submit button. The
moment they submit, they see a confirmation screen with a live incident
reference number and a status tracker showing whether staff have
acknowledged their report yet — this updates in real time so the guest
knows help is coming.

The staff dashboard is a dense, information-rich operations center. The
primary view is a split layout — a live property map on the left with
incident pins color-coded by status and severity, and a scrollable
incident feed on the right showing every active and recently resolved
incident with timestamps, category, location, submitter note, assigned
responder, and time-since-reported ticking upward in red if
unacknowledged beyond sixty seconds. Staff click into any incident to
open a full detail panel with the guest's media attachments, a live
chat thread shared among all responders on that incident, status
controls to move the incident through Reported, Acknowledged,
Responding, Escalated, and Resolved, and a one-tap emergency services
escalation button that opens a pre-filled call brief with venue address,
incident type, floor, and description ready to read aloud. Managers see
an additional analytics tab with average response times, incident volume
by category, and a compliance log they can export as a PDF.

The visual identity must communicate calm authority and absolute
legibility under pressure. Use a deep navy primary at #0B1F3A,
near-white backgrounds at #F7F9FC, and a precise status color system —
amber #F59E0B for active unacknowledged, red #DC2626 for escalated or
critical, green #16A34A for resolved, and slate #64748B for inactive
states. Typography should be Inter throughout at aggressively readable
sizes — nothing below 15px in any functional UI element. The overall
aesthetic is the operational density of Linear's dashboard crossed with
the trustworthiness of a government emergency portal. Zero decorative
animations, zero unnecessary chrome. Every element earns its place by
being immediately useful under stress.

Build this on Next.js 14 with the App Router for the frontend. Use
Supabase for the database and real-time subscriptions — Supabase's free
tier gives 500MB database, 1GB file storage, and 200 concurrent
realtime connections which is sufficient for an MVP — and use Supabase
Realtime channels so that incident creation and all status updates
propagate to every connected staff client in under one second without
polling. Use Supabase Auth with magic link email login for staff — no
Google OAuth dependency, just email magic links which are free and
require no OAuth app setup. Guest submission requires absolutely no
authentication whatsoever. Store voice note and photo attachments in
Supabase Storage within the free tier limit. For staff push
notifications, implement the Web Push API with a service worker
entirely — this is a free browser-native standard requiring no third
party. For SMS escalation alerts when an incident crosses sixty seconds
unacknowledged, use EmailJS on the free tier to send an urgent email
alert to the on-call manager's address as a zero-cost Twilio alternative
— this keeps the escalation reliable without any paid API. Generate QR
codes using the free and open-source qrcode npm package, no external
service needed.

The data model centers on five tables in Supabase Postgres: 
Organizations, which represent hotel chains or venue groups; Properties,
which belong to an Organization and store the venue name, logo URL,
floor map SVG, a unique QR token, and escalation threshold in seconds;
Users, scoped to a Property with a role of Responder, Manager, or
Superadmin stored as a Postgres enum; Incidents, which record category,
property ID, floor and room location, guest-provided description, media
attachment URLs as a text array, current status, assigned user ID,
created-at timestamp, and a full status change audit log as a JSONB
array; and IncidentMessages, the per-incident real-time chat thread with
sender ID, message body, and timestamp. Apply Supabase row-level
security policies on every table so staff can only read and write
incidents belonging to their own Property, and Superadmins can access
all Properties within their Organization. There is no Stripe integration
— this MVP is fully free to run and operate.

For PDF compliance export, use the jsPDF open-source library entirely
client-side — no backend rendering service needed. For the interactive
property floor map where guests pin their location, use Leaflet.js with
a custom image overlay so any venue can upload their own floor plan
image and have it rendered as a tappable map. QR codes for each
property are generated on-demand in the admin panel using the qrcode
library and downloadable as PNG.

Deploy the Next.js app to Vercel on the free Hobby plan — this covers
unlimited personal projects, automatic HTTPS, and edge deployment with
no credit card required. Supabase free tier covers the entire backend.
The total infrastructure cost to run this MVP is zero dollars per month.

Once the full system is built — guest QR submission flow, live staff
dashboard with Supabase Realtime propagation, incident lifecycle
management, email escalation alerts via EmailJS, Web Push notifications
via service worker, role-based access with RLS on every table, jsPDF
compliance export, and Leaflet floor map — run a full security audit
covering exposed environment variables in the Next.js config, row-level
security verification on every Supabase table, rate limiting on the
unauthenticated guest submission endpoint using Vercel Edge middleware,
authentication guards on all staff and admin routes, and input
sanitization on all user-submitted fields, then deploy to Vercel.