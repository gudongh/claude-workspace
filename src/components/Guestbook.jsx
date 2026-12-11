import { useEffect, useState } from 'react';

// Supabase 연결 정보는 /api/config(Vercel 함수)가 환경변수에서 내려줍니다.
// 코드에는 키를 적지 않습니다.
function loadConfig() {
  return new Promise((resolve, reject) => {
    if (window.SUPABASE_CONFIG) {
      resolve(window.SUPABASE_CONFIG);
      return;
    }
    const script = document.createElement('script');
    script.src = '/api/config';
    script.onload = () => resolve(window.SUPABASE_CONFIG);
    script.onerror = () => reject(new Error('방명록 설정을 불러오지 못했습니다.'));
    document.body.appendChild(script);
  });
}

export default function Guestbook() {
  const [cfg, setCfg] = useState(null);
  const [rows, setRows] = useState([]);
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [status, setStatus] = useState({ text: '', error: false });
  const [saving, setSaving] = useState(false);

  const headers = (c, extra = {}) => ({
    apikey: c.anonKey,
    Authorization: `Bearer ${c.anonKey}`,
    'Content-Type': 'application/json',
    ...extra,
  });

  const fetchRows = async (c) => {
    const res = await fetch(
      `${c.url}/rest/v1/messages?select=id,name,content,created_at&order=created_at.desc&limit=100`,
      { headers: headers(c) },
    );
    if (!res.ok) throw new Error(`목록을 불러오지 못했습니다 (오류 ${res.status})`);
    setRows(await res.json());
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const c = await loadConfig();
        if (!c || !c.url || !c.anonKey) {
          throw new Error('방명록 설정이 없습니다. 환경변수를 확인해 주세요.');
        }
        if (cancelled) return;
        setCfg(c);
        await fetchRows(c);
      } catch (err) {
        if (!cancelled) setStatus({ text: err.message, error: true });
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    const n = name.trim();
    const c = content.trim();
    if (!n || !c) {
      setStatus({ text: '이름과 메시지를 입력해 주세요.', error: true });
      return;
    }
    if (!cfg) return;
    setSaving(true);
    setStatus({ text: '저장 중...', error: false });
    try {
      const res = await fetch(`${cfg.url}/rest/v1/messages`, {
        method: 'POST',
        headers: headers(cfg, { Prefer: 'return=minimal' }),
        body: JSON.stringify({ name: n, content: c }),
      });
      if (!res.ok) throw new Error(`저장에 실패했습니다 (오류 ${res.status})`);
      setName('');
      setContent('');
      setStatus({ text: '남겨 주셔서 감사합니다!', error: false });
      await fetchRows(cfg);
    } catch (err) {
      setStatus({ text: err.message, error: true });
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <form className="gb-form" onSubmit={onSubmit}>
        <input
          type="text"
          maxLength={30}
          placeholder="이름"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <textarea
          maxLength={300}
          placeholder="메시지를 남겨 주세요 (300자 이내)"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
        <button type="submit" disabled={saving || !cfg}>남기기</button>
        <p className={`gb-status${status.error ? ' error' : ''}`}>{status.text}</p>
      </form>

      <ul className="gb-list">
        {rows.length === 0 && <li className="muted">아직 방명록이 없습니다. 첫 글을 남겨 주세요!</li>}
        {rows.map((row) => (
          <li key={row.id}>
            <div className="meta">
              {row.name} · {new Date(row.created_at).toLocaleString('ko-KR')}
            </div>
            <div className="body">{row.content}</div>
          </li>
        ))}
      </ul>
    </>
  );
}
