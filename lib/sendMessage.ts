export const EMAIL = "nicky.mosharaf@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/nicky-mosharaf/";
export const GITHUB = "https://github.com/nickym11111";

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

/**
 * Send a contact-form message. With NEXT_PUBLIC_FORMSPREE_ID set it posts to Formspree;
 * without it, it opens the visitor's mail app with the message filled in.
 * Returns "sent", "error", or "mailto" (handed off to the mail app).
 */
export async function sendMessage(data: FormData): Promise<"sent" | "error" | "mailto"> {
  if (!FORMSPREE_ID) {
    const subject = encodeURIComponent(String(data.get("subject") || "Hello from your website"));
    const body = encodeURIComponent(`${data.get("message")}\n\n— ${data.get("email")}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    return "mailto";
  }
  try {
    const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });
    return res.ok ? "sent" : "error";
  } catch {
    return "error";
  }
}
