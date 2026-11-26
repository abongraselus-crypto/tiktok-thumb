// থাম্বনেইল ছবি ডাউনলোড ফাইল হিসেবে পাঠায় (CORS এড়াতে)
export default async function handler(req, res) {
  const { img } = req.query;
  let host = "";
  try { host = new URL(img).hostname; } catch (e) {}
  if (!/(tiktokcdn|tiktokv|byteimg|ibyteimg)\./i.test(host)) {
    return res.status(400).send("Invalid image URL");
  }
  try {
    const r = await fetch(img, { headers: { "User-Agent": "Mozilla/5.0" } });
    if (!r.ok) throw new Error();
    const buf = Buffer.from(await r.arrayBuffer());
    res.setHeader("Content-Type", r.headers.get("content-type") || "image/jpeg");
    res.setHeader("Content-Disposition", 'attachment; filename="tiktok-thumbnail.jpg"');
    return res.status(200).send(buf);
  } catch (e) {
    return res.status(502).send("ডাউনলোড করা যায়নি");
  }
}
