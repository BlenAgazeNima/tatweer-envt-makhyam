# Makhyam

A shared packing list and campsite cleanup tracker for Al Dhafra.

Team MarBle · Tatweer Hackathon · Environment track · Al Dhafra, UAE

## Try Makhyam

[**Watch the demo video**](https://canva.link/lcxh03rj65zx8gj) — Local walkthrough of the Desert Exit Check.

[Open the live demo](https://script.google.com/macros/s/AKfycbwlTzm5g08L89TPJfIdycWRiOj0f82BeEf8B_5TIMCZb5gejoi3B3avy3UnknHX5IAovQ/exec) and try the Desert Exit Check with a sample trip.

1. Select **Create a Trip** and enter a nickname, trip name, destination and date.
2. In **Packing**, add **Tent pegs** as equipment. Enter **10** needed, then use **Edit packing** to record **10** brought.
3. Open **Exit check** and choose **Update quantities**. Enter **8** brought back and save. Look for **80%** and **2 still missing**.
4. In **Cleanup**, mark all four sample tasks done. Return to **Exit check** and see how the two missing pegs still prevent completion.
5. Update the number brought back to **10**, select **Complete trip** and review the **Summary**.

## The problem

When families and friends camp in Al Dhafra, they often split gear across several cars. A checkmark beside “tent pegs” tells the group someone packed them. It says nothing about how many came back. And when everyone shares supplies, who takes the empty packaging home?

## How Makhyam works

Campers assign gear, supplies and cleanup tasks to members. Before leaving, they open the **Desert Exit Check** to compare what they packed with what they recovered or used.

- **Equipment.** If the group brings ten pegs and recovers eight, Makhyam flags two as missing.
- **Consumables.** If the group packs four drinks and consumes three, it still needs to account for one. Collecting the empty containers remains a separate cleanup task.
- **Cleanup.** The organizer can close the trip once the group has recorded at least one packed item, accounted for every packed item and completed all cleanup tasks.

The summary reflects members’ entries. Makhyam does not independently verify campsite conditions or send environmental observations to authorities.

## What we learned from user testing

Two potential campers tested the same trip in different roles.

| Role | Feedback | Design decision |
| --- | --- | --- |
| Organizer | Found the destination and quantity labels confusing and asked who could access the trip. | We clarified the labels and kept shared editing for trusted groups. Organizers can change the code and remove members. |
| Member | Joined the trip and managed her assignments with minimal guidance. | We kept joining simple. Members enter a nickname and the invitation code. |

## Changes since Milestone 3

On 18 December we added the demo video and live app links, wrote the five-step walkthrough and documented both usability sessions and the pilot plan.

Earlier updates on 14 December clarified packing quantities, simplified joining, added saved trips and organizer controls, and fixed punctuation and empty progress displays.

## Pilot plan for Al Dhafra

- **Roles.** The pilot plan assigns app maintenance and organizer support to Team MarBle. Each organizer manages membership, assigns a final campsite sweep and closes the trip.
- **Costs.** Google Apps Script and a private Google Sheet handle hosting and storage within existing account quotas. The pilot requires staff time and mobile data. Campers need a connection to save shared changes.
- **Evaluation.** Compare missing items at the first exit check and at departure. Ask campers what they found during the final sweep and track unfinished trips. These counts measure equipment recovery and task completion. They do not measure waste prevented.

## Joining a trip
Create a Trip, then share the invitation code privately. Friends choose Join a Trip and enter their name and the code for immediate access. Each new or regenerated code has six characters. Existing long codes remain valid. Organizers can change a code to invalidate previously shared invitations. Existing pending requests need to rejoin with a valid code.

## My Trips
Saved trips are local to a browser profile. My Trips lets you reopen a saved trip, forget its local entry, or go home to create or join another. Anyone using the profile can open saved trips. Before changing devices or clearing site data, open the trip and choose My Trips → Settings → Show my recovery key. On the other device choose My Trips → Settings → Recover a trip. Keep this key private. It grants access as you.

## Permissions
Anyone who knows the current trip code can join and edit an active trip. Only organizers can change codes, remove members, complete trips and reopen them. Removal changes the invitation code and clears assignments for unique names. Revoked sessions cannot fetch or save new data. Refresh for shared edits. Concurrent saves to one item can overwrite each other.

## Deployment
Use both Code.gs and Index.html in the existing spreadsheet-bound Google Apps Script project. Preserve its DB property and deployment URL. Only run setup for a new spreadsheet. Keep Sheets private. In pre-role databases, the first listed member is treated as organizer and the backend adds access and memberId in free columns D and E of Members.

## Verification
Local browser checks at 375, 768 and 1366 pixels covered short and legacy codes, direct joins, personal key guidance, switching trips, recovery, organizer permissions, removal, code changes, packing, cleanup, reports and completion with simulated Google services.

## Assets
Both UAE photographs are embedded and credited on screen under the Unsplash License.
Liwa sunset by Sajimon Sahadevan https://unsplash.com/photos/6GFv3q2VuaU
Ras Al Khaimah campsite by sander traa https://unsplash.com/photos/6xf2arcfmU4
https://unsplash.com/license
The trip cover is illustrative and stays the same for all destinations. Manrope is optional. The interface uses English.
