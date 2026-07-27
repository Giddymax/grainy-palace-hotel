import { Section, Text } from "@react-email/components";
import { EmailLayout, DetailRow, brand, h1, p } from "@/emails/shared";
import type { BookingEmailData } from "@/emails/booking-guest";

export function BookingAdminEmail(data: BookingEmailData) {
  return (
    <EmailLayout preview={`New booking request — ${data.roomName}`}>
      <Text style={h1}>New booking request</Text>
      <Text style={p}>A guest has requested to book through the website.</Text>

      <Section
        style={{
          backgroundColor: brand.stone,
          padding: "20px 24px",
          margin: "8px 0 20px",
        }}
      >
        <DetailRow label="Guest" value={data.guestName} />
        <DetailRow label="Email" value={data.guestEmail} />
        <DetailRow label="Phone" value={data.guestPhone} />
        <DetailRow label="Room" value={data.roomName} />
        <DetailRow label="Check in" value={data.checkIn} />
        <DetailRow label="Check out" value={data.checkOut} />
        <DetailRow
          label="Stay"
          value={`${data.nights} night(s) · ${data.guests} guest(s)`}
        />
        <Text style={{ ...p, margin: 0 }}>
          <strong>Estimated total: {data.total}</strong>
        </Text>
      </Section>

      {data.message ? (
        <>
          <Text style={{ ...p, margin: "0 0 4px", fontWeight: 600 }}>
            Guest note
          </Text>
          <Text
            style={{
              ...p,
              borderLeft: `3px solid ${brand.brass}`,
              paddingLeft: "12px",
              color: brand.muted,
            }}
          >
            {data.message}
          </Text>
        </>
      ) : null}

      <Text style={{ ...p, margin: 0 }}>
        Confirm or manage this in the admin console under Bookings.
      </Text>
    </EmailLayout>
  );
}

export default BookingAdminEmail;
