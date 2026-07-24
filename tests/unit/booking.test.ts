import { describe, expect, it } from 'vitest'
import { canAssignDriver } from '@/utils/booking'

describe('canAssignDriver', () => {
  it('allows confirmed bookings to be assigned', () => {
    expect(canAssignDriver('confirmed')).toBe(true)
  })
})
