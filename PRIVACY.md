# TailWag Studio privacy policy

Last updated: 13 December 2026

This policy covers the TailWag Studio desktop app for Windows and macOS (published by BoxerDawg 3D, GitHub user `everyday3d`).

**In short:** TailWag works on your own computer. It has no accounts, no ads and no tracking or analytics. BoxerDawg 3D does not receive, collect or sell your photos or any other data from the app.

## Your photos

Photos are processed on your computer. This includes finding the subject to cut out, which uses a model that ships with the app. TailWag never uploads your photos.

A photo is written to your disk only when you save or export:

- **Project files (`.tailwag`)** contain your photo. If you cropped it or painted a focus area, they also contain the original, uncropped photo.
- **Exports** (3MF, STL, ZIP and images) are made from your photo, and some include a preview picture of it.
- **Send to slicer** writes a copy of the 3MF to a `TailWag Exports` folder in your computer's temporary folder. Copies older than 7 days are removed the next time you use Send to slicer. Your slicer is a separate program with its own privacy policy.

Think about this before sharing a project or export with someone else.

## What TailWag keeps on your computer

- Your filament library, imported filament lists and app settings.
- The location and name of the last project you opened or saved.
- The locations of your slicer programs.
- A technical log, `tailwag-startup.log`, in your temporary folder. It records start-up steps and errors, and can include folder paths (which may contain your computer user name).

None of this is sent anywhere.

## Network connections

TailWag itself connects to the network in two cases.

### Update check

When the app starts, at most once a day, it asks GitHub (`api.github.com`) for the latest TailWag release. The request includes the app's name and version. As with any web request, GitHub sees your IP address ([GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)). No photos or settings are sent.

This check is **on by default**. You can turn it off in the About window (click the version number).

### Home Assistant (optional)

If you choose to read your AMS slots from Home Assistant, you type in your Home Assistant address and a long-lived access token.

- Nothing happens until you click the button to read the slots.
- The token is sent only to the address you typed, to read Home Assistant's list of states. TailWag uses only the AMS tray entries and adds them to your filament library.
- The token is **not saved**. It stays in memory until you close the app, and is never sent to BoxerDawg 3D or anyone else.
- If your address starts with `http://`, the token travels **unencrypted** over your network. Use an `https://` address if you can.
- You can cancel a token at any time in your Home Assistant profile.

### Links

Buttons that open a web page (release notes, slicer downloads) open it in your browser, where that site's privacy policy applies.

## Sharing spools with Paws and Pennies (optional)

This is **off** unless you turn it on. When on, TailWag and Paws and Pennies keep a shared list of the spools you own in a file on the same computer (`BoxerDawg 3D\shared-spools.json` in your app data folder). It holds spool details such as brand, name, material, colour, TD and stock, and whatever Paws and Pennies records about them. It stays on your computer. Turn the option off to stop sharing; delete the file to remove the list.

## Other things you choose to do

- **Copy debug info** puts technical details on your clipboard. It does not include photos, file paths, user names or access tokens, and you can preview it. It is shared only if you paste it somewhere.
- **Fonts on this computer** lists your installed fonts so you can pick one. The list is not sent anywhere.
- **The included MCP server** (for developers) runs only if you set it up. It runs on your computer and writes files where it is asked to. Whatever AI tool you connect to it has its own privacy policy.
- **Bug reports** you post on GitHub are public.

## Deleting your data

- Delete project files and exports the same way you delete any file.
- Uninstalling does not remove app settings. To remove them, close TailWag and delete `%APPDATA%\tailwag` (Windows) or `~/Library/Application Support/tailwag` (macOS).
- You can also delete `tailwag-startup.log` and the `TailWag Exports` folder from your temporary folder, and the `BoxerDawg 3D` folder if you turned on spool sharing and no longer use it.

## Changes and contact

Changes to this policy are published in this file, with a new date above. Its history is visible on GitHub.

Questions: [open an issue](https://github.com/everyday3d/tailwag/issues). Please don't include personal information, tokens or passwords.
