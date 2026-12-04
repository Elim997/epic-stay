import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  auth: vi.fn(),
  deleteUser: vi.fn(),
  hotelCount: vi.fn(),
  bookingCount: vi.fn(),
  bookingFindMany: vi.fn(),
  bookingDeleteMany: vi.fn(),
  bookingUpdateMany: vi.fn(),
  piCancel: vi.fn(),
}));

vi.mock("@clerk/nextjs", () => ({
  auth: mocks.auth,
  clerkClient: { users: { deleteUser: mocks.deleteUser } },
}));

vi.mock("@/lib/prismadb", () => ({
  default: {
    hotel: { count: mocks.hotelCount },
    booking: {
      count: mocks.bookingCount,
      findMany: mocks.bookingFindMany,
      deleteMany: mocks.bookingDeleteMany,
      updateMany: mocks.bookingUpdateMany,
    },
  },
}));

vi.mock("stripe", () => ({
  default: class {
    paymentIntents = { cancel: mocks.piCancel };
  },
}));

import { DELETE } from "./route";

beforeEach(() => {
  vi.clearAllMocks();
  mocks.auth.mockReturnValue({ userId: "user1" });
  mocks.hotelCount.mockResolvedValue(0);
  mocks.bookingCount.mockResolvedValue(0);
  mocks.bookingFindMany.mockResolvedValue([]);
  mocks.piCancel.mockResolvedValue({});
});

describe("DELETE /api/account", () => {
  it("returns 401 when signed out and touches nothing", async () => {
    mocks.auth.mockReturnValue({ userId: null });
    const res = await DELETE();
    expect(res.status).toBe(401);
    expect(mocks.deleteUser).not.toHaveBeenCalled();
    expect(mocks.bookingUpdateMany).not.toHaveBeenCalled();
  });

  it("refuses while the user still owns hotels", async () => {
    mocks.hotelCount.mockResolvedValue(1);
    const res = await DELETE();
    expect(res.status).toBe(409);
    expect(mocks.deleteUser).not.toHaveBeenCalled();
  });

  it("refuses while the user has upcoming paid stays", async () => {
    mocks.bookingCount.mockResolvedValue(2);
    const res = await DELETE();
    expect(res.status).toBe(409);
    expect(mocks.deleteUser).not.toHaveBeenCalled();
  });

  it("cancels open payment intents, de-identifies bookings, then deletes the account", async () => {
    mocks.bookingFindMany.mockResolvedValue([{ paymentIntentId: "pi_unpaid" }]);
    const res = await DELETE();
    expect(res.status).toBe(200);
    expect(mocks.piCancel).toHaveBeenCalledWith("pi_unpaid");
    expect(mocks.bookingDeleteMany).toHaveBeenCalledWith({
      where: { userId: "user1", paymentStatus: false },
    });
    const update = mocks.bookingUpdateMany.mock.calls[0][0];
    expect(update.where).toEqual({ userId: "user1" });
    expect(update.data.userName).toBe("Deleted user");
    expect(update.data.userEmail).toBe("");
    expect(update.data.userId).toMatch(/^deleted-/);
    expect(mocks.deleteUser).toHaveBeenCalledWith("user1");
  });

  it("still deletes when cancelling a payment intent fails", async () => {
    mocks.bookingFindMany.mockResolvedValue([{ paymentIntentId: "pi_old" }]);
    mocks.piCancel.mockRejectedValue(new Error("already cancelled"));
    const res = await DELETE();
    expect(res.status).toBe(200);
    expect(mocks.deleteUser).toHaveBeenCalledWith("user1");
  });
});
