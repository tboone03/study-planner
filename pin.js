// PIN screen for the public site. Keeps out casual visitors only: the files themselves are readable on GitHub.
(()=>{const HASH='172efd7806d451c41b35fa7c089c81c07d477b62b295dad4d8af5792ab90b61e',KEY='study-planner-pin',root=document.documentElement;
let ok=null;try{ok=localStorage.getItem(KEY)}catch{}
if(ok===HASH)return;
root.classList.add('pin-locked');
const st=document.createElement('style');st.textContent=`html.pin-locked body>*:not(#pin){display:none!important}
#pin{position:fixed;inset:0;z-index:9999;display:grid;place-content:center;gap:12px;padding:20px;text-align:center;background:#f4f7f7;color:#14272b;font:17px/1.5 system-ui,"Segoe UI",sans-serif}
#pin label{font-size:21px;font-weight:700}#pin input{font:600 28px/1 system-ui;letter-spacing:.4em;text-indent:.4em;text-align:center;width:200px;height:60px;margin:auto;border:1px solid #54686c;border-radius:8px;background:#fff;color:inherit}
#pin input:focus-visible{outline:3px solid #08727e;outline-offset:2px}#pin p{margin:0;min-height:1.5em;color:#a52a22}
@media(prefers-color-scheme:dark){#pin{background:#0f1a1c;color:#e4eeee}#pin input{background:#172527;border-color:#9db1b4}#pin p{color:#ff9d92}}`;
document.head.append(st);
const sha=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,'0')).join('');
addEventListener('DOMContentLoaded',()=>{const d=document.createElement('div');d.id='pin';
d.innerHTML='<label for="pin-in">Enter the PIN</label><input id="pin-in" type="password" inputmode="numeric" maxlength="4" autocomplete="off" aria-describedby="pin-msg"><p id="pin-msg" role="alert"></p>';
document.body.append(d);const i=d.querySelector('input'),m=d.querySelector('p');i.focus();
d.addEventListener('keydown',e=>e.stopPropagation());
i.addEventListener('input',async()=>{i.value=i.value.replace(/\D/g,'');if(i.value.length<4){if(i.value)m.textContent='';return}
 if(await sha('study-planner:'+i.value)===HASH){try{localStorage.setItem(KEY,HASH)}catch{}d.remove();root.classList.remove('pin-locked');dispatchEvent(new Event('resize'))}
 else{i.value='';m.textContent='Wrong PIN. Try again.'}})})})();
