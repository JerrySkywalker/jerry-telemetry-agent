import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";

describe("workstation colocated replay contract", () => {
  it("allows the packaged Gateway enough time to verify and start", async () => {
    const script = await readFile(
      new URL("../scripts/workstation/Test-ColocatedGatewayAgentIntegration.ps1", import.meta.url),
      "utf8"
    );

    expect(script).toContain("[int]$Attempts = 360");
  });
});
