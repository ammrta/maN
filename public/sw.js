self.addEventListener('fetch',event=>{
 if(event.request.mode!=='navigate'||event.request.method!=='GET')return;
 event.respondWith(fetch(event.request).catch(()=>new Response(
 '<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1"><body style="font:18px system-ui;padding:10vw;background:#111;color:white"><h1>Offline</h1><a style="color:white" href="/">↻ Retry</a>',
 {headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})));
});
