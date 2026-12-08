import type { Metadata } from "next";

/**
 * How people agree to get texts from MoreBookedNow, for the toll-free
 * verification of its US number (Twilio asks for a page that shows the
 * opt-in). The owner's word, 8 December 2026: business owners reply to our
 * email and ask us to text them; only they are texted.
 */
export const metadata: Metadata = {
  title: "Text messages from MoreBookedNow: how you opt in",
  description: "How business owners agree to receive text messages from MoreBookedNow, and how to stop them.",
  robots: { index: false }
};

const box: React.CSSProperties = { border: "1px solid #e2e8f0", borderRadius: 10, padding: "14px 16px", background: "#f8fafc", margin: "10px 0" };

export default function SmsConsent() {
  return (
    <main style={{ maxWidth: 680, margin: "0 auto", padding: "32px 16px 64px", fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif", color: "#0f172a", lineHeight: 1.6, background: "#fff" }}>
      <h1 style={{ fontSize: 26, lineHeight: 1.25, margin: "0 0 8px" }}>Text messages from MoreBookedNow</h1>
      <p style={{ color: "#475569", margin: "0 0 24px" }}>MoreBookedNow builds websites for local service businesses (Petri Mátyás, sole proprietor, Budakeszi, Hungary).</p>

      <h2 style={{ fontSize: 19, margin: "24px 0 6px" }}>How you opt in</h2>
      <p>We only text business owners who ask us to. It happens like this:</p>
      <ol>
        <li>We email a business about a website preview we made for them.</li>
        <li>The owner replies to that email, asks us to text them, and gives their mobile number.</li>
        <li>Only then do we text that number, about their website and their request.</li>
      </ol>
      <p>We never buy or import phone numbers, and we never text anyone who has not asked us to.</p>

      <h2 style={{ fontSize: 19, margin: "24px 0 6px" }}>Example</h2>
      <div style={box}>
        <strong>Email reply from the business owner:</strong>
        <br />
        &ldquo;Looks great. I&rsquo;m on jobs all day, text me at (555) 010-0000 instead of email.&rdquo;
      </div>
      <div style={box}>
        <strong>Our first text to that number:</strong>
        <br />
        &ldquo;Hi Sam, it&rsquo;s Matt from MoreBookedNow, as you asked. Here&rsquo;s your site: demo.morebookednow.com/your-business. Want me to put it live? Reply STOP to opt out, HELP for help.&rdquo;
      </div>
      <p style={{ color: "#64748b", fontSize: 14 }}>Names and numbers in this example are made up.</p>

      <h2 style={{ fontSize: 19, margin: "24px 0 6px" }}>What we text, and how to stop</h2>
      <ul>
        <li>Only messages about your website and your request: a link to your site, questions about it, and setting it live.</li>
        <li>Message frequency varies, usually a few messages per conversation. Message and data rates may apply.</li>
        <li>Reply <strong>STOP</strong> at any time and we will not text you again. Reply <strong>HELP</strong> for help, or email morebookednow@gmail.com.</li>
        <li>We do not share or sell your number.</li>
      </ul>
    </main>
  );
}
