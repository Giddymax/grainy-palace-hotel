import { Section, Text } from "@react-email/components";
import { EmailLayout, DetailRow, brand, h1, p } from "@/emails/shared";

export type BookingEmailData = {
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  total: string;
  message: string;
};

export function BookingGuestEmail(data: BookingEmailData) {
  return (
    <EmailLayout preview={`We've received your request to stay at Grainy Palace`}>
      <Text style={h1}>Thank you, {data.guestName.split(" ")[0]}</Text>
      <Text style={p}>
        We&apos;ve received your reservation request and our reception team is
        confirming availability now. You&apos;ll get a second email shortly to
        finalise your stay — no payment is needed yet.
      </Text>

      <Section
        style={{
          backgroundColor: brand.stone,
          padding: "20px 24px",
          margin: "8px 0 20px",
        }}
      >
        <DetailRow label="Room" value={data.roomName} />
        <DetailRow label="Check in" value={data.checkIn} />
        <DetailRow label="Check out" value={data.checkOut} />
        <DetailRow
          label="Stay"
          value={`${data.nights} night(s) · ${data.guests} guest(s)`}
        />
        <Text style={{ ...p, margin: 0 }}>
          <strong>Estimated total: {data.total}</strong> (incl. breakfast)
        </Text>
      </Section>

      <Text style={p}>
        If anything needs changing, just reply to this email or call us on +233
        30 274 8800. We look forward to welcoming you. Akwaaba.
      </Text>
    </EmailLayout>
  );
}

export default BookingGuestEmail;
