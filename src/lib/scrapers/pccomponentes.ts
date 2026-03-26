import * as cheerio from "cheerio";

const HEADERS = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
  "Accept-Language": "es-ES,es;q=0.8,en-US;q=0.5,en;q=0.3",
};

export async function searchPcComponentes(query: string) {
  try {
    const url = `https://www.pccomponentes.com/buscar/?query=${encodeURIComponent(query)}`;
    
    await new Promise(r => setTimeout(r, Math.random() * 500 + 500));
    
    const response = await fetch(url, { headers: HEADERS });
    if (!response.ok) throw new Error(`PcComponentes status: ${response.status}`);

    const html = await response.text();
    const $ = cheerio.load(html);
    const results: any[] = [];

    // PcComponentes usa id='category-list-product-X' o clases como .product-card
    $(".product-card").each((_, el) => {
      if (results.length >= 8) return;

      const title = $(el).attr("data-name") || $(el).find(".product-card__title").text().trim();
      const productUrl = $(el).find("a").first().attr("href");
      const imageUrl = $(el).find("img").attr("src") || $(el).find("img").attr("data-src");
      const priceText = $(el).attr("data-price") || $(el).find(".product-card__price-value").text().trim();
      
      let price = 0;
      if (priceText) {
        price = parseFloat(priceText.replace('€', '').replace(',', '.').trim());
      }
      
      // Intentar obtener el ID del producto
      const id = $(el).attr("data-id") || Math.random().toString(36).substring(7);

      if (title && price > 0 && productUrl) {
        results.push({
          id: `pcc-${id}`,
          name: title,
          price: price,
          imageUrl: imageUrl || "",
          url: productUrl.startsWith("http") ? productUrl : `https://www.pccomponentes.com${productUrl}`,
          platform: "pccomponentes",
          rating: null
        });
      }
    });

    return results;
  } catch (error) {
    console.error("Error scraping PcComponentes:", error);
    return [];
  }
}
