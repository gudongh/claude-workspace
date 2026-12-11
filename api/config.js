// Supabase 연결 정보를 브라우저에 내려주는 Vercel 함수.
// 값은 코드에 적지 않고 환경변수(SUPABASE_URL, SUPABASE_ANON_KEY)에서만 읽습니다.
// 여기에는 anon 키만 넣으세요. service_role 키는 절대 쓰지 마세요.

module.exports = function handler(req, res) {
  const url = process.env.SUPABASE_URL || '';
  const anonKey = process.env.SUPABASE_ANON_KEY || '';

  res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end('window.SUPABASE_CONFIG = ' + JSON.stringify({ url, anonKey }) + ';');
};
