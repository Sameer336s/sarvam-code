# Security Policy

## Reporting a vulnerability

Please do not publish API keys, signing credentials, private project files, or exploitable details in a public issue. Contact the repository maintainer privately through GitHub's security reporting feature when it is enabled, or request a private contact route in an issue without including the vulnerability details.

## API keys

- Use your own Sarvam API key and enter it in the app's provider settings.
- Never commit API keys, add them to screenshots or recordings, or paste them into public issue comments.
- Treat a key stored on the device as a secret. Anyone with sufficient access to an unlocked or compromised device may be able to access local app data.
- Revoke and replace any key that was accidentally exposed.
- Sarvam Code sends requests to Sarvam services when a feature is used; a local key does not mean requests remain on-device.

## Android release signing

Release signing credentials must not be committed to this repository. Configure them through protected CI secrets or local Gradle properties/environment variables:

- `RELEASE_STORE_FILE`
- `RELEASE_STORE_PASSWORD`
- `RELEASE_KEY_ALIAS`
- `RELEASE_KEY_PASSWORD`

The release build remains unsigned when these values are not configured. Keep the keystore outside the repository and restrict access to it. If a keystore or password was previously used outside a trusted environment, assess whether the signing identity must be rotated. Changing this Gradle file does not erase credentials from Git history or revoke an already distributed signing key.

## Safe demo recording

Before recording or publishing a demo, hide API keys, account identifiers, personal files, notifications, and any private project data.
