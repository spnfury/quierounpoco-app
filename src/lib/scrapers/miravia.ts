import * as cheerio from "cheerio";

const HEADERS = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  "Accept": "*/*",
  "Accept-Language": "es-ES,es;q=0.8,en-US;q=0.5,en;q=0.3",
};

export async function searchMiravia(query: string) {
  try {
    const url = `https://www.miravia.es/catalog/?q=${encodeURIComponent(query)}`;
    
    await new Promise(r => setTimeout(r, Math.random() * 500 + 500));
    
    const response = await fetch(url, { headers: HEADERS });
    if (!response.ok) throw new Error(`Miravia status: ${response.status}`);

    const html = await response.text();
    const results: any[] = [];
    
    // Miravia renders data in window.pageData or __INITIAL_STATE__
    let jsonData = null;
    const match = html.match(/window\.pageData\s*=\s*([\s\S]*?});/);
    if (match && match[1]) {
      try {
        jsonData = JSON.parse(match[1]);
      } catch (e) {}
    }

    if (jsonData && jsonData.mods && jsonData.mods.listItems) {
      const items = jsonData.mods.listItems;
      for (let i = 0; i < Math.min(items.length, 5); i++) {
        const item = items[i];
        
        let url = item.itemUrl;
        if (url && url.startsWith("//")) url = "https:" + url;
        
        results.push({
          id: `miravia-${item.itemId || Math.random()}`,
          name: item.name,
          price: parseFloat(item.price || "0"),
          originalPrice: parseFloat(item.originalPrice || "0"),
          imageUrl: item.image ? (item.image.startsWith("//") ? "https:" + item.image : item.image) : "",
          url: url,
          platform: "miravia",
          rating: item.ratingScore || null
        });
      }
    }

    return results;
  } catch (error) {
    console.error("Error scraping Miravia:", error);
    return [];
  }
}
