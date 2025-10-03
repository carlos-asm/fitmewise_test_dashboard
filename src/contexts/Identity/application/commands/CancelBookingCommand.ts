export class CancelBookingCommand {
  constructor(public bookingId: string, public userId: string) {}
}
