import { describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ findMany: vi.fn() }));

vi.mock("@/lib/prismadb", () => ({
  default: { booking: { findMany: mocks.findMany } },
}));

import { getBookings } from "./getBookings";

describe("getBookings (feeds the public hotel page)", () => {
  it("selects only the calendar fields and never personal data", async () => {
    mocks.findMany.mockResolvedValue([]);
    await getBookings("hotel1");
    const { select } = mocks.findMany.mock.calls[0][0];
    expect(Object.keys(select).sort()).toEqual([
      "endDate",
      "paymentStatus",
      "roomId",
      "startDate",
    ]);
  });
});
