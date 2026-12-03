# Android developer testing with Glove MCP

Glove lets a local MCP client inspect a connected Android screen. The device owner can also allow navigation, installation of one APK, and launch of one Android app. The server uses the same local ADB connection as Glove. A USB debugging connection approved on the phone, a paired wireless device, and a local emulator are supported.

The Windows installer and portable app include the runtime for the local MCP server. Their copied configuration uses the full path to `Glove.exe`, the packaged `resources/mcp/main.mjs` entry point, and the server-specific environment setting `ELECTRON_RUN_AS_NODE=1`. Keep that setting in the copied server entry so the regular desktop shortcut continues to open the app. A source checkout uses Node.js 24 or newer and `src/mcp/main.mjs`.

## Copy configuration from Glove

1. In Glove, open **Developer → MCP testing** and select **Refresh devices**.
2. Choose the connected Android device and either **Codex · TOML** or **Claude Code · JSON**.
3. Leave the optional controls empty for screenshots only. Enable input for taps, swipes and Back. Enable installation to choose one APK when copying. Enter an application ID such as `com.glove.companion` to allow app launch.
4. Select **Copy MCP configuration**. Merge the copied server entry into `~/.codex/config.toml` for Codex or your project's `.mcp.json` for Claude Code. Start a new client session.

Each capability is independent. To change a capability or use a rebuilt APK, copy the configuration again and restart the client's MCP server. Keep the configuration local because it identifies your ADB executable, device and selected build.

The mobile QA skill describes how to inspect the device, navigate with bounded gestures, and report the observed result. Find it at `resources/glove-mobile-qa/SKILL.md` in the portable build. [Glove mobile QA skill in the repository](../skills/glove-mobile-qa/SKILL.md).

## Choose a device

1. In Glove, choose the folder containing the official `adb.exe` and `scrcpy.exe` tools.
2. Connect and authorize the phone over USB, or pair an Android 11+ phone through **Wireless debugging → Pair device with QR code**. Refresh the device list in Glove.
3. Set `--adb` to the absolute path of that `adb.exe`. You can omit `--device` for discovery and call `android_list_devices` to see the authorized devices. You can also find the serial with `adb devices -l` using the same executable.
4. Add `--device` with the exact serial shown by ADB, then restart the MCP client session. A Wi-Fi serial can be an IP and port or an ADB mDNS name.
5. For navigation, add `--allow-input` to the client configuration and restart its MCP session.

The server handles one device operation at a time. Capture a fresh screenshot before each tap or swipe, and check the resulting screen before proceeding. Screenshot coordinates are pixels in the original image, measured from the top left. Tool results send screenshots to the requesting MCP client, which may pass them to its configured model provider. Keep your test app visible when sharing a screen.

## Codex

For the packaged app, copy the TOML configuration from Glove. To register a source checkout instead, run this command in PowerShell with your own paths and device serial.

```powershell
codex mcp add glove -- node 'C:\Glove\src\mcp\main.mjs' --adb 'C:\Android\platform-tools\adb.exe' --device '192.168.1.25:37123'
codex mcp list
```

The `codex mcp add` syntax was checked against the installed CLI help. Reopen your session after adding Glove.

## Claude Code

For the packaged app, copy Glove’s JSON configuration. For a source checkout, run the following commands.

```powershell
claude mcp add --transport stdio glove -- node 'C:\Glove\src\mcp\main.mjs' --adb 'C:\Android\platform-tools\adb.exe' --device '192.168.1.25:37123'
claude mcp get glove
```

Claude Code also shows server status through `/mcp`. See the [Claude Code MCP guide](https://code.claude.com/docs/en/mcp#option-3-add-a-local-stdio-server).

## VS Code and other clients

For VS Code, copy the packaged JSON profile's `glove` object under `servers` in your workspace `.vscode/mcp.json`, preserving its `command`, `args` and `env`. Set `type` to `stdio` and start the server from the MCP server controls. The following example uses a source checkout.

```json
{
  "servers": {
    "glove": {
      "type": "stdio",
      "command": "node",
      "args": [
        "C:/Glove/src/mcp/main.mjs",
        "--adb", "C:/Android/platform-tools/adb.exe",
        "--device", "192.168.1.25:37123"
      ]
    }
  }
}
```

Other local clients can use the same command, argument array and server environment in their stdio configuration. For source checkouts, supply the full path to `node.exe` if the client cannot find it. [VS Code MCP setup guide](https://code.visualstudio.com/docs/agent-customization/mcp-servers)

## Tools

- `android_list_devices {}` returns authorized devices. When `--device` is set, the result includes only the selected serial.
- `android_screenshot {}` returns a PNG from the selected device. Available with `--device`.
- `android_tap {x, y}` taps a pixel in the latest screenshot. Available with `--allow-input`.
- `android_swipe {x1, y1, x2, y2, durationMs?}` swipes between two screenshot pixels. Duration is 100 to 1,500 ms, with a default of 300 ms. Available with `--allow-input`.
- `android_back {}` presses Android Back. Available with `--allow-input`.
- `android_install_apk {}` installs or updates the selected APK for the current Android user. Configure `--install-apk` with an absolute path and `--apk-sha256` with its SHA-256 digest. Glove verifies a private copy of the file before passing it to Android. The maximum file size is 512 MiB. Android enforces package signatures, version rules and device policy. Split APK sets and app bundles require a separately built standalone APK.
- `android_launch_app {}` opens the main launcher for the application ID in `--launch-package` on the selected device. This also works with a previously installed app. Check the next screenshot to confirm the expected screen.

When configuring a client manually, supply each option and value as separate arguments. Calculate the digest in PowerShell using `Get-FileHash -Algorithm SHA256 -LiteralPath 'C:\Builds\my-app.apk'`. Example additions to the argument array:

```json
["--allow-input", "--install-apk", "C:/Builds/my-app.apk", "--apk-sha256", "<64 hexadecimal characters>", "--launch-package", "com.example.myapp"]
```

For a complete device test, call `android_list_devices`, `android_install_apk`, `android_launch_app`, and `android_screenshot` in that order. Inspect the original PNG, tap a visible control, capture and inspect the result, then exercise Back or a recovery case. Record the build digest, device model, transport and observed outcome. If Android asks for a sensitive permission, the device owner handles that prompt.

Tap and swipe require a screenshot captured within the previous 30 seconds. Capture again after each gesture to check the new state before sending another.

The client launches Glove as a local process and exchanges MCP messages through standard input and output. Glove sends ADB commands to the local server at `127.0.0.1:5037`. If you already run an isolated ADB server on another loopback port for testing, pass `--adb-port` with that port number. The tools operate on authorized Android devices. iPhone file sharing and screen viewing are available through the desktop app.

## Check the connection

Start with `android_list_devices` and confirm your selected serial appears. Then capture a screenshot and check that it shows the expected test app. If the list is empty, verify the phone is connected and authorized in Glove, or check whether the device serial changed after reconnecting.

Run the subprocess tests with `node --test test/mcp.test.mjs`. They exercise real stdio messages against a fixture Android runner. An additional check used the official MCP TypeScript SDK 1.32.2 with the Glove server and an authorized Android API 36 emulator. The client listed the emulator, captured a 1080 × 2400 PNG, tapped the fixture app and captured its visible count changing from 0 to 1. Physical phone pairing still needs a handset acceptance run.
