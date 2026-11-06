// Cloudflare Worker phục vụ SaiGon Match Legal Site.
// Nội dung lấy TRỰC TIẾP từ các file .html/.css/.txt trong repo (một nguồn duy nhất) —
// sửa file html rồi push lên main là GitHub Action tự deploy.
import indexHTML from './index.html';
import termsHTML from './terms.html';
import privacyHTML from './privacy.html';
import deleteAccountHTML from './delete-account.html';
import childSafetyHTML from './child-safety.html';
import styleCSS from './style.css';
import appAdsTxt from './app-ads.txt';

const routes = {
  '/': indexHTML,
  '/index.html': indexHTML,
  '/terms.html': termsHTML,
  '/privacy.html': privacyHTML,
  '/delete-account.html': deleteAccountHTML,
  '/child-safety.html': childSafetyHTML,
  '/style.css': styleCSS,
  '/app-ads.txt': appAdsTxt,
};

// Đường dẫn không đuôi (/child-safety) cũng dùng được.
const aliases = {
  '/terms': '/terms.html',
  '/privacy': '/privacy.html',
  '/delete-account': '/delete-account.html',
  '/child-safety': '/child-safety.html',
  '/csae': '/child-safety.html',
};

function contentType(path) {
  if (path === '/' || path.endsWith('.html')) return 'text/html; charset=utf-8';
  if (path.endsWith('.css')) return 'text/css; charset=utf-8';
  if (path.endsWith('.txt')) return 'text/plain; charset=utf-8';
  return 'text/plain; charset=utf-8';
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = aliases[url.pathname] || url.pathname;
    const body = routes[path];
    if (body === undefined) return new Response('Not Found', { status: 404 });
    return new Response(body, {
      headers: {
        'Content-Type': contentType(path),
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=300',
      },
    });
  },
};
