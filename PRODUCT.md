# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: parents of 4th–8th graders in New Jersey.** They want a civics class near them for their child. Their job on the site: find the next session for their town, see where and when it is, and either show up or register. When audiences' needs conflict, this visitor wins.
- **Secondary: New Jersey high schoolers.** Teens who might teach classes or start and lead a chapter in their town.
- **Secondary: venues, partners and teachers.** Libraries, YMCAs, schools and community groups that could host a monthly class or book a personalized lesson; school boards and organizations that work with the Policy side.

## Product Purpose

Youth Civics Network New Jersey (YCN NJ) runs nonpartisan civics lessons for New Jersey's 4th–8th graders, taught by high schoolers, about once a month at libraries, schools, rec centers and online. The site has two sides: **Education** (the default home page: classes, chapters, calendar, curriculum, venues) and **Policy** (research, teaching, advocacy and partnerships).

Success this year means:
1. More kids at classes: families find and attend sessions.
2. More chapters: high schoolers sign up to lead one.
3. Policy work grows.

## Positioning

Civics for kids, taught by teens: high schoolers teach younger students, close to home, in a strictly nonpartisan way ("One cause. No sides.").

## Operating Context

- Sessions live in a public Google Calendar that the site reads. Each place shows only its next class. Online sessions use a Google Form for registration, and the site never shows Meet links.
- Chapters: Flagship (Summit Area YMCA, serving Berkeley Heights, Gillette, Millburn, New Providence, Short Hills, Springfield, Stirling and Summit), Chatham, Bridgeton, Westfield, Montgomery, Ridgewood (venue in planning) and Virtual.
- Sign-ups, updates and venue requests go through Google Forms; lesson slides are Google Slides.
- Fiscal sponsor: Hack Club (501(c)(3)).
- Pages: Education (`index.html`), Policy, Team, Privacy, and the Town Hall civics game (`game.html`), in which players act as a town council member.

## Capabilities and Constraints

- Current stack: hand-written static HTML/CSS/JS with no build step, deployed on Cloudflare Workers static assets from `main`; branch pushes get preview links. (Whether this must stay this way was not confirmed.)
- Phones get their own stylesheet (`mobile.css`, 600px and below).
- Terminology: "chapter," "session"/"class," "module" (four lesson modules), "Local Chapter Leader."
- Open: whether to keep WCAG 2.1 AA as a binding rule was not confirmed. The site currently meets it, and `tests/` checks it.

## Brand Commitments

- Name: Youth Civics Network New Jersey / YCN NJ. Follow the YCN 2026–2027 Branding Guidelines and the logos in `assets/`.
- Nonpartisan in every page and lesson.
- Team and student names: first names only. No last names or initials.
- Never state facts that aren't confirmed, for example that classes are free.

## Evidence on Hand

- Real lesson modules with slides (Module 1–4), real chapter venues and calendar events, team photos (`assets/team/`), the Bridgeton Board of Education partnership on the Policy page, and the Town Hall game.
- The hero photo of the NJ State House is by Ajay Suresh (CC BY 4.0) and needs its credit.
- There are no testimonials, attendance numbers or press. Don't invent any.

## Product Principles

1. A parent should be able to find their town's next class in seconds.
2. Every path leads to a real next step: attend, register, lead a chapter or host.
3. Strictly nonpartisan, and truthful only: no invented claims, numbers or quotes.
4. Protect students: first names only.
5. Built and run by teens; the site shows it is youth-led.
