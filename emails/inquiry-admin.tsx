import { Section, Text } from "@react-email/components";
import { EmailLayout, DetailRow, brand, h1, p } from "@/emails/shared";

export type InquiryEmailData = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

export function InquiryAdminEmail(data: InquiryEmailData) {
  return (
    <EmailLayout preview={`New enquiry from ${data.name}`}>
      <Text style={h1}>New website enquiry</Text>

      <Section
        style={{
          backgroundColor: brand.stone,
          padding: "20px 24px",
          margin: "8px 0 20px",
        }}
      >
        <DetailRow label="From" value={data.name} />
        <DetailRow label="Email" value={data.email} />
        {data.phone ? <DetailRow label="Phone" value={data.phone} /> : null}
        {data.subject ? <DetailRow label="Subject" value={data.subject} /> : null}
      </Section>

      <Text style={{ ...p, margin: "0 0 4px", fontWeight: 600 }}>Message</Text>
      <Text
        style={{
          ...p,
          borderLeft: `3px solid ${brand.brass}`,
          paddingLeft: "12px",
          color: brand.muted,
          whiteSpace: "pre-line",
        }}
      >
        {data.message}
      </Text>

      <Text style={{ ...p, margin: 0 }}>Reply directly to {data.email}.</Text>
    </EmailLayout>
  );
}

export default InquiryAdminEmail;
