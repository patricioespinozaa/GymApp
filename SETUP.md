# Setup of the new repository

For the first pull request. Delete this file when you finish.

1. Create the app with `npx create-expo-app@latest`, move it to the root of the
   repository and run `npm run reset-project` to remove the example screens.
2. Copy this kit over it, without this file. Keep the `AGENTS.md` that Expo creates:
   `CLAUDE.md` imports it.
3. Install the tools:

   ```bash
   # Versions for Expo SDK 58. With another SDK, use the matching ones.
   npm install --save-dev jest-expo@~58.0.18 jest@^30 @types/jest@^30 @testing-library/react-native eslint@^9 eslint-config-expo@~58.0.4 dependency-cruiser
   npm pkg set scripts.typecheck="tsc --noEmit" scripts.arch="depcruise src" scripts.test="jest" jest.preset=jest-expo
   ```

4. Add `"types": ["jest"]` to `compilerOptions` in `tsconfig.json`.
5. Replace `{{APP}}`, `{{REPO}}` and `{{DATE}}`: `grep -rn "{{" . --exclude-dir=node_modules`.
6. Create the labels `bug`, `enhancement` and `research` on GitHub.
7. Run every command listed in `CLAUDE.md` and open the pull request.
8. After its checks have run once, protect `main` in GitHub (Settings → Rules): require a
   pull request, resolved conversations, and the checks `Types`, `Lint`, `Architecture`,
   `Tests`, `Bundle`, `OpenSpec`, `PR script` and `PR rules`. The merge method is squash.

Tried on 2026-12-26 with Expo SDK 58, TypeScript 6.0, Jest 30, ESLint 9 and
dependency-cruiser 18.
