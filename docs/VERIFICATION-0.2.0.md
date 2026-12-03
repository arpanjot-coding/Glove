# Glove 0.2.0 preview verification

3 December 2026 · Windows x64 · Samsung Galaxy A26 (SM-A266B), Android 17 · USB

**The Windows installer and portable build are ready for file review. This PC’s Windows App Control policy blocked both unsigned executables before startup.** The source checkout ran in Electron 45.6.0, and the signed Android companion ran on the Galaxy A26. A Windows release signed by a publisher trusted by the target machines still needs an install, launch, packaged MCP and uninstall test before public distribution.

## Windows distribution

| Review artifact | Contents |
| --- | --- |
| `Glove-Setup-0.2.0-x64.exe` | Per-user Windows x64 setup, 116,617,638 bytes. SHA-256 `3b2e263f22f8e1dc2e5baec1e59023a206d6e152885d455aae37c6820388ab78`. |
| `Glove-Portable-0.2.0-x64.zip` | Complete Windows app. Extract all files together. The package contains the app, MCP server, mobile QA skill and companion APK. |
| `Glove-Companion-0.2.0.apk` | Same preview-signed Android app embedded in both Windows distributions. SHA-256 `721f5b75391bb3f6e2d505911a1793ac1b3983a1e6d920ecccca0d872f4ff0cc`. |
| `Glove-Source-0.2.0.zip` | Source checkout with the tests, reproducible build instructions, website, 21 README editions and mobile QA skill. Signing keys are excluded. |

Windows identified both executables as version 0.2.0 and unsigned. Windows Code Integrity event 3077 recorded the desktop launch denial. The setup launch returned an Application Control block before writing a shortcut, app registration or installation directory. All 83 application files extracted from the installer matched the portable build byte for byte. The distributed renderer, app services, locale data, MCP modules, QA skill and companion APK were also checked against the checkout. The review ZIPs were read back file by file.

## Android testing with MCP

1. In Glove’s Developer workspace, choose the folder containing the official Windows ADB and scrcpy tools. Connect the test phone with a USB data cable and approve USB debugging on the phone.
2. Open **Developer → MCP testing**, refresh devices and select the phone. Choose the APK and application ID, enable the gestures needed for the test, and copy the client configuration.
3. Add the copied configuration to the local MCP client and start a new session. Use the bundled **Glove mobile QA** skill to inspect screenshots, perform an action and verify the resulting screen. The Windows configuration uses Glove’s bundled runtime. Source mode uses Node.js.

The source checkout’s real desktop interface switched among all 21 languages and generated a client configuration that the official MCP SDK 1.32.2 opened successfully. The discovery response included the selected phone, and the renderer recorded zero errors. The test intercepted the file picker and clipboard to select the known APK and read the generated configuration without changing the Windows clipboard.

Using the source server and protocol version 2025-11-25, the official SDK discovered the Galaxy A26, installed the approved APK, launched Glove Companion and captured a 1080 × 2340 screenshot. It swiped, tapped the pairing-details control, verified the dialog and used Back to return to onboarding. The APK digest matched the bundled file. The phone’s original language setting was restored, the companion closed, and Glove notification access remained off.

The device owner grants installation, launch and navigation separately. Installation pins one APK to its SHA-256 digest. Launch is limited to the configured application ID. Taps and swipes require a recent screenshot of the selected device. All four distributed MCP modules matched the tested source modules. The final packaged MCP process remains unverified on this PC because Windows blocked its host executable.

## Languages and website

The Windows app, Android companion, phone-browser pages, website landing pages and GitHub README support English, Arabic, Bengali, Brazilian Portuguese, Dutch, French, German, Hindi, Indonesian, Italian, Japanese, Korean, Polish, Russian, Simplified Chinese, Spanish, Swedish, Thai, Turkish, Ukrainian and Vietnamese. The installer and uninstaller contain 20 language tables. Setup uses English for Bengali. The four detailed website guides remain in English.

The Windows renderer passed 126 checks across six screens and 21 languages, including Arabic right-to-left layout, saved preferences and system-language fallback. All 8,500 translated desktop entries passed placeholder checks. On the physical Galaxy, all 21 locales displayed the expected onboarding heading and actions. Phone-browser tests covered file sharing and screen-sharing setup in every locale. Independent native-speaker review of the complete translations is outstanding.

All 21 landing pages have unique titles and descriptions, self-referencing canonical URLs, SoftwareApplication structured data and reciprocal language links that match the sitemap. All 25 public HTML pages passed three viewport checks. The link audit resolved 2,005 website references, including 141 fragments. The updated website and GitHub documentation are supplied locally for review. Search indexing, traffic and rankings can only be measured after publication.

The website includes a direct APK download on all 21 landing pages and the setup guide. All 22 links downloaded the exact Galaxy-tested APK in Chromium. The Android signing tool verified the preview signature using APK Signature Scheme v3, and the APK declares Android 11 as its minimum version. All 21 README editions and the Android companion README link to the same file.

## Security, power and remaining hardware checks

All 66 automated tests passed. The dependency audit reported zero known npm advisories across the locked dependency tree. Tests covered corrupt or changed APKs, stale device connections, bounded input, pairing revocation, cross-origin requests, interrupted transfers and session shutdown.

In a clean source-mode Windows profile with the Devices screen visible and no active sessions, four Glove processes used 0.1563 CPU-seconds over 50.17 seconds, after a 16-second settling period. This was 0.31% of one logical core in one sample. Battery runtime, watts under load and the signed release’s idle behavior remain unmeasured.

Physical iPhone screen playback, optical QR scanning, direct Wi-Fi pairing and live notification forwarding remain open hardware checks. The earlier 0.1.0 review records a direct phone-to-PC Wi-Fi reachability failure on this network. The 0.2.0 hardware results above use authorized USB.
