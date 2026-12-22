const clean = (v) => {
  let d = v.replace(/[\s\-()+."]/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return d;
};

export function readContacts(text) {
  const rows = text.split(/\r?\n/).filter((r) => r.trim());
  if (rows.length && !/\d/.test(rows[0])) rows.shift(); // header row
  const seen = new Set();
  const result = { valid: [], invalid: 0, duplicate: 0 };
  rows.forEach((row) => {
    const cells = (row.match(/"[^"]*"|[^,;\t]+/g) || []).map((c) => c.replace(/"/g, "").trim());
    const phone = cells.map(clean).find((c) => /^[6-9]\d{9}$/.test(c));
    if (!phone) result.invalid++;
    else if (seen.has(phone)) result.duplicate++;
    else {
      seen.add(phone);
      result.valid.push({ name: cells.find((c) => /\p{L}/u.test(c)) || "No name", phone });
    }
  });
  return result;
}