# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Students (primary):** working professionals who are short on time and want to learn a specific skill to move up or change jobs. Their job here is to find a course that fits, check the instructor and remaining seats, enroll and pay, then keep track of their enrollments.
- **Instructors:** create and manage their own courses, see who is enrolled in them, and mark paid enrollments as completed.
- **Admins:** see platform totals, manage users (change role, block) and review all payments.

## Product Purpose

MentorLoop is a course enrollment web app. Students browse courses, pay online and enroll; instructors run their courses; admins oversee the platform.

It is also a hiring assessment project for a Web Instructor Trainee role. Success means the full enrollment flow works on the live site, every mandatory requirement in the brief is met, and the author can explain every file and decision.

## Positioning

Courses run as small batches with limited seats. Each course has a fixed seat count and a named instructor who can see every enrolled student. The limit is real: the server refuses enrollment once a course is full.

## Operating Context

- Students decide in short sessions, then return to check enrollment and payment status.
- Instructors and admins work mainly with tables, filters and status changes.
- Reviewers will test the live site using a login for each role, and will open the code during an interview.

## Capabilities and Constraints

Planned scope; the UI is not built yet.

- Three roles, each with its own dashboard, menu and permissions.
- Email and password login plus Google login. JWT checked by the server on every private API.
- Course listing with search, filter, sort and pagination, all kept in the URL.
- Full CRUD on courses (by the owning instructor) and reviews (by the student who wrote them).
- Enrollment status: Pending, Paid, Completed, Cancelled.
- No duplicate enrollment, and no enrollment in a full course.
- Only paid or completed students can review a course, once each.
- Payment is confirmed only after the server verifies it with the gateway, in sandbox mode.
- English interface, prices in US dollars.
- Next.js frontend with shadcn (Base UI). Express backend in a separate repository.
- Must work on mobile, tablet and desktop, with loading, empty and error states.
- Submission deadline: 24 December 2026, 11:59 PM.

**Terms:** use "course", "enroll", "enrollment", "instructor", "student" and "seats". Do not swap in "class", "purchase", "teacher" or "slots".

**Undecided:** payment gateway (Stripe test mode fits US dollar pricing), database (PostgreSQL or MongoDB) and hosting.

## Brand Commitments

- Name: MentorLoop.
- No logo, brand colors or voice guidelines exist yet.

## Evidence on Hand

None. There are no real students, testimonials, ratings, partner logos or outcome figures. Courses, users and reviews are demo data. Do not invent marketing claims such as "10,000+ learners" or quotes from customers.

## Product Principles

1. **Respect limited time.** Let a busy person judge a course quickly: price, seats left, level and instructor come first.
2. **Seats are always honest.** Show the real number and never use fake urgency.
3. **Status is never a mystery.** After any action, the user can see what happened and what comes next.
4. **Each role sees only its own work.** Menus, data and actions match the role.
5. **Simple enough to teach.** Prefer code and flows the author can explain to a beginner.
