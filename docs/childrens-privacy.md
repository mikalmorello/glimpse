# Children's privacy rules for Glimpse

Read 2026-12-31. Claude's reading, not legal advice. US rule only (COPPA, 16 CFR 312); Europe and the UK were not checked.

## Short answers
- **Drawings from parents:** allowed without COPPA's formal parental consent process, if only grown-ups are asked, in an
  area that is clearly for grown-ups and not for children. Keep asking each parent for permission to publish.
- **Google Analytics:** the US rule can allow it with limits and a privacy notice. Keep it off until the list below is
  done, including Google's own terms, which have not been read.

Glimpse counts as directed to children: the rule looks at subject, characters, activities and intended audience
(312.2). A site like that has to treat its visitors as children.

## Drawings
- COPPA covers information collected online *from* children, not what adults send about them (FAQ A.8, F.4).
- A site directed mainly to children must assume an uploader is a child. It then needs parental consent first, or
  must remove children's images and metadata before posting. The FAQ's example of an area outside this is a
  "parent's corner" (F.4).
- Inviting a child to send personal information counts as collecting it (312.2).
- A drawing is not itself on the rule's list of personal information. A full name, email address, location, or a photo,
  video or recording with a child's face or voice is (312.2).

Before opening to parents:
1. Put the request and the email address on a separate page for grown-ups. Episodes and videos must not ask children to send anything.
2. Have the parent send it from their own address and confirm they are the parent or guardian and agree to publication.
3. First name or none. No face, voice, school, town or full name, including written on the drawing. Remove metadata.
4. A person checks every picture. If a child seems to have written, do not publish; delete the message.
5. Decide where originals are kept, for how long, and how a parent gets a drawing removed (git history keeps copies).
6. The owner approves the wording of the grown-ups page and a short privacy notice.

## Google Analytics
- Cookie ids and IP addresses are personal information when they can recognize a visitor over time and across sites (312.2).
- No parental consent is needed if that id is the only personal information collected and is used only to run or
  analyze the site (312.5(c)(7)). The FAQ says this can cover analytics, including by another company (J.5, J.7).
- Not for behavioral advertising, profiles of a person, or any other purpose (312.2).
- The site must still post a notice saying what the id is used for and how other uses are prevented (312.4(d)(3)).
- The site answers for what outside services collect on it (FAQ D.9).
- Analytics sets a `_ga` id cookie unless analytics storage is denied:
  https://support.google.com/analytics/answer/11593727

Before turning it on:
1. Read the Google Analytics terms for anything about children's sites.
2. Replace `public/analytics.js` with the shared template (no ads, no Google signals). The current file asks the visitor
   for permission; on this site that may be a child, whose yes does not count as a parent's.
3. In the Analytics account, turn off data sharing with Google products:
   https://support.google.com/analytics/answer/1011397. Link no ad accounts.
4. Prefer no cookies for anyone here, and accept thinner reports.
5. Post the notice and a written retention period (312.10), with wording the owner approves.

## Not certain
- Whether Glimpse is covered at all: the rule is for sites run "for commercial purposes" (312.2). Plan as if it is.
- Whether a page for grown-ups on a children's site is separate enough. The FAQ gives the example, not a test.
- Whether Google's own use of Analytics data stays within "only to run or analyze the site".
- The FAQ page says the rule was amended on 2025-04-22 and points to the revised rule. Where they differ, the rule wins.
- Embedded YouTube videos are also an outside service. None is on the site yet; check before adding the first.
- State laws were not checked. Ask a lawyer before inviting strangers or earning money from the site.

## Sources
- Rule, text as of 2026-12-01: https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-312
- FTC FAQ, read through a page-reading tool that gives summaries and short quotes, not the full text:
  https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions
- YouTube rules: `platforms.md`
