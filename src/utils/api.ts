export interface ApiJsonResult<T> {
  ok: boolean;
  status: number;
  data?: T;
  error?: string;
}

export async function postJson<T>(
  url: string,
  body: unknown,
  headers: Record<string, string> = {}
): Promise<ApiJsonResult<T>> {
  let res: Response;
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      body: JSON.stringify(body),
    });
  } catch {
    return {
      ok: false,
      status: 0,
      error: 'Tidak dapat terhubung ke jaringan server. Periksa koneksi internet Anda.',
    };
  }

  let rawText = '';
  try {
    rawText = await res.text();
  } catch {
    return {
      ok: false,
      status: res.status,
      error: `Gagal membaca respons server (status ${res.status}).`,
    };
  }

  let parsed: unknown = null;
  if (rawText.trim().length > 0) {
    try {
      parsed = JSON.parse(rawText);
    } catch {
      return {
        ok: false,
        status: res.status,
        error: `Endpoint server (${url}) tidak mengembalikan JSON (status ${res.status}). Pastikan fungsi /api aktif di server deployment.`,
      };
    }
  }

  const obj = parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null;
  if (!res.ok) {
    return {
      ok: false,
      status: res.status,
      data: parsed as T,
      error:
        (typeof obj?.error === 'string' && obj.error) ||
        `Permintaan ditolak oleh server (status ${res.status}).`,
    };
  }

  return {
    ok: true,
    status: res.status,
    data: parsed as T,
  };
}
