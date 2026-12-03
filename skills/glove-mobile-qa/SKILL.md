---
name: glove-mobile-qa
description: Install an owner-selected Android APK, launch the configured app and test it on an authorized phone or emulator using Glove MCP. Use screenshots, bounded gestures and Back to verify mobile flows and collect evidence. Use the iPhone checklist for manual Safari or hardware verification.
license: MIT
---

# Glove mobile QA

## Set up the run

1. Record the app build, feature under test, starting screen, and expected result. Use an emulator or test account when the flow could expose personal data.
2. Select one authorized Android device in Glove. Connect it by approved USB debugging, wireless debugging or local emulator transport. Record the transport. A USB reverse tunnel can verify the app protocol, while local Wi-Fi reachability needs a separate check.
3. In **Developer → MCP testing**, choose the device. Enable input for navigation, choose the known test APK for installation, or enter the application ID for launch as the test requires. Copy the configuration and restart the client's Glove MCP server. The optional controls start off.
4. Discover tools and call `android_list_devices`. Confirm the expected device, then coordinate with its owner before interacting. When installation is requested and available, call `android_install_apk {}` and record the returned digest. If the APK changed, have the owner select the intended build again.
5. Call `android_launch_app {}` for the configured app. With screenshot-only access, have the owner launch the test app. Inspect the initial screenshot to confirm the app and starting state before acting.

## Run a mobile flow

1. Call `android_screenshot` and inspect the image at its original pixel dimensions. Identify the intended control from the current screen.
2. Perform one action. Use `android_tap` for a visible control, `android_swipe` for a bounded scroll, or `android_back` to check navigation. Tap and swipe require a fresh capture. Map coordinates to the original screenshot if the client resized the preview.
3. Capture the result before choosing another action. For a loading state, wait for the expected screen with a short deadline. If it remains loading, record the state and the elapsed time.
4. Check the main workflow, Back or cancel, and a relevant recovery case such as a lost connection or invalid input. Use the project's expected behavior to decide whether content, scroll position, and saved state should survive navigation.
5. Inspect critical screenshots for clipped text, controls hidden by system bars or the keyboard, unreadable contrast, and layouts that cannot scroll. Check orientation changes when the app supports them.
6. When a flow creates or transfers a file, open the saved file and confirm its content. For an exact transfer, compare byte count and SHA-256 on both ends.

If the device disconnects or shows a sensitive prompt, pause the flow and ask the owner to restore the intended test state. Keep screenshots with private information out of shared reports.

## Test iPhone flows

Use a physical iPhone or an available iOS simulator with the project's usual test tools. Glove's Windows iPhone view is for observing screen video. Use the iPhone itself to interact. For Glove screen sharing, verify Safari's capture support, the downloaded certificate fingerprint, the sharing prompt, live video, and stopping the session. For file sharing, send and open a disposable file in both directions.

Record iPhone evidence separately. A Windows browser preview can verify page layout, and a loopback test can verify the transfer or signaling service. Physical Wi-Fi pairing and Safari screen capture require evidence from the corresponding phone.

## Report evidence

For each case record the build, device model and OS, transport, steps, expected result, observed result, and evidence path. Mark the case **pass**, **fail**, or **blocked**. Inspect the screenshot or output file before marking it passed. Save only the evidence needed to reproduce the result.

For a Glove Companion smoke test, install the approved companion, open it, and verify that **Connect to Windows** appears. Tap **Enter pairing details**, verify the dialog, then use Back to return to onboarding. On a larger campaign, also cover rotation, a cancelled action, permission denial, and the named feature's saved output. Record an app launch separately from a completed workflow.
