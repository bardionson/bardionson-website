# Studio Dispatch post emails

On the daily production check (15:00 UTC), the site reads its live sitemap and can send one Resend broadcast for each new page under `/news/`, `/exhibitions/`, `/projects/`, or `/process/`. The page must appear in the sitemap. The message includes its title, description if present, link, studio mailing address, and Resend unsubscribe link.

The first configured run records the existing pages without sending email. Run it before publishing the first page you want to announce. Page URLs are the publication identifiers. Editing a page at the same URL does not generate a new broadcast.

Set these values on the bardionson-website Vercel project for Production and redeploy:

| Variable                          | Purpose                                                                                                                         |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `STUDIO_DISPATCH_RESEND_API_KEY`  | Optional Resend key override. Signups, audience setup and broadcasts otherwise use `RESEND_API_KEY`. The chosen key needs Full access for audience setup and broadcasts.                                                         |
| `RESEND_SEGMENT_ID`               | The same subscriber-only segment used by the website signup form. The existing `RESEND_AUDIENCE_ID` fallback is also supported. |
| `STUDIO_DISPATCH_FROM_EMAIL`      | Broadcast sender on a domain verified in Resend. Falls back to the existing `RESEND_FROM_EMAIL`.                                |
| `STUDIO_DISPATCH_MAILING_ADDRESS` | Postal address to display in the footer.                                                                                        |
| `CRON_SECRET`                     | Random secret that Vercel supplies to the scheduled endpoint.                                                                   |
| `BLOB_READ_WRITE_TOKEN`           | Existing public site Blob store, where a per-post marker prevents duplicate sends. Markers contain no subscriber data.          |

After a successful submission, the broadcast appears in Resend under “Studio Dispatch / [page path]”. If a send attempt fails or is interrupted after the marker is written, consult the Vercel log for its broadcast ID. Check the broadcast in Resend before sending it. If Resend confirms the exact broadcast is still a draft, the operator can send that draft using the Resend Broadcasts API. Keep the marker so the scheduler will not create another send. A draft created before a competing run claims the same post may remain unsent.

Resend manages opt-outs for this segment. Keep the segment limited to people who signed up for Studio Dispatch.
