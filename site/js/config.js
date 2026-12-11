// 網站設定
export const CONFIG = {
  // DeepSeek 中繼站網址（Cloudflare Worker）。留空時：在 Claude 預覽中改用 Claude；在 GitHub Pages 上則不顯示「請老師細說」。
  // 叩問先生（AI）：規格審過後再打開，填回 "https://wenming-ai.protogonosstudio.workers.dev"
  AI_ENDPOINT: "https://wenming-ai.protogonosstudio.workers.dev",
  // 正式網址（GitHub Pages）。分享連結與分享圖上的網址用這個；留空時用目前網頁的網址。
  SITE_URL: "https://naming.protogonosstudio.com/",
};
