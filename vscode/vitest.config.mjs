// Test config for `npm test`. A plain object is a valid vitest config.
//
// The one thing it adds: "vscode" is not a real package outside the editor,
// so it is aliased to a small hand-written mock (src/test/vscodeMock.ts).

import { fileURLToPath } from "node:url";

export default {
  resolve: {
    alias: {
      vscode: fileURLToPath(new URL("./src/test/vscodeMock.ts", import.meta.url)),
    },
  },
  test: {
    include: ["src/**/*.test.ts"],
  },
};
