/**
 * check_ticket_links.cjs
 * venueUrls.js의 공식 공연장 URL 및 데이터셋 샘플 ticketUrl의 HTTP 상태를 점검하는 헬스체크 CLI
 */

const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

function checkUrl(url, hops = 0) {
  return new Promise((resolve) => {
    if (hops > 5) return resolve({ status: 'TOO_MANY_REDIRECTS', finalUrl: url });
    const client = url.startsWith('https') ? https : http;
    try {
      const req = client.get(
        url,
        {
          timeout: 7000,
          rejectUnauthorized: false,
          headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; ClassicalenderLinkAudit/1.0)'
          }
        },
        (res) => {
          if ([301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location) {
            res.resume();
            const next = new URL(res.headers.location, url).href;
            return resolve(checkUrl(next, hops + 1));
          }
          res.resume();
          resolve({ status: res.statusCode, finalUrl: url });
        }
      );
      req.on('error', (err) => resolve({ status: `ERR:${err.code || err.message}`, finalUrl: url }));
      req.on('timeout', () => {
        req.destroy();
        resolve({ status: 'TIMEOUT', finalUrl: url });
      });
    } catch (e) {
      resolve({ status: `EXC:${e.message}`, finalUrl: url });
    }
  });
}

async function main() {
  const venueUrlsPath = path.resolve(__dirname, '../src/utils/venueUrls.js');
  const content = fs.readFileSync(venueUrlsPath, 'utf8');
  const urls = Array.from(new Set(content.match(/https?:\/\/[^'"`\s)]+/g) || [])).filter(
    (u) => !u.includes('search.naver.com') && !u.includes('${')
  );

  console.log(`[링크 헬스체크] venueUrls.js 내 ${urls.length}개 공식 URL 점검 시작...`);
  let failCount = 0;

  for (let i = 0; i < urls.length; i += 8) {
    const chunk = urls.slice(i, i + 8);
    const results = await Promise.all(chunk.map(async (u) => ({ url: u, ...(await checkUrl(u)) })));
    for (const r of results) {
      const ok = typeof r.status === 'number' && r.status >= 200 && r.status < 400;
      if (!ok) {
        failCount++;
        console.log(`⚠️ [${r.status}] ${r.url} -> ${r.finalUrl}`);
      }
    }
  }

  console.log(`[링크 헬스체크 완료] 전체 ${urls.length}건 중 비정상 응답 ${failCount}건`);
}

if (require.main === module) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
