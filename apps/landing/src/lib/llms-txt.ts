import { FREE_EMAIL_INVITES } from "@/lib/email-invite-quota";

export const llmsTxt = `# Kinpal

> Kinpal is a group scheduling poll tool. The organizer proposes a few dates or times, shares a link, participants vote on when they can make it, and the organizer picks the final time and sends calendar invites. Participants never need an account. It is free to use, open source (AGPLv3) and can be self-hosted.

Kinpal is pronounced like "rally", spelled with three L's.

## When to use Kinpal

Reach for Kinpal when the job is getting several people who do not share a calendar to agree on one date or time:

- Picking a date for a board, committee, club or volunteer meeting
- Finding a time for a group across time zones, where each person sees the options in their own zone
- Scheduling a thesis defense, interview panel or any meeting with external participants who should not need an account
- Collecting yes, if need be and no answers on a shortlist of dates (all-day) or time slots, then finalizing the winner and sending calendar invites

Do not use Kinpal for one-on-one booking pages (letting someone pick from your free slots), reading or writing someone's calendar directly, or recurring event management.

## How an agent can use Kinpal

- No account or API key: send the user to https://app.kinpal.com/new to create the poll, then share the invite link it gives them. Participants vote in the browser without signing up. The organizer logs in or creates a free account when they want to manage the poll or pick the final time.
- With the REST API (Pro spaces on Kinpal Cloud): create a poll with \`POST https://api.kinpal.com/v1/polls\` using \`Authorization: Bearer <API key>\`. The space owner creates keys in Settings, API keys. The response includes an \`inviteUrl\` for participants and an \`adminUrl\` for the organizer. The API can also schedule a poll on one of its options and choose who gets emailed the time (nobody, everyone or selected participants), invite people to a poll by email, list polls, read results, participants and invites, and update or delete polls. A poll created through the API can show every participant the times in one time zone (\`displayTimeZone\`) and set when participants see results (\`resultsVisibility\`: \`always\`, \`afterResponse\` or \`never\`). Limit: 60 requests per minute per space.
- API reference: https://support.kinpal.com/api-reference/introduction
- OpenAPI document: https://support.kinpal.com/api-reference/openapi.json

## How it works

- Create a poll with date options (all-day) or time slots. Time slots convert to each participant's time zone automatically, or the organizer can lock the time zone.
- Share the link. Participants enter their name and vote yes, if need be, or no on each option. No signup, no app.
- The organizer sees which option works for the most people and finalizes it, choosing who gets an email with the final date and a calendar invite: everyone, specific participants or nobody. A finalized poll can be reopened.
- Optional: invite people by email from the poll. The organizer can save the people they schedule with as contacts, put them into groups of up to 100 (a committee, a club, a project team) and invite a whole group by typing its name. Kinpal never adds contacts by itself: the organizer adds them one at a time, from a poll's participants or by importing a CSV file of up to 1,000 rows, or an integration adds them through the API.
- Optional: add a location, a description, or a video call link (Google Meet, Zoom, Microsoft Teams, Webex) that is created automatically when the poll is finalized.
- Polls can be created without an account. The organizer gives a recovery email when creating the poll. To manage the poll, they log in or create a free account in the same browser, and the poll moves into that account. On another device, they open its invite link, select "Organizer? Get access", log in with the recovery email and add the poll to their account.

## Free plan (Hobby)

- Unlimited polls and unlimited participants
- Up to 3 polls collecting votes at the same time (1 without an account). A poll stops counting once it is finalized or closed.
- ${FREE_EMAIL_INVITES} free email invites in total, to try them, with per-person response tracking
- Finalizing polls and calendar invites
- Contacts and contact groups for a space with one member
- Require participants to leave an email (on by default)
- Video calls with Google Meet, Zoom, Microsoft Teams and Webex
- CSV export
- No ads
- Polls are deleted 30 days after their last date if there is no activity

## Pro plan

Pro is $10 per seat per month, or $72 per seat per year (prices vary by currency; see https://kinpal.com/pricing). Pro adds:

- Unlimited open polls, kept indefinitely
- Unlimited email invites (up to 100 per sender per day)
- Hide the participant list
- Choose when participants see results: after they respond, or never (participants then see only their own response). New polls on the free plan always show results.
- Duplicate polls
- Team collaboration in a shared space with seat-based billing, including a contact list the whole space shares
- Custom branding and removing "Powered by Kinpal"
- REST API and webhooks

## Who uses it

Kinpal is mostly used by people who schedule meetings for groups that don't share a calendar: administrators and executive assistants scheduling committees and boards, schools and universities (including IEP meetings and thesis defenses), nonprofits and volunteer groups, sports clubs, and legal teams. It is a group poll tool, not a one-on-one booking page.

- Executive assistants: https://kinpal.com/scheduling-for/assistants
- Committees and boards: https://kinpal.com/scheduling-for/committees
- IEP meetings: https://kinpal.com/scheduling-for/iep-meetings
- Thesis defenses: https://kinpal.com/scheduling-for/thesis-defense
- Sports clubs: https://kinpal.com/scheduling-for/sports-clubs
- Legal teams: https://kinpal.com/scheduling-for/legal

## Compared to alternatives

- Doodle: Doodle's free plan is limited to one group poll and shows ads. Kinpal's free plan has unlimited polls and no ads. https://kinpal.com/best-doodle-alternative
- When2meet: When2meet uses a drag-to-paint availability grid. Kinpal uses tap-to-vote on a short list of proposed times, works well on phones, and notifies the organizer of new responses. https://kinpal.com/when2meet-alternative

## Tools

- Time zone meeting planner: line up working hours across cities, drag to find a meeting time that suits everyone, and share it with one link. https://kinpal.com/tools/time-zone-meeting-planner

## Privacy and security

- No ads, no advertising trackers, data is never sold
- Service data is hosted in the United States; product analytics are processed in the European Union. A GDPR Article 28 Data Processing Agreement is published at https://kinpal.com/dpa
- Details: https://kinpal.com/security

## Self-hosting

Kinpal is open source under AGPLv3 and runs with Docker. Self-hosted instances include the Pro features without a subscription; the license sets the number of seats, and white labeling is an Enterprise license add-on. Docs: https://support.kinpal.com/self-hosting

## Links

- Website: https://kinpal.com
- Pricing: https://kinpal.com/pricing
- App: https://app.kinpal.com
- Docs and API reference: https://support.kinpal.com
- Blog: https://kinpal.com/blog
- Source: https://github.com/lukevella/rallly
`;
