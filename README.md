# Makhyam | مخيم
## Deploy
1. Create a blank private Google Sheet. Open Extensions > Apps Script.
2. Replace Code.gs with the supplied Code.gs. Add an HTML file named Index and paste Index.html. The manifest is optional; use V8 runtime.
3. Select setup in the editor and Run. Authorize spreadsheet access. Five tabs are initialized automatically.
4. Deploy > New deployment > Web app. Execute as Me; access Anyone (if your Google account permits). Deploy and copy the web app URL. Keep the spreadsheet private.
5. Open the URL, create a trip, share its invitation code privately with a second tester. Refresh group to retrieve changes. After code edits, deploy a new version via Manage deployments.
## Test
Create and join from two separate browser profiles; add template; assign equipment; save packed/recovered counts; verify missing quantities; complete cleanup; record an observation; verify closure is blocked until all packed units are accounted for and tasks completed; reopen. Test invalid codes and quantities. Record actual outcomes, not assumed success.
## Limitations
English UI with Arabic branding; no automatic translation. Group members have equal editing privileges, invitation codes are bearer secrets, no account recovery or individual access revocation. Updates are manual refresh; concurrent edits to the same record may overwrite each other. Reports are private, not transmitted to authorities. No GPS, public map, photo upload, offline sync, or independent impact verification. Google quotas and account deployment settings apply. Do not use sensitive personal data. Source syntax checked locally; live Apps Script deployment and multi-user tests remain required.
