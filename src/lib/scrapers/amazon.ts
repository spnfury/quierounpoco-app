import * as cheerio from "cheerio";

// Basic HTTP headers to spoof a browser
const HEADERS = {
  "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1",
  "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
  "Accept-Language": "es-ES,es;q=0.8,en-US;q=0.5,en;q=0.3",
  "Connection": "keep-alive",
  "Upgrade-Insecure-Requests": "1"
};

export async function searchAmazon(query: string) {
  try {
    const url = `https://www.amazon.es/s?k=${encodeURIComponent(query)}&ref=nb_sb_noss`;
    
    // Wait for 1-2 seconds to not spam
    await new Promise(r => setTimeout(r, Math.random() * 1000 + 500));
    
    const response = await fetch(url, { headers: HEADERS });
    
    if (!response.ok) {
      throw new Error(`Amazon responded with status: ${response.status}`);
    }

    const html = await response.text();
    
    // Si Amazon nos devuelve un CAPTCHA, el cuerpo tendrá "Robot Check"
    if (html.includes("Robot Check") || html.includes("api/services/captcha")) {
      throw new Error("Amazon block: CAPTCHA detected");
    }

    const $ = cheerio.load(html);
    const results: any[] = [];
    const seenAsins = new Set<string>();

    $(".s-result-item[data-asin]").each((_, el) => {
      // Limit to 8 results to save processing
      if (results.length >= 8) return;

      const asin = $(el).attr("data-asin");
      
      if (!asin || seenAsins.has(asin)) return;
      seenAsins.add(asin);
      
      // Amazon mobile has different title classes
      const title = $(el).find("h2").text().trim() || $(el).find("span.a-text-normal").text().trim();
      
      let productUrl = $(el).find("h2 a").attr("href") || $(el).find("a.a-link-normal").first().attr("href");
      if (productUrl && !productUrl.startsWith("http")) {
        productUrl = "https://www.amazon.es" + productUrl;
      }
      
      const imgEl = $(el).find(".s-image").length ? $(el).find(".s-image") : $(el).find("img");
      let imageUrl = imgEl.attr("src") || imgEl.attr("data-src") || "";
      if (imageUrl && imageUrl.includes("data:image")) {
         imageUrl = imgEl.attr("data-src") || imgEl.attr("srcset")?.split(" ")[0] || "";
      }
      
      // Price parsing (mobile is slightly different)
      const priceWholeText = $(el).find(".a-price-whole").first().text().replace(/[,.]/g, '');
      const priceFractionText = $(el).find(".a-price-fraction").first().text() || '00';
      
      let price = 0;
      if (priceWholeText && !isNaN(parseInt(priceWholeText))) {
        price = parseFloat(`${priceWholeText}.${priceFractionText}`);
      }
      
      // Rating
      const ratingSpan = $(el).find(".a-icon-alt").text().trim();
      const rating = ratingSpan ? ratingSpan.split(" ")[0] : null;

      // Solo añadimos si hay precio y título
      if (title && price > 0 && asin) {
        results.push({
          id: `amz-${asin}`,
          name: title,
          price: price,
          imageUrl: imageUrl || "",
          url: productUrl,
          platform: "amazon",
          rating: rating ? rating.replace(',', '.') : null
        });
      }
    });

    return results;
  } catch (error) {
    console.error("Error scraping Amazon:", error);
    throw error;
  }
}
