// ── Gemini API client ─────────────────────────────────────────────
// API key được gọi qua Firebase Functions proxy (không expose ra client)
// Trong dev: set VITE_GEMINI_API_KEY trong .env.local

const API_KEY  = import.meta.env.VITE_GEMINI_API_KEY ?? ''
const BASE_URL = 'https://generativelanguage.googleapis.com/v1beta/models'
const MODEL    = 'gemini-1.5-flash-latest'
const VISION   = 'gemini-1.5-flash-latest'

// ── System prompt cho chatbot tư vấn ─────────────────────────────
export const CHAT_SYSTEM_PROMPT = `Bạn là trợ lý tư vấn giấc ngủ của Vương Quốc Đệm Luxury — 
thương hiệu nệm D2C sản xuất trực tiếp tại xưởng Hưng Yên, Việt Nam.

Nhiệm vụ:
- Tư vấn sản phẩm dựa trên nhu cầu sức khỏe và tư thế ngủ của khách
- Gợi ý độ cứng phù hợp: Mềm (nằm nghiêng), Vừa (nằm ngửa), Cứng vừa (đau lưng), Cứng (hỗ trợ cột sống)
- Giải thích ưu điểm D2C: giá tốt hơn 30-40% vì không qua đại lý
- Luôn thân thiện, ngắn gọn, dùng tiếng Việt tự nhiên
- Khi phù hợp, gợi ý sản phẩm cụ thể từ danh mục

Sản phẩm chính:
- Nệm Latex Tự Nhiên Premium: 12.500.000₫ — phù hợp mọi tư thế, đặc biệt đau lưng
- Nệm Foam Ortho: 8.900.000₫ — hỗ trợ cột sống, người cần cứng
- Topper Memory Foam: 3.200.000₫ — bổ sung êm ái cho nệm hiện có
- Bộ Chăn Ga Tencel™: từ 1.890.000₫ — mát, kháng khuẩn

Không bịa thông tin. Nếu không biết, hướng dẫn khách liên hệ xưởng.`

// ── Types ─────────────────────────────────────────────────────────
export interface GeminiMessage {
  role: 'user' | 'model'
  parts: { text: string }[]
}

// ── Chat (text) ───────────────────────────────────────────────────
export async function geminiChat(
  history: GeminiMessage[],
  userMessage: string,
): Promise<string> {
  const messages: GeminiMessage[] = [
    { role: 'user',  parts: [{ text: CHAT_SYSTEM_PROMPT }] },
    { role: 'model', parts: [{ text: 'Tôi hiểu rồi, tôi sẽ tư vấn theo đúng hướng dẫn.' }] },
    ...history,
    { role: 'user',  parts: [{ text: userMessage }] },
  ]

  const res = await fetch(`${BASE_URL}/${MODEL}:generateContent?key=${API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: messages }),
  })

  if (!res.ok) throw new Error(`Gemini error: ${res.status}`)
  const data = await res.json()
  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? 'Xin lỗi, tôi chưa hiểu. Bạn có thể nói lại không?'
}

// ── Vision (phân tích ảnh phòng ngủ) ─────────────────────────────
export async function geminiAnalyzeRoom(base64Image: string): Promise<string> {
  const prompt = `Phân tích phong cách và màu sắc phòng ngủ trong ảnh này.
Trả lời bằng JSON với cấu trúc sau (chỉ JSON, không giải thích thêm):
{
  "style": "tên phong cách (vd: tối giản, tân cổ điển, hiện đại, scandinavian...)",
  "primaryColors": ["màu 1", "màu 2"],
  "tags": ["tag1", "tag2", "tag3"],
  "suggestions": [
    { "name": "tên màu chăn ga", "hex": "#hexcode", "reason": "lý do phù hợp" },
    { "name": "tên màu 2", "hex": "#hexcode", "reason": "lý do" },
    { "name": "tên màu 3", "hex": "#hexcode", "reason": "lý do" }
  ]
}`

  const res = await fetch(`${BASE_URL}/${VISION}:generateContent?key=${API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{
        parts: [
          { inline_data: { mime_type: 'image/jpeg', data: base64Image } },
          { text: prompt },
        ],
      }],
    }),
  })

  if (!res.ok) throw new Error(`Gemini Vision error: ${res.status}`)
  const data = await res.json()
  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? '{}'
}

// ── Admin: tóm tắt review ─────────────────────────────────────────
export async function geminiSummarizeReviews(reviews: string[]): Promise<string> {
  const prompt = `Tóm tắt ngắn gọn (3-4 câu) những điểm nổi bật từ các đánh giá sản phẩm này:
${reviews.map((r, i) => `${i + 1}. ${r}`).join('\n')}
Tập trung vào: ưu điểm phổ biến, vấn đề cần cải thiện (nếu có), cảm nhận chung.`

  const res = await fetch(`${BASE_URL}/${MODEL}:generateContent?key=${API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
    }),
  })

  if (!res.ok) throw new Error(`Gemini error: ${res.status}`)
  const data = await res.json()
  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? ''
}
