/**
 * Applies the approved Watchman prayer phrasing without changing the prayer's
 * request, Scripture reference, numbering, or order. The transformations make
 * God or the Holy Spirit the clear actor and remove duplicated object phrases.
 */
export function normalizePrayerWording(prayer: string): string {
  let result = prayer;

  const replacements: Array<[string, string]> = [
    ["empower me to give me ", "empower me and give me "],
    ["empower me to help me ", "empower me and help me "],
    ["empower me to teach me ", "empower me and teach me "],
    ["empower me to make me ", "empower me and make me "],
    ["empower me to have ", "empower me and give me "],
    ["empower me to become ", "empower me and make me "],
    ["empower me to keep ", "empower me and help me keep "],
    ["empower me to avoid ", "empower me and keep me from "],
    ["empower me to know ", "empower me and help me know "],
    ["empower me to exercise ", "empower me and help me exercise "],
    ["empower me to care ", "empower me and help me care "],
    ["empower me to recognize ", "empower me and help me recognize "],
    ["empower me to remember ", "empower me and help me remember "],
    ["empower me to learn ", "empower me and help me learn "],
    ["empower me to see ", "empower me and help me see "],
    ["empower me to remain ", "empower me and keep me "],
    ["empower me to protect ", "empower me and protect "],
    ["empower me to preserve ", "empower me and preserve "],
    ["empower me to provide ", "empower me and provide "],
    ["empower me to recover ", "empower me and help me recover "],
    ["empower me to mentor ", "empower me and help me mentor "],
    ["empower me to rest ", "empower me and help me rest "],
    ["empower me to expose ", "empower me and expose "],
    ["empower me to obey ", "empower me and help me obey "],
    ["empower me to ", "empower me and "],

    ["grant me grace to give me ", "grant me grace and give me "],
    ["grant me grace to help me ", "grant me grace and help me "],
    ["grant me grace to make me ", "grant me grace and make me "],
    ["grant me grace to have ", "grant me grace and give me "],
    ["grant me grace to show me ", "grant me grace and show me "],
    ["grant me grace to ", "grant me grace and "],

    ["help me to grant me ", "help me and grant me "],
    ["help me to teach me ", "help me and teach me "],
    ["help me to give me ", "help me and give me "],
    ["help me to fill me ", "help me and fill me "],
    ["help me to make me ", "help me and make me "],
    ["help me to keep me ", "help me and keep me "],
    ["help me to protect me ", "help me and protect me "],
    ["help me to strengthen me ", "help me and strengthen me "],
    ["help me to deliver me ", "help me and deliver me "],
    ["help me to remove ", "help me remove "],
    ["help me to restore ", "help me restore "],
    ["help me to ", "help me "],
  ];

  for (const [from, to] of replacements) {
    const escaped = from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    result = result.replace(new RegExp(escaped, "gi"), match => {
      if (match[0] === match[0]?.toUpperCase()) return to.charAt(0).toUpperCase() + to.slice(1);
      return to;
    });
  }
  return result;
}
