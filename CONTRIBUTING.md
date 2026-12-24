# Contributing to Sarvam Code

Thanks for contributing!

## Local Setup
1. Install **JDK 21**, **Go 1.26.12+**, **Android SDK Platform 37.2**, **Build-Tools 37.0.0**, and **NDK 27.1.12297006**.
2. Clone the repository and build the debug APK:
   ```bash
   chmod +x gradlew
   ./gradlew :app:assembleDebug -PappId=ai.sarvamc -PappName="Sarvam Code"
   ```

## Pull Requests
- Keep changes focused and well-scoped.
- Ensure `:app:assembleDebug` succeeds locally before submitting.
- Update `README.md` if you add or change user-facing Sarvam models or MCP tools.
- Never commit API keys, keystores (`*.jks`), or built APKs to git history (publish APKs through GitHub Releases).
