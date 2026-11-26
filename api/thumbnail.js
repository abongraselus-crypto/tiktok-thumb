// Vercel Serverless Function: TikTok লিংক থেকে থাম্বনেইলের তথ্য আনে
export default async function handler(req, res) {
  const { url } = req.query;
  if (!url || !/^https?:\/\/([a-z0-9-]+\.)?tiktok\.com\//i.test(url)) {
    return res.status(400).json({ error: "সঠিক TikTok লিংক দিন" });
  }
  try {
    const r = await fetch(
      "https://www.tiktok.com/oembed?url=" + encodeURIComponent(url),
      { headers: { "User-Agent": "Mozilla/5.0" }, redirect: "follow" }
    );
    if (!r.ok) throw new Error("not found");
    const d = await r.json();
    res.setHeader("Cache-Control", "s-maxage=3600");
    return res.status(200).json({
      title: d.title || "",
      author: d.author_name || "",
      thumbnail: d.thumbnail_url,
    });
  } catch (e) {
    return res
      .status(404)
      .json({ error: "ভিডিও পাওয়া যায়নি। ভিডিওটি পাবলিক কি না দেখুন।" });
  }
}
