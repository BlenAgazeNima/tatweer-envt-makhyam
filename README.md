# Makhyam

**A shared packing list that checks what comes back.**

Team MarBle · Tatweer Hackathon · Environment track · Al Dhafra, UAE

## Try Makhyam

[**Watch the demo video (1:14)**](https://canva.link/lcxh03rj65zx8gj) · Follow a sample trip in a local walkthrough and see how the Desert Exit Check flags two missing tent pegs.

[Open the live demo](https://script.google.com/macros/s/AKfycbwlTzm5g08L89TPJfIdycWRiOj0f82BeEf8B_5TIMCZb5gejoi3B3avy3UnknHX5IAovQ/exec) and try the Desert Exit Check with a sample trip.

1. Select **Create a Trip** and enter a nickname, trip name, destination and date.
2. In **Packing**, add **Tent pegs** as equipment. Enter **10** needed, then use **Edit packing** to record **10** brought.
3. Open **Exit check** and choose **Update quantities**. Enter **8** brought back and save. Look for **80%** and **2 still missing**.
4. In **Cleanup**, mark all four sample tasks done. Return to **Exit check** and see how the two missing pegs still prevent completion.
5. Update the number brought back to **10**, select **Complete trip** and review the **Summary**.

## The problem

When friends and families camp in Al Dhafra, several people may bring equipment, share supplies and pack different cars for the journey home. A tick beside “tent pegs” tells everyone someone brought them. It cannot tell the last person leaving whether two are still in the sand. Packaging can also be overlooked when nobody knows who is taking it home.

## How Makhyam works

Campers join a shared trip without creating accounts. They assign equipment, supplies and cleanup tasks to members. At departure, the **Desert Exit Check** uses the same packing list to show what still needs attention.

- **Equipment** must come back. Ten pegs packed and eight returned leaves two to find.
- **Consumables** can be used or brought back. If four drinks were packed and three consumed, one still needs accounting for. Empty packaging still needs collecting.
- **Cleanup** is tracked separately. The organizer can finish only after the group has recorded at least one packed item, accounted for everything packed and completed every cleanup task.

The summary shows what members recorded. It cannot independently verify campsite conditions. Environmental observations stay with the trip and are never automatically sent to authorities.

## What we learned from two potential campers

Two people tried different roles on the same trip. These are team notes from a usability test, not a field trial.

| Role | What happened | Design decision |
| --- | --- | --- |
| Organizer | Found the destination wording and quantity labels confusing and raised concerns about who could access the trip. | We clarified the destination and explained the quantities. We kept shared editing for trusted groups. Organizers can rotate the invitation code and remove members. |
| Member | Joined the same trip, understood its purpose and managed her assigned responsibilities with minimal guidance. | We kept joining short. Members can participate with a nickname and the current invitation code. |

The member session showed that one person could use the shared plan with little help. We have no follow-up test showing whether the revised labels solved the organizer’s confusion. A useful next test is to ask campers to find the missing pegs without prompting and explain who can edit the trip.

## Changes since Milestone 3

- **18 December** — Added the live demo and five-step walkthrough above, documented both testing sessions and outlined how a pilot could work.

Earlier development on 14 December included clearer packing guidance, instant code joining, saved trips, organizer controls and fixes for punctuation and empty progress displays. See the [commit history](https://github.com/BlenAgazeNima/tatweer-envt-makhyam/commits/main/) for the timeline.

## Running a pilot in Al Dhafra

A family or group organizer could start with one trip and assign a final sweep for packaging and small equipment before vehicles leave. Team MarBle could maintain the deployment and handle support during a pilot. Each organizer manages their own members and closes the trip.

The current build uses Google Apps Script and a private Google Sheet. It requires no separate web server, paid map service or new hardware. A small pilot could run without additional hosting fees within the account’s existing quotas. Maintenance time, mobile data and any future capacity upgrades are costs to plan for. Campers need connectivity to save shared changes, so a remote campsite with poor coverage is a limitation.

To evaluate a pilot, compare outstanding item counts at the first exit check with the final count and ask members what they actually found. Record unfinished trips too. These would be measures of follow-through, not estimates of waste prevented.

## Camp together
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
