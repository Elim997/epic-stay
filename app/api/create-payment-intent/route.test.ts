import { beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({
    currentUser: vi.fn(),
    roomFindUnique: vi.fn(),
    bookingFindFirst: vi.fn(),
    bookingFindUnique: vi.fn(),
    bookingCreate: vi.fn(),
    piCreate: vi.fn(),
}))

vi.mock('@clerk/nextjs', () => ({ currentUser: mocks.currentUser }))

vi.mock('@/lib/prismadb', () => ({
    default: {
        room: { findUnique: mocks.roomFindUnique },
        booking: {
            findFirst: mocks.bookingFindFirst,
            findUnique: mocks.bookingFindUnique,
            create: mocks.bookingCreate,
        },
    },
}))

vi.mock('stripe', () => ({
    default: class {
        paymentIntents = { create: mocks.piCreate }
    },
}))

import { POST } from './route'

const room = {
    id: 'room1',
    hotelId: 'hotel1',
    roomPrice: 100,
    breakFastPrice: 10,
    Hotel: { userId: 'owner1' },
}

function request(booking: Record<string, unknown>) {
    return new Request('http://localhost/api/create-payment-intent', {
        method: 'POST',
        body: JSON.stringify({ booking }),
    })
}

const validBooking = {
    roomId: 'room1',
    hotelId: 'hotel1',
    startDate: '2030-01-10',
    endDate: '2030-01-13',
}

beforeEach(() => {
    vi.clearAllMocks()
    mocks.currentUser.mockResolvedValue({
        id: 'user1',
        firstName: 'Test',
        primaryEmailAddressId: 'e1',
        emailAddresses: [{ id: 'e1', emailAddress: 'test@example.com' }],
    })
    mocks.roomFindUnique.mockResolvedValue(room)
    mocks.bookingFindFirst.mockResolvedValue(null)
    mocks.piCreate.mockResolvedValue({ id: 'pi_1' })
})

describe('POST /api/create-payment-intent — availability', () => {
    it('returns 409 when a paid booking overlaps the requested dates', async () => {
        mocks.bookingFindFirst.mockResolvedValue({ id: 'existing' })

        const res = await POST(request(validBooking))

        expect(res.status).toBe(409)
        expect(mocks.piCreate).not.toHaveBeenCalled()
        expect(mocks.bookingCreate).not.toHaveBeenCalled()
    })

    it('queries only paid bookings with strict overlap bounds, so back-to-back stays are allowed', async () => {
        await POST(request(validBooking))

        const { where } = mocks.bookingFindFirst.mock.calls[0][0]
        expect(where.roomId).toBe('room1')
        expect(where.paymentStatus).toBe(true)
        // existing.start < new.end AND existing.end > new.start (strict, so a stay
        // ending the day another starts does not count as an overlap)
        expect(where.startDate).toEqual({ lt: new Date('2030-01-13') })
        expect(where.endDate).toEqual({ gt: new Date('2030-01-10') })
    })

    it('creates the booking and payment intent when the room is free', async () => {
        const res = await POST(request(validBooking))

        expect(res.status).toBe(200)
        expect(mocks.bookingCreate).toHaveBeenCalledOnce()
    })
})

describe('POST /api/create-payment-intent — date validation and pricing', () => {
    it.each([
        ['null start date', { startDate: null }],
        ['null end date', { endDate: null }],
        ['unparseable date', { startDate: 'not-a-date' }],
        ['end before start', { startDate: '2030-01-13', endDate: '2030-01-10' }],
        ['zero-night stay', { startDate: '2030-01-10', endDate: '2030-01-10' }],
    ])('rejects %s with 400', async (_name, override) => {
        const res = await POST(request({ ...validBooking, ...override }))

        expect(res.status).toBe(400)
        expect(mocks.piCreate).not.toHaveBeenCalled()
    })

    it('computes the total server-side, ignoring any client-supplied price', async () => {
        await POST(request({ ...validBooking, totalPrice: 1, breakfastIncluded: true }))

        // 3 nights x (100 room + 10 breakfast) = 330 dollars = 33000 cents
        expect(mocks.piCreate).toHaveBeenCalledWith(
            expect.objectContaining({ amount: 33000, currency: 'usd' })
        )
    })

    it('excludes breakfast from the total when not requested', async () => {
        await POST(request(validBooking))

        expect(mocks.piCreate).toHaveBeenCalledWith(
            expect.objectContaining({ amount: 30000 })
        )
    })
})

describe('POST /api/create-payment-intent — auth', () => {
    it('returns 401 when there is no signed-in user', async () => {
        mocks.currentUser.mockResolvedValue(null)

        const res = await POST(request(validBooking))

        expect(res.status).toBe(401)
    })
})
