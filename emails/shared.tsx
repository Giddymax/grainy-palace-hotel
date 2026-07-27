import {
  Body,
  Container,
  Head,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

export const brand = {
  ink: "#17140f",
  paper: "#f7f4ee",
  stone: "#e7e1d6",
  line: "#ded6c7",
  muted: "#6b6559",
  accent: "#1e4d3b",
  brass: "#b0863a",
};

const main = {
  backgroundColor: brand.stone,
  fontFamily:
    "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  padding: "24px 0",
};

const container = {
  backgroundColor: brand.paper,
  margin: "0 auto",
  maxWidth: "560px",
  border: `1px solid ${brand.line}`,
};

const header = {
  backgroundColor: brand.ink,
  padding: "28px 32px",
};

/** Shared branded wrapper for every transactional email. */
export function EmailLayout({
  preview,
  children,
}: {
  preview: string;
  children: React.ReactNode;
}) {
  return (
    <Html>
      <Head />
      <Preview>{preview}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={header}>
            <Text
              style={{
                color: brand.paper,
                fontSize: "20px",
                fontWeight: 700,
                margin: 0,
              }}
            >
              Grainy Palace Hotel
            </Text>
            <Text
              style={{
                color: brand.brass,
                fontSize: "11px",
                letterSpacing: "3px",
                textTransform: "uppercase",
                margin: "4px 0 0",
              }}
            >
              Accra · Ghana
            </Text>
          </Section>
          <Section style={{ padding: "32px" }}>{children}</Section>
          <Hr style={{ borderColor: brand.line, margin: 0 }} />
          <Section style={{ padding: "20px 32px" }}>
            <Text style={{ color: brand.muted, fontSize: "12px", margin: 0 }}>
              Grainy Palace Hotel · 12 Nortei Ababio Loop, Airport Residential,
              Accra · +233 30 274 8800
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

export const h1 = {
  color: brand.ink,
  fontSize: "22px",
  fontWeight: 700,
  margin: "0 0 8px",
};

export const p = {
  color: brand.ink,
  fontSize: "15px",
  lineHeight: "24px",
  margin: "0 0 16px",
};

export const label = {
  color: brand.muted,
  fontSize: "11px",
  letterSpacing: "1px",
  textTransform: "uppercase" as const,
  margin: "0 0 2px",
};

export const value = {
  color: brand.ink,
  fontSize: "15px",
  fontWeight: 600,
  margin: "0 0 14px",
};

export function DetailRow({ label: l, value: v }: { label: string; value: string }) {
  return (
    <>
      <Text style={label}>{l}</Text>
      <Text style={value}>{v}</Text>
    </>
  );
}
