import * as cheerio from "cheerio";

const HEADERS = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
  "Accept-Language": "es-ES,es;q=0.8,en-US;q=0.5,en;q=0.3",
  "Connection": "keep-alive",
};

export async function searchAliExpress(query: string) {
  try {
    const url = `https://es.aliexpress.com/w/wholesale-${encodeURIComponent(query)}.html`;
    
    // Wait for 1-2 seconds
    await new Promise(r => setTimeout(r, Math.random() * 1000 + 500));
    
    const response = await fetch(url, { headers: HEADERS });
    
    if (!response.ok) {
      throw new Error(`AliExpress responded with status: ${response.status}`);
    }

    const html = await response.text();
    const $ = cheerio.load(html);
    const results: any[] = [];

    // Parse AliExpress search results (this is extremely brittle due to JS rendering)
    // AliExpress normally renders the core list in window.runParams inside a script tag
    // We'll try to extract the JSON if possible
    
    let jsonData: any = null;
    $("script").each((_, el) => {
      const scriptContent = $(el).html();
      if (scriptContent && scriptContent.includes("window.runParams")) {
        try {
          // Attempt to extract the JSON object assigned to window.runParams
          const match = scriptContent.match(/window\.runParams\s*=\s*([\s\S]*?});/);
          if (match && match[1]) {
            jsonData = JSON.parse(match[1]);
          }
        } catch (e) {
          // Ignore parse errors
        }
      }
    });

    if (jsonData && jsonData.mods && jsonData.mods.itemList && jsonData.mods.itemList.content) {
      const items = jsonData.mods.itemList.content;
      
      for (let i = 0; i < Math.min(items.length, 5); i++) {
        const item = items[i];
        if (item.title && item.prices && item.prices.salePrice) {
          
          let priceStr = item.prices.salePrice.formattedPrice;
          let price = 0;
          if (priceStr) {
            price = parseFloat(priceStr.replace(/[^0-9,.]/g, '').replace(',', '.'));
          }
          
          let url = item.productDetailUrl;
          if (url && url.startsWith("//")) url = "https:" + url;

          results.push({
            id: `ali-${item.productId}`,
            name: item.title.displayTitle,
            price: price,
            imageUrl: item.image ? "https:" + item.image.imgUrl : "",
            url: url,
            platform: "aliexpress",
            rating: item.evaluation ? item.evaluation.starRating : null
          });
        }
      }
    }

    // Si el HTML devuelto por fetch no tiene los scripts (bot protection), 
    // devolverá un array vacío, lo que disparará el fallback en route.ts
    // si Amazon también falla.
    
    return results;
  } catch (error) {
    console.error("Error scraping AliExpress:", error);
    throw error;
  }
}
