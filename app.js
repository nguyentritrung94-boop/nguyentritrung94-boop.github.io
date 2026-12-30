document.documentElement.classList.add("js");
const API = "https://script.google.com/macros/s/AKfycbxKpu-fw4o_bI0DOFLLAmE2ox2Boh5DwdWjSgrKtYWHd7fPn3hKvgjgT-A9RylTqdOB/exec";
const $ = id => document.getElementById(id) || document.createElement("div");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const digits = p => { let d=String(p||"").replace(/\D/g,""); if(d.startsWith("84")&&d.length>=11) d="0"+d.slice(2); return d; };
const fmtPhone = p => { const d=digits(p); return d.length===10 ? d.replace(/(\d{4})(\d{3})(\d{3})/,"$1 $2 $3") : d; };
const safeUrl = u => { u=String(u||"").trim(); return /^https?:\/\//i.test(u)||/^\/img\/[\w.-]+(#pdf)?$/.test(u) ? u : ""; };
const cw = u => (window.__CW||[]).includes(u) ? u.replace(/\.jpg$/, "-c.webp") : u;
function img(u){ u=safeUrl(u); const m=u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{20,})/); return m ? `https://lh3.googleusercontent.com/d/${m[1]}=w1600` : u; }
const lines = s => String(s||"").split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
const pairs = s => lines(s).map(l=>{ const i=l.indexOf("|"); return i<0 ? [l,""] : [l.slice(0,i).trim(), l.slice(i+1).trim()]; });
const initial = n => (String(n||"").trim().split(/\s+/).pop()||"?").charAt(0).toUpperCase();
const ytId = u => (String(u).match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/)||[])[1];
const areaOf = p => { const s=(p.location||"")+" "+p.name; return /cổ loa|đông anh|global gate, hà nội/i.test(s)?"Cổ Loa – Đông Anh":/ocean park|ocean city/i.test(s)?"Ocean City":""; };
const regionOf = p => { const s=p.location+" "+p.name; return /bắc ninh|kinh bắc/i.test(s) ? "Bắc Ninh" : /quảng ninh|hạ long|quảng yên|tuần châu/i.test(s) ? "Quảng Ninh" : /hưng yên|văn giang|mỹ hào|ocean (park|city)|nghĩa trụ/i.test(s) ? "Hưng Yên" : "Hà Nội"; };
const I = {
  phone:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>',
  mail:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm0 2v.4l8 5 8-5V7zm16 2.75-8 5-8-5V17h16z"/></svg>',
  pin:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>',
  play:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>'
};
let P = {}, PROJECTS = [], VIDEOS = [], region = "Tất cả";

function setAvatar(id, name, photo){
  const old=$(id); if(!old) return;
  const ini=()=>{ const s=document.createElement("span"); s.className="ini"; s.id=id; s.textContent=initial(name); return s; };
  let el;
  if(photo){ el=new Image(); el.alt=name; el.src=photo; el.onerror=()=>el.replaceWith(ini()); el.id=id; }
  else el=ini();
  if(old.tagName==="IMG" && el.tagName==="IMG" && old.src===el.src) return;
  old.replaceWith(el);
}

/* ảnh chân dung lưu ngay trong web (img/), ưu tiên hơn ảnh trong Google Sheet */
const MY_PHOTO="/img/nguyen-tri-trung-tron.jpg";
function renderProfile(p){
  if(MY_PHOTO) p.photo=MY_PHOTO;
  P=p; const name=p.name||"Tư vấn bất động sản", photo=img(p.photo), tel=digits(p.phone), zalo=digits(p.zalo||p.phone);
  $("heroName").textContent=name; ["footName","footName2"].forEach(i=>$(i).textContent=name);
  $("aboutName").textContent=name.split(/\s+/).slice(-2).join(" ");
  setAvatar("heroIni", name, photo);
  $("heroRole").textContent=p.title||""; $("heroArea").textContent=p.area||"";  $("heroSlogan").textContent=p.slogan||p.intro||""; $("footSlogan").textContent=p.slogan||"";
  if(p.slogan) $("creedQuote").textContent=p.slogan.replace(/\s*-\s*/," – ");
  const cover=img(p.cover)||img(PROJECTS[0]?.image); if(cover) $("heroBg").style.backgroundImage=`url("${cover.replace(/"/g,"%22")}")`;
  if(photo && $("portraitIni")){ const pi=$("portraitIni"); const im=new Image(); im.alt=name; im.src=photo; im.onload=()=>{ if(pi.isConnected) pi.replaceWith(im); }; }
  $("bio").textContent=p.intro||"";
  $("skills").innerHTML=lines(p.skills).map(s=>`<li>${esc(s)}</li>`).join("");
  const cl=[];
  if(tel) cl.push(`<a href="tel:${tel}"><i>${I.phone}</i><span><small>Điện thoại · Zalo</small><b>${fmtPhone(tel)}</b></span></a>`);
  if(p.email) cl.push(`<a href="mailto:${esc(p.email)}"><i>${I.mail}</i><span><small>Email</small><b>${esc(p.email)}</b></span></a>`);
  if(p.area) cl.push(`<a href="#du-an"><i>${I.pin}</i><span><small>Khu vực</small><b>${esc(p.area)}</b></span></a>`);
  $("contactList").innerHTML=cl.join("");
  const so=[]; if(safeUrl(p.facebook)) so.push(["Facebook",p.facebook]); if(safeUrl(p.tiktok)) so.push(["TikTok",p.tiktok]);  $("socials").innerHTML=so.map(([t,u])=>`<a data-nosnippet class="btn line sm" href="${esc(safeUrl(u))}" target="_blank" rel="noopener">${esc(t)} ${I.arrow}</a>`).join("");
  if(safeUrl(p.tiktok)){ const t=$("tiktokAll"); t.href=safeUrl(p.tiktok); t.hidden=false; }
  /* khối "Vì sao chọn Trung": ảnh + cam kết (bỏ "Phản hồi đúng lúc" cho gọn) + 5 bước rút gọn */
  const pl=pairs(p.pledge).filter(([t])=>!/phản hồi/i.test(t)).slice(0,4);
  $("pledge").innerHTML=pl.map(([t,d])=>`<li><i><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><div><b>${esc(t)}</b><p>${esc(d)}</p></div></li>`).join(""); $("cam-ket").hidden=!pl.length;
  $("whyName").textContent=name;
  const st=pairs(p.process); $("steps").innerHTML=st.map(([t])=>`<li>${esc(t.replace(/\s*&\s*tối ưu quyền lợi/i,""))}</li>`).join(""); $("steps").parentNode.hidden=!st.length;
  $("whyGo").innerHTML=(zalo?`<a data-nosnippet class="btn zalo" href="https://zalo.me/${zalo}" target="_blank" rel="noopener" data-zmsg="Chào anh Trung, tôi muốn được tư vấn chọn căn hộ.">Nhắn Zalo cho Trung</a>`:"")+(tel?`<a data-nosnippet class="btn line" href="tel:${tel}">${I.phone}Gọi ${fmtPhone(tel)}</a>`:"");
  const be=lines(p.benefits); $("benefits").innerHTML=be.map(b=>`<li>${esc(b)}</li>`).join("");
  // nút gọi
  const cta=[`<a data-nosnippet class="btn gold" href="#du-an">Xem dự án đang bán</a>`];
  if(tel) cta.push(`<a data-nosnippet class="btn light" href="tel:${tel}">${I.phone}Gọi ${fmtPhone(tel)}</a>`); else cta.push(`<a data-nosnippet class="btn light" href="#nhan-thong-tin">Nhận bảng hàng &amp; giá</a>`);
  if(zalo) cta.push(`<a data-nosnippet class="btn light" href="https://zalo.me/${zalo}" target="_blank" rel="noopener">Nhắn Zalo</a>`);
  $("heroCta").innerHTML=cta.join("");
  const fab=$("fab"); fab.innerHTML=(zalo?`<a class="z" href="https://zalo.me/${zalo}" target="_blank" rel="noopener" aria-label="Nhắn Zalo">Zalo</a>`:"")+(tel?`<a class="p" href="tel:${tel}" aria-label="Gọi điện">${I.phone}</a>`:""); fab.hidden=!(tel||zalo);
  const dock=$("dock"); if(tel||zalo){ dock.innerHTML=(tel?`<a data-nosnippet class="btn gold" href="tel:${tel}">${I.phone}Gọi ngay</a>`:"")+(zalo?`<a data-nosnippet class="btn dark" href="https://zalo.me/${zalo}" target="_blank" rel="noopener">Nhắn Zalo</a>`:""); dock.classList.add("on"); }
  const fl=[]; if(tel) fl.push(`<a href="tel:${tel}">Hotline: ${fmtPhone(tel)}</a>`); if(p.email) fl.push(`<a href="mailto:${esc(p.email)}">${esc(p.email)}</a>`); so.forEach(([t,u])=>fl.push(`<a href="${esc(safeUrl(u))}" target="_blank" rel="noopener">${esc(t)}</a>`));
  $("footLinks").innerHTML=fl.join("");
  renderStats();
}
function renderStats(){
  const s=[]; if(PROJECTS.length) s.push([PROJECTS.length,"dự án đang phân phối"]); if(VIDEOS.length) s.push([VIDEOS.length,"video đi thực tế"]); if(P.years) s.push([P.years+"+","năm kinh nghiệm"]);
  const regs=[...new Set(PROJECTS.map(regionOf))]; if(regs.length) s.push([regs.length,"khu vực: "+regs.join(", ")]);
  $("heroStats").innerHTML=s.map(([b,t])=>`<div><b>${esc(b)}</b><span>${esc(t)}</span></div>`).join("");
}
const byRoom = p => /PN/i.test(p.price||"");
const prices = p => [...String(p.price||"").matchAll(/(\d+(?:[.,]\d+)?)\s*tỷ/gi)].map(m=>+m[1].replace(",","."));
const fmtTy = n => String(n).replace(".",",")+" tỷ";
/* giá theo loại căn: "2PN từ 7 tỷ · 3PN từ 10 tỷ" → ô nhỏ từng loại */
const typePrices = p => { const a=[...String(p.price||"").matchAll(/([^·]+?)\s+từ\s+(\d+(?:[.,]\d+)?\s*tỷ)/gi)].map(m=>[m[1].trim(),m[2].replace(/\s+/g," ")]); return a.length?`<ul class="pt">${a.map(([k,v])=>`<li><span>${esc(k)}</span><b><small>từ </small>${esc(v)}</b></li>`).join("")}</ul>`:""; };
const priceTxt = p => { const a=prices(p); return a.length ? `<small>Chỉ từ</small>${fmtTy(Math.min(...a))}` : `<small>Giá</small>Liên hệ`; };
const vonTxt = p => p.von ? `<div class="von">${esc(p.von)}</div>` : "";
const BUDGETS = [["Mọi mức giá",0,1e9],["Dưới 5 tỷ",0,5],["5 – 10 tỷ",5,10],["Trên 10 tỷ",10,1e9]];
let budget = 0;
const inBudgetK = (p,k) => { if(!k) return true; const [,lo,hi]=BUDGETS[k]; return prices(p).some(v=>v>=lo&&v<hi); };
const inBudget = p => { if(!budget) return true; const [,lo,hi]=BUDGETS[budget]; return prices(p).some(v=>v>=lo&&v<hi); };
const priceLabel = p => !p.price ? "Giá bán" : byRoom(p) ? "Giá thanh toán sớm" : "Giá từ";
const priceAns = p => byRoom(p) ? `Giá thanh toán sớm ${p.name}: ${p.price}. Giá từng căn phụ thuộc diện tích, tầng, hướng và chính sách tại thời điểm mua — liên hệ để nhận bảng giá chi tiết.` : `Giá ${p.name} từ ${p.price}. Giá từng căn phụ thuộc diện tích, tầng, hướng và chính sách tại thời điểm mua — liên hệ để nhận bảng giá chi tiết.`;
const zaloMsg = p => `Chào anh, em quan tâm dự án ${p.name}. Anh gửi em bảng giá, mặt bằng và chính sách bán hàng mới nhất nhé.`;
const zaloBtn = (p, cls="btn zalo") => { const z=digits(P.zalo||P.phone); return z ? `<a data-nosnippet class="${cls}" href="https://zalo.me/${z}" target="_blank" rel="noopener" data-zmsg="${esc(zaloMsg(p))}">Nhận bảng giá qua Zalo</a>` : ""; };
function faqOf(p){
  const own = pairs(p.faq).filter(([q,a])=>q&&a);
  const has = re => own.some(([q])=>re.test(q));
  const d = [];
  if(p.location && !has(/ở đâu|vị trí/i)) d.push([`${p.name} nằm ở đâu?`, `${p.name} tọa lạc tại ${p.location} (${regionOf(p)}).`]);
  if(!has(/giá/i)) d.push([`Giá bán ${p.name} bao nhiêu?`, p.price ? priceAns(p) : `Giá ${p.name} thay đổi theo từng đợt mở bán và từng căn. Liên hệ để nhận bảng giá và chính sách mới nhất.`]);
  if(p.type && !has(/loại|sản phẩm|phòng ngủ/i)) d.push([`${p.name} có những loại sản phẩm nào?`, `${p.name} gồm: ${p.type}.`]);
  if(p.legal && !has(/pháp lý|sổ/i)) d.push([`Pháp lý dự án ${p.name} thế nào?`, `Pháp lý ${p.name}: ${p.legal}. Liên hệ để được tư vấn chi tiết về hồ sơ pháp lý.`]);
  if(p.handover && !has(/bàn giao/i)) d.push([`Khi nào ${p.name} bàn giao?`, `Dự kiến bàn giao ${p.handover.replace(/^dự kiến\s*/i,"")}.`]);
  if(!has(/vay/i)) d.push([`Mua ${p.name} có hỗ trợ vay ngân hàng không?`, `Chính sách vay, hỗ trợ lãi suất và ân hạn gốc thay đổi theo từng đợt mở bán. Liên hệ để nhận phương án vay mới nhất cho ${p.name}.`]);
  return own.concat(d);
}
function toast(msg){ const t=document.createElement("div"); t.className="toast"; t.textContent=msg; (pd.open?pd:document.body).appendChild(t); setTimeout(()=>t.remove(),3500); }
/* loại căn cho khách chọn: lấy từ cột "Loại căn" của dự án; trống thì tự suy ra từ loại sản phẩm, giá, căn nổi bật */
const UNIT_ORDER=["Studio","1PN","2PN","3PN","4PN","5PN+","Duplex","Penthouse","Sky Villa","Liền kề","Shophouse","Biệt thự"];
const UNIT_ALL=["Studio","1PN","2PN","3PN","4PN","Duplex","Penthouse"];
function unitsOf(p){
  if(!p) return UNIT_ALL;
  const own=String(p.units||"").split(/[,·;\n]+/).map(s=>s.trim()).filter(Boolean);
  if(own.length) return own;
  const t=[p.type,p.price,lines(p.hot).map(l=>l.split("|")[0]).join(" ")].join(" ");
  const set=new Set();
  if(/studio/i.test(t)) set.add("Studio");
  const rng=t.match(/(studio|(\d)\s*PN)\s*(?:→|->|–|-|đến)\s*(\d)\s*PN/i);
  if(rng){ const a=/studio/i.test(rng[1])?0:+rng[2], b=+rng[3]; if(a===0) set.add("Studio"); for(let k=Math.max(1,a);k<=b;k++) set.add(k>=5?"5PN+":k+"PN"); }
  [...t.matchAll(/(\d)\s*(?:PN|BR|phòng ngủ)/gi)].forEach(m=>{ const k=+m[1]; if(k>=1) set.add(k>=5?"5PN+":k+"PN"); });
  [["Duplex",/duplex/i],["Penthouse",/penthouse/i],["Sky Villa",/sky\s*villa/i],["Liền kề",/liền kề/i],["Shophouse",/shophouse/i],["Biệt thự",/biệt thự/i]].forEach(([n,re])=>{ if(re.test(t)) set.add(n); });
  const out=UNIT_ORDER.filter(u=>set.has(u));
  return out.length?out:UNIT_ALL;
}
/* bấm nút Zalo → mở cửa sổ để khách để lại thông tin trước, gửi xong mới mở Zalo */
let ZQ={href:"",msg:"",project:"",mode:"zalo"}, CUR_PROJ="";
const ZQ_TXT={
  zalo:{t:"Nhận bảng giá qua Zalo", s:"Để lại thông tin, chuyên viên gửi bảng giá, mặt bằng và chính sách mới nhất qua Zalo cho anh chị.", b:"Nhận bảng giá", cls:"btn zalo", done:"Chuyên viên sẽ gửi bảng giá qua Zalo cho anh chị trong ít phút. Anh chị có thể nhắn Zalo ngay để được tư vấn nhanh hơn.", go:"Mở Zalo nhắn ngay", src:"bấm Nhận bảng giá qua Zalo"},
  reg:{t:"Đăng ký nhận bảng giá", s:"Để lại thông tin, chuyên viên sẽ liên hệ gửi bảng giá, mặt bằng và chính sách bán hàng mới nhất cho anh chị.", b:"Đăng ký nhận bảng giá", cls:"btn gold", done:"Chuyên viên sẽ liên hệ lại với anh chị trong thời gian sớm nhất. Muốn được tư vấn ngay, anh chị nhắn Zalo cho chuyên viên.", go:"Nhắn Zalo ngay", src:"bấm Đăng ký nhận bảng giá"}
};
function zqTypes(proj, unit){
  $("zqTypes").innerHTML=unitsOf(PROJECTS.find(p=>p.name===proj)).map(u=>`<label><input type="checkbox" name="type" value="${esc(u)}">${esc(u)}</label>`).join("");
  if(unit) $("zqForm").querySelectorAll('input[name="type"]').forEach(i=>{ i.checked=i.value.toLowerCase()===unit.toLowerCase(); });
}
function openZQ(o){
  const T=ZQ_TXT[o.mode]||ZQ_TXT.zalo, z=digits(P.zalo||P.phone);
  ZQ={href:o.href||(z?`https://zalo.me/${z}`:""),msg:o.msg||"",project:o.project||"",mode:o.mode};
  $("zqForm").hidden=false; $("zqDone").hidden=true; $("zqErr").hidden=true; $("zqForm").reset();
  $("zqT").textContent=T.t; $("zqS").textContent=T.s; $("zqBtn").textContent=T.b; $("zqBtn").className=T.cls; $("zqDoneT").textContent=T.done; $("zqGo").textContent=T.go; $("zqGo").hidden=!ZQ.href;
  $("zqProj").textContent=ZQ.project?("Dự án "+ZQ.project):"Nhận bảng giá và chính sách mới nhất";
  const pick=$("zqPick"); pick.hidden=!!ZQ.project||!PROJECTS.length;
  if(!pick.hidden) $("zq-proj").innerHTML=`<option value="">Chọn dự án (không bắt buộc)</option>`+PROJECTS.map(p=>`<option>${esc(p.name)}</option>`).join("");
  zqTypes(ZQ.project, o.unit);
  if(o.need) $("zqForm").elements.note.value=o.need;
  const d=$("zq"); if(d.showModal) d.showModal(); else d.setAttribute("open",""); setTimeout(()=>$("zq-phone").focus(),50);
}
$("zq-proj").addEventListener("change", e=>{ ZQ.project=e.target.value; zqTypes(ZQ.project); });
document.addEventListener("click", e=>{
  const a=e.target.closest("[data-zmsg]");
  if(a && !a.closest("#zq")){ e.preventDefault();
    const proj=a.dataset.proj||(PROJECTS.find(p=>a.dataset.zmsg.includes(p.name))||{}).name||"";
    return openZQ({mode:"zalo",href:a.href,msg:a.dataset.zmsg,project:proj,unit:(a.dataset.zmsg.match(/căn (Studio|\dPN)/i)||[])[1]||""}); }
  /* mọi nút đăng ký / nhận bảng giá → mở cửa sổ điền thông tin ngay tại chỗ */
  const r=e.target.closest('a[href="#nhan-thong-tin"],a[href="/#nhan-thong-tin"],[data-reg]');
  if(r && !r.closest("#zq")){ e.preventDefault(); e.stopImmediatePropagation();
    const op=r.closest(".acts")?.querySelector("[data-open]"), bySlug=op?(PROJECTS.find(p=>slug(p.name)===op.dataset.open)||{}).name:"";
    const proj=r.dataset.proj||bySlug||($("pd").open?CUR_PROJ:"")||"";
    openZQ({mode:"reg",project:proj,need:r.dataset.need||""}); }
}, true);
$("zqClose").addEventListener("click", ()=>{ const d=$("zq"); if(d.close) d.close(); else d.removeAttribute("open"); });
$("zq").addEventListener("click", e=>{ if(e.target.id==="zq"){ const d=$("zq"); if(d.close) d.close(); else d.removeAttribute("open"); } });
$("zqForm").addEventListener("submit", async e=>{
  e.preventDefault();
  const f=new FormData(e.target), err=$("zqErr"), btn=$("zqBtn");
  const phone=digits(f.get("phone")), name=String(f.get("name")||"").trim(), types=f.getAll("type"), note=String(f.get("note")||"").trim();
  err.hidden=true;
  if(!/^0\d{9,10}$/.test(phone)){ err.textContent="Số điện thoại chưa đúng, anh chị kiểm tra lại giúp."; err.hidden=false; $("zq-phone").focus(); return; }
  if(!name){ err.textContent="Anh chị nhập giúp họ và tên."; err.hidden=false; $("zq-name").focus(); return; }
  if(!types.length && !note && ZQ.mode!=="reg"){ err.textContent="Anh chị chọn giúp loại căn quan tâm."; err.hidden=false; return; }
  ZQ.types=types;
  const need=[types.length?"Nhu cầu: "+types.join(", "):"", note].filter(Boolean).join(". ");
  btn.disabled=true; btn.textContent="Đang gửi…";
  try{
    const r=await fetch(API,{method:"POST",body:JSON.stringify({action:"lead",name,phone,project:ZQ.project,message:(need?need+" ":"")+"("+(ZQ_TXT[ZQ.mode]||ZQ_TXT.zalo).src+")",website:f.get("website")})});
    const j=await r.json(); if(!j.ok) throw new Error(j.error); track("generate_lead",{form:"zalo_nhanh",project:String(ZQ.project||"")});
    ZQ.msg=`Chào anh, em là ${name}${types.length?`, quan tâm căn ${types.join("/")}`:""}${ZQ.project?` dự án ${ZQ.project}`:""}. Anh gửi em bảng giá, mặt bằng và chính sách bán hàng mới nhất nhé. SĐT của em: ${phone}.`;
    $("zqGo").href=ZQ.href; $("zqForm").hidden=true; $("zqDone").hidden=false;
  }catch(x){ err.textContent=P.phone?`Chưa gửi được. Anh chị gọi trực tiếp ${fmtPhone(P.phone)} giúp tôi.`:"Chưa gửi được, anh chị thử lại sau ít phút."; err.hidden=false; }
  finally{ btn.disabled=false; btn.textContent=(ZQ_TXT[ZQ.mode]||ZQ_TXT.zalo).b; }
});
$("zqGo").addEventListener("click", ()=>{ try{ navigator.clipboard.writeText(ZQ.msg).then(()=>toast("Đã chép sẵn tin nhắn — dán vào Zalo để gửi"),()=>{}); }catch(err){} });

/* khung nhận bảng giá đầy đủ ngay trong trang dự án — khách chỉ cần SĐT + tên (03/12/2026) */
function renderLead(p){
  const n=hotRows(p).length, soon=/sắp/i.test(p.badge||"");
  $("pdLead").innerHTML=`<div><h4>Nhận bảng giá đầy đủ ${esc(p.name)}</h4><ul>
    <li>${soon?"Thông tin giá và chính sách ngay khi mở bán":"Bảng giá toàn bộ căn đang mở bán"+(n?", không chỉ "+n+" căn ở trên":"")}</li>
    <li>Chính sách, ưu đãi và hỗ trợ lãi suất mới nhất</li>
    <li>Mặt bằng, dòng tiền thanh toán theo căn anh chị chọn</li></ul></div>
  <form id="plForm" novalidate><input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="Số điện thoại" aria-label="Số điện thoại">
    <input name="name" autocomplete="name" placeholder="Họ và tên" aria-label="Họ và tên">
    <input name="website" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
    <label class="pl-al"><input type="checkbox" name="alert" value="1" checked><span>Báo tôi qua Zalo khi ${esc(p.name)} có căn giá tốt mới hoặc chính sách mới</span></label>
    <p class="err" hidden></p><button class="btn zalo" type="submit">Gửi cho tôi qua Zalo</button>
    <p class="pl-s">Chỉ dùng để gửi bảng giá và tư vấn, không chia sẻ cho bên thứ ba.</p></form>`;
}
document.addEventListener("submit", async e=>{
  if(e.target.id!=="plForm") return; e.preventDefault();
  const fm=e.target, f=new FormData(fm), err=fm.querySelector(".err"), btn=fm.querySelector("button");
  const phone=digits(f.get("phone")), name=String(f.get("name")||"").trim(); err.hidden=true;
  if(!/^0\d{9,10}$/.test(phone)){ err.textContent="Số điện thoại chưa đúng, anh chị kiểm tra lại giúp."; err.hidden=false; fm.elements.phone.focus(); return; }
  if(!name){ err.textContent="Anh chị nhập giúp họ và tên."; err.hidden=false; fm.elements.name.focus(); return; }
  btn.disabled=true; btn.textContent="Đang gửi…";
  try{
    const r=await fetch(API,{method:"POST",body:JSON.stringify({action:"lead",name,phone,project:CUR_PROJ,message:"Xin bảng giá đầy đủ"+(f.get("alert")?". Đăng ký nhận tin căn giá tốt / chính sách mới":"")+" (khung Nhận bảng giá đầy đủ trên trang dự án)",website:f.get("website")})});
    const j=await r.json(); if(!j.ok) throw new Error(j.error); track("generate_lead",{form:"bang_gia_du_an",project:String(CUR_PROJ||""),alert:f.get("alert")?1:0});
    const z=digits(P.zalo||P.phone), msg=`Chào anh, em là ${name}, quan tâm dự án ${CUR_PROJ}. Anh gửi em bảng giá đầy đủ, mặt bằng và chính sách mới nhất nhé. SĐT của em: ${phone}.`;
    fm.outerHTML=`<div class="pl-done"><b>Đã nhận thông tin</b><span>Chuyên viên sẽ gửi bảng giá qua Zalo số ${esc(fmtPhone(phone))} trong ít phút.</span>${z?`<a data-nosnippet class="btn zalo" id="plGo" href="https://zalo.me/${z}" target="_blank" rel="noopener">Mở Zalo nhắn ngay</a>`:""}</div>`;
    const go=$("plGo"); if(go) go.addEventListener("click",()=>{ try{ navigator.clipboard.writeText(msg).then(()=>toast("Đã chép sẵn tin nhắn — dán vào Zalo để gửi"),()=>{}); }catch(x){} });
  }catch(x){ err.textContent=P.phone?`Chưa gửi được. Anh chị gọi trực tiếp ${fmtPhone(P.phone)} giúp tôi.`:"Chưa gửi được, anh chị thử lại sau ít phút."; err.hidden=false; btn.disabled=false; btn.textContent="Gửi cho tôi qua Zalo"; }
});

/* so sánh dự án (03/12/2026) */
let CMP=[];
const cmpBest = p => { const h=hotRows(p).slice().sort((a,b)=>hotNum(a)-hotNum(b))[0]; if(h) return {v:hotNum(h), t:fmtTy(hotNum(h)), s:[h.type,h.area.split("·")[0].trim()].filter(Boolean).join(" · ")}; const a=prices(p); return a.length?{v:Math.min(...a), t:"từ "+fmtTy(Math.min(...a)), s:""}:null; };
const cmpInfo = (p, re) => ((pairs(p.info).find(([k])=>re.test(k))||[])[1]||"");
/* so sánh theo loại căn: Studio, 1PN, 2PN... (05/12/2026) */
let CMPT="";
const bedOf = t => { t=String(t||""); if(/biệt thự|song lập|đơn lập/i.test(t)) return "Biệt thự"; if(/liền kề|nhà phố|shophouse/i.test(t)) return "Liền kề"; if(/studio/i.test(t)) return "Studio"; const m=t.match(/(\d)\s*PN/i); return m?m[1]+"PN":""; };
const BED_ORDER=["Studio","1PN","2PN","3PN","4PN","5PN","Liền kề","Biệt thự"];
const areaNum = r => { const m=String(r.area||"").match(/(\d+(?:[.,]\d+)?)\s*m/); return m?parseFloat(m[1].replace(",",".")):0; };
const fmtM2 = n => String(Math.round(n*10)/10).replace(".",",")+" m²";
function renderCompare(){
  if(!PROJECTS.length) return;
  const names=PROJECTS.map(p=>p.name);
  try{ const q=sessionStorage.getItem("cmp1"); if(q){ sessionStorage.removeItem("cmp1"); CMP=[q,...CMP.filter(x=>x!==q)].slice(0,2); window.__cmpGo=1; setTimeout(()=>{ window.__cmpGo=0; },5000); } }catch(x){}
  CMP=CMP.filter(n=>names.includes(n)).slice(0,2);
  if(CMP.filter(Boolean).length<2){ const def=PROJECTS.filter(p=>cmpBest(p)&&!/sắp/i.test(p.badge||"")).sort((a,b)=>cmpBest(a).v-cmpBest(b).v).map(p=>p.name); const have=CMP.filter(Boolean); CMP=[...have,...def.filter(n=>!have.includes(n))].slice(0,2); }
  $("cmpPick").innerHTML=[0,1].map(k=>`<select data-k="${k}" aria-label="Dự án thứ ${k+1}"><option value="">Chọn dự án</option>${names.map(n=>`<option${CMP[k]===n?" selected":""}>${esc(n)}</option>`).join("")}</select>`).join("");
  const L=CMP.map(n=>PROJECTS.find(p=>p.name===n)).filter(Boolean);
  if(!L.length){ $("cmp").innerHTML=`<tbody><tr><td>Chọn dự án để so sánh.</td></tr></tbody>`; return; }
  $("cmp").style.minWidth=""; /* 2 dự án: vừa màn hình, không vuốt ngang */
  const beds=BED_ORDER.filter(b=>L.some(p=>hotRows(p).some(r=>bedOf(r.type)===b)));
  if(CMPT && !beds.includes(CMPT)) CMPT="";
  $("cmpBed").innerHTML = beds.length ? `<span>Loại căn</span>`+["",...beds].map(b=>`<button type="button" data-bed="${esc(b)}" aria-pressed="${b===CMPT}">${b?esc(b):"Tất cả"}</button>`).join("") : "";
  const best=L.map(cmpBest), lo=Math.min(...best.filter(Boolean).map(b=>b.v));
  const loan=p=>String(p.loan||"").split(/\s*\|\s*/);
  const row=(h,f)=>`<tr><th scope="row">${h}</th>${L.map(f).join("")}</tr>`;
  const td=v=>`<td>${v?esc(v):"<small>Đang cập nhật</small>"}</td>`;
  const bedRows = p => hotRows(p).filter(r=>bedOf(r.type)===CMPT);
  const bb = L.map(p=>bedRows(p).slice().sort((a,b)=>hotNum(a)-hotNum(b))[0]||null), blo=Math.min(...bb.filter(Boolean).map(hotNum));
  const bedHtml = !CMPT ? "" : row(`Căn ${esc(CMPT)} giá tốt nhất`,(p,k)=>{ const r=bb[k]; if(!r) return `<td><small>Chưa có căn ${esc(CMPT)} trong quỹ căn tốt – nhắn Zalo để hỏi</small></td>`; const win=L.length>1&&bb.filter(Boolean).length>1&&hotNum(r)===blo; return `<td class="${win?"best":""}"><span class="pr">${esc(fmtTy(hotNum(r)))}</span><small>${esc([r.type,r.area.split("·")[0].trim()].filter(Boolean).join(" · "))}</small>${win?`<span class="tag">Giá tốt hơn</span>`:""}</td>`; })
    + row(`Diện tích ${esc(CMPT)}`,p=>{ const a=bedRows(p).map(areaNum).filter(Boolean); if(!a.length) return td(""); const mn=Math.min(...a), mx=Math.max(...a); return td(mn===mx?fmtM2(mn):fmtM2(mn).replace(" m²","")+" – "+fmtM2(mx)); })
    + row("Giá / m²",(p,k)=>{ const r=bb[k], a=r&&areaNum(r); return td(r&&a&&hotNum(r)<1e8?"~"+String(Math.round(hotNum(r)/a*1000*10)/10).replace(".",",")+" triệu/m²":""); })
    + row(`Các căn ${esc(CMPT)} tốt`,p=>{ const rs=bedRows(p).sort((a,b)=>hotNum(a)-hotNum(b)); return rs.length?`<td>${rs.map(r=>`<div>${esc(fmtTy(hotNum(r)))}<span class="sub2">${esc([r.type,r.area.split("·")[0].trim(),r.floor?"tầng "+r.floor:"",r.dir].filter(Boolean).join(" · "))}</span></div>`).join("")}</td>`:td(""); });
  $("cmp").innerHTML=`<thead><tr><th></th>${L.map(p=>`<th scope="col">${img(p.image)?`<img src="${esc(img(p.image))}" alt="Phối cảnh ${esc(p.name)}" loading="lazy">`:""}<b>${esc(p.name)}</b></th>`).join("")}</tr></thead><tbody>
  ${bedHtml}${CMPT?"":row("Căn giá tốt nhất",(p,k)=>{ const b=best[k]; return b?`<td class="${L.length>1&&b.v===lo?"best":""}"><span class="pr">${esc(b.t)}</span>${b.s?`<small>${esc(b.s)}</small>`:""}${L.length>1&&b.v===lo?`<span class="tag">Giá tốt nhất</span>`:""}</td>`:`<td><small>Chưa có giá – liên hệ</small></td>`; })}
  ${row("Giá theo loại căn",p=>td((p.price||"").split(/\s*·\s*/).join(" · ")))}
  ${row("Trạng thái",p=>td(p.badge))}
  ${row("Vị trí",p=>td([p.location,regionOf(p)].filter(Boolean).filter((x,k,a)=>!(k&&a[0].includes(x))).join(" · ")))}
  ${row("Loại sản phẩm",p=>td(p.type))}
  ${row("Vốn ban đầu",p=>td(p.von))}
  ${row("Ngân hàng cho vay",p=>td(parseFloat(loan(p)[0])?"Đến "+parseFloat(loan(p)[0])+"% giá trị căn":""))}
  ${row("Hỗ trợ lãi suất",p=>td(loan(p)[2]||""))}
  ${row("Bàn giao",p=>td(p.handover))}
  ${row("Pháp lý",p=>td(p.legal))}
  ${row("Chủ đầu tư",p=>td(cmpInfo(p,/chủ đầu tư/i)))}
  ${row("",p=>`<td><div class="acts2"><a data-nosnippet class="btn line" href="/${slug(p.name)}" data-open="${esc(slug(p.name))}">Xem chi tiết</a>${zaloBtn(p)}</div></td>`)}
  </tbody>`;
}
$("cmpBed").addEventListener("click", e=>{ const b=e.target.closest("[data-bed]"); if(!b) return; CMPT=b.dataset.bed; renderCompare(); try{ track("compare_bed",{bed:CMPT||"all"}); }catch(x){} });
$("cmpPick").addEventListener("change", e=>{ const s=e.target.closest("select"); if(!s) return; CMP[+s.dataset.k]=s.value; CMP=[...CMP]; renderCompare(); });
$("pdCmp").addEventListener("click", e=>{ e.preventDefault(); const n=CUR_PROJ; CMP=[n,...CMP.filter(x=>x&&x!==n)].slice(0,2); renderCompare(); try{ if(document.querySelector(".seo-proj")) sessionStorage.setItem("cmp1",n); }catch(x){} PUSHED=false; goHome("#so-sanh"); $("so-sanh").scrollIntoView(); });

/* đăng ký nhận tin khi có căn giá tốt / chính sách mới — khách vào Sổ Khách Hàng (03/12/2026) */
const AL_BUD=["Dưới 3 tỷ","3 – 5 tỷ","5 – 10 tỷ","Trên 10 tỷ"];
function alertHtml(proj){
  const chips=(name,arr)=>`<div class="chips2${name==="proj"?" pj":""}">${arr.map(v=>`<label><input type="checkbox" name="${name}" value="${esc(v)}"><span>${esc(v)}</span></label>`).join("")}</div>`;
  const head=proj
    ? `<div><h4><span class="bell" aria-hidden="true">🔔</span>Báo tôi khi ${esc(proj)} có căn giá tốt mới</h4><p>Có căn giá tốt hơn các căn trên hoặc chính sách mới, chuyên viên nhắn Zalo cho anh chị ngay.</p></div>`
    : (()=>{ const ex=PROJECTS.map(p=>({p,r:hotRows(p)[0]})).find(x=>x.r); const sample=ex?`<div class="al-msg"><small>Ví dụ tin nhắn Zalo anh chị sẽ nhận</small><p><b>${esc(ex.p.name)}</b>: căn ${esc(ex.r.type)} · ${esc(ex.r.area)}, giá thanh toán sớm <b>${esc(ex.r.price)}</b>. Anh chị muốn xem mặt bằng và bảng tính không ạ?</p></div>`:"";
      return `<div class="al-side"><span class="al-kick">Miễn phí · qua Zalo</span><h3><span class="bell" aria-hidden="true">🔔</span>Báo tôi khi có căn giá tốt mới</h3><p>Quỹ căn và chính sách thay đổi hằng tuần, căn đẹp giá tốt thường hết nhanh. Chọn dự án và mức tài chính, chuyên viên nhắn Zalo cho anh chị trước.</p><ul class="al-pts"><li>Căn giá tốt mới mở bán đúng dự án anh chị chọn</li><li>Chính sách, chiết khấu mới khi chủ đầu tư công bố</li><li>Chỉ nhắn khi có tin phù hợp, không gọi làm phiền</li></ul>${sample}</div>`; })();
  return head+`<form class="alF" data-ap="${esc(proj||"")}" novalidate>
    ${proj?"":`<p class="al-l">Dự án quan tâm (không chọn = tất cả)<span class="al-sw"> · vuốt ngang để xem thêm</span></p>${chips("proj",PROJECTS.map(p=>p.name))}<p class="al-l">Tài chính dự kiến</p>${chips("bud",AL_BUD)}`}
    <div class="row2"><input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="Số điện thoại Zalo" aria-label="Số điện thoại Zalo"><input name="name" autocomplete="name" placeholder="Họ và tên" aria-label="Họ và tên"></div>
    <input name="website" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
    <p class="err" hidden></p><button class="btn gold" type="submit">Đăng ký nhận tin</button>
    <span class="al-s">Chỉ nhắn khi có căn tốt hoặc chính sách mới. Không gọi làm phiền, không chia sẻ thông tin.</span></form>`;
}
function renderAlert(){ const h=$("alHome"), k=PROJECTS.map(p=>p.name).join("|"); if(!h||!PROJECTS.length||h.dataset.k===k||h.querySelector(".al-done")) return; h.dataset.k=k; h.innerHTML=alertHtml(""); }
document.addEventListener("submit", async e=>{
  const fm=e.target; if(!fm.classList||!fm.classList.contains("alF")) return; e.preventDefault();
  const f=new FormData(fm), err=fm.querySelector(".err"), btn=fm.querySelector("button");
  const phone=digits(f.get("phone")), name=String(f.get("name")||"").trim(); err.hidden=true;
  if(!/^0\d{9,10}$/.test(phone)){ err.textContent="Số điện thoại chưa đúng, anh chị kiểm tra lại giúp."; err.hidden=false; fm.elements.phone.focus(); return; }
  if(!name){ err.textContent="Anh chị nhập giúp họ và tên."; err.hidden=false; fm.elements.name.focus(); return; }
  const projs=fm.dataset.ap?[fm.dataset.ap]:f.getAll("proj"), bud=f.getAll("bud");
  const project=projs.length?projs.join(", "):"Tất cả dự án";
  const msg=["Đăng ký nhận tin căn giá tốt / chính sách mới", bud.length?"Tài chính: "+bud.join(", "):""].filter(Boolean).join(". ")+" (khung Báo tôi khi có căn giá tốt)";
  btn.disabled=true; btn.textContent="Đang gửi…";
  try{
    const r=await fetch(API,{method:"POST",body:JSON.stringify({action:"lead",name,phone,project,message:msg,website:f.get("website")})});
    const j=await r.json(); if(!j.ok) throw new Error(j.error); track("generate_lead",{form:"bao_can_gia_tot",project:String(project||"")});
    fm.outerHTML=`<div class="al-done"><b>Đã đăng ký nhận tin</b><span>Khi ${projs.length===1?esc(projs[0]):"dự án anh chị chọn"} có căn giá tốt hoặc chính sách mới, chuyên viên sẽ nhắn Zalo số ${esc(fmtPhone(phone))}.</span></div>`;
  }catch(x){ err.textContent=P.phone?`Chưa gửi được. Anh chị gọi trực tiếp ${fmtPhone(P.phone)} giúp tôi.`:"Chưa gửi được, anh chị thử lại sau ít phút."; err.hidden=false; btn.disabled=false; btn.textContent="Đăng ký nhận tin"; }
});

/* chủ đầu tư: tên gọn để lọc */
const DEV_NAME={masterise:"Masterise Homes",vinhomes:"Vinhomes",gamuda:"Gamuda Land",mik:"MIK Group",sunshine:"Sunshine Group",alumi:"Xuân Cầu Holdings",iconia:"MIC"};
const devOf = p => { const k=themeOf(p); if(DEV_NAME[k]) return DEV_NAME[k]; const v=((pairs(p.info).find(([k])=>/chủ đầu tư/i.test(k))||[])[1]||"").split(/\s*[·(]/)[0].trim(); return v||"Khác"; };
let dev="", kind="", stt="", pjq="";
const kindOf = p => { const t=(p.type||"")+" "+(p.price||""), k=[]; if(/căn hộ|chung cư|studio|\dPN|duplex|penthouse/i.test(t)) k.push("Cao tầng"); if(/liền kề|shophouse|biệt thự|nhà phố|thấp tầng/i.test(t)) k.push("Thấp tầng"); return k; };
const stOf = p => /sắp/i.test(p.badge||"")?"Sắp mở bán":/đang mở bán/i.test(p.badge||"")?"Đang mở bán":"";

/* đo lường: lượt để lại số, bấm gọi, bấm Zalo — không gửi tên/số điện thoại của khách */
function track(ev,params){ try{ if(window.gtag) gtag("event",ev,params||{}); }catch(_){} }
document.addEventListener("click", e=>{ const a=e.target.closest&&e.target.closest('a[href^="tel:"],a[href*="zalo.me/"]'); if(!a) return;
  const pj=(document.querySelector("#pd[open] #pdTitle")||{}).textContent||"";
  track(a.href.startsWith("tel:")?"click_call":"click_zalo",{project:pj.trim().slice(0,80),link_text:(a.textContent||"").trim().slice(0,40)}); }, true);
function renderProjects(list){
  PROJECTS=list; fillLoanProjects(list);
  /* lọc liên động: mỗi nhóm chỉ hiện lựa chọn còn có dự án khi áp dụng 2 nhóm kia (07/12/2026) */
  /* bộ lọc kiểu SalePro (08/12/2026): tìm kiếm + chủ đầu tư, khu vực (tỉnh), loại hình, trạng thái, mức giá — liên động */
  const nq=t=>String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/gi,"d").toLowerCase();
  const F={dev:p=>!dev||devOf(p)===dev, reg:p=>region==="Tất cả"||regionOf(p)===region, kind:p=>!kind||kindOf(p).includes(kind), st:p=>!stt||stOf(p)===stt, bud:p=>inBudgetK(p,budget), q:p=>!pjq||nq(p.name+" "+(p.location||"")+" "+devOf(p)).includes(nq(pjq))};
  const pool=skip=>list.filter(p=>Object.keys(F).every(k=>k===skip||F[k](p)));
  const regs=["Tất cả",...new Set(list.map(regionOf))];
  const opt=(id,all,vals,cur,cnt)=>{ const el=$(id); el.innerHTML=`<option value="">${esc(all)}</option>`+vals.filter(v=>v===cur||cnt(v)>0).map(v=>`<option value="${esc(v)}"${v===cur?" selected":""}>${esc(v)} (${cnt(v)})</option>`).join(""); el.value=cur; el.classList.toggle("on",!!cur); };
  const pD=pool("dev"), pR=pool("reg"), pK=pool("kind"), pS=pool("st"), pB=pool("bud");
  opt("fDev","Chủ đầu tư",[...new Set(list.map(devOf))].sort((x,y)=>pD.filter(p=>devOf(p)===y).length-pD.filter(p=>devOf(p)===x).length),dev,v=>pD.filter(p=>devOf(p)===v).length);
  opt("fReg","Khu vực",regs.slice(1),region==="Tất cả"?"":region,v=>pR.filter(p=>regionOf(p)===v).length);
  opt("fKind","Loại hình",["Cao tầng","Thấp tầng"],kind,v=>pK.filter(p=>kindOf(p).includes(v)).length);
  opt("fSt","Trạng thái",["Đang mở bán","Sắp mở bán"],stt,v=>pS.filter(p=>stOf(p)===v).length);
  { const el=$("fBud"); el.innerHTML=`<option value="0">Mức giá</option>`+BUDGETS.slice(1).map((x,k)=>[x,k+1]).filter(([,k])=>k===budget||pB.some(p=>inBudgetK(p,k))).map(([x,k])=>`<option value="${k}"${k===budget?" selected":""}>${esc(x[0])}</option>`).join(""); el.value=String(budget); el.classList.toggle("on",!!budget); }
  const nReg=r=>list.filter(p=>regionOf(p)===r).length;
  const allP=list.flatMap(prices); /* số liệu nhanh dưới tiêu đề (01/12/2026) */
const SIC=["<svg class=\"ic\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"><path d=\"M4 21V7l8-4 8 4v14M9 21v-6h6v6M8 10h.01M12 10h.01M16 10h.01\"/></svg>","<svg class=\"ic\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"><path d=\"M12 21s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z\"/><circle cx=\"12\" cy=\"9\" r=\"2.5\"/></svg>","<svg class=\"ic\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"><path d=\"M3 12l9-9h8v8l-9 9z\"/><circle cx=\"16\" cy=\"8\" r=\"1.3\"/></svg>","<svg class=\"ic\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"><path d=\"M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18\"/></svg>"];
  $("pjStats").innerHTML=[[list.length,"dự án đang phân phối"],[regs.length-1,"tỉnh, thành"],(hm=>hm<1e9?["từ "+fmtTy(hm),"giá thanh toán sớm"]:allP.length?["từ "+fmtTy(Math.min(...allP)),"giá thanh toán sớm"]:null)(Math.min(1e9,...list.flatMap(p=>hotRows(p).filter(r=>!isLK(r)).map(hotNum)))),["70%","ngân hàng cho vay đến"]].filter(Boolean).map(([b,t],i)=>`<div>${SIC[i]||""}<b>${esc(b)}</b><span>${esc(t)}</span></div>`).join("");
  let shown=list.map((p,i)=>({p,i})).filter(x=>Object.keys(F).every(k=>F[k](x.p)));
  /* xếp dự án theo tỉnh, có dòng tiêu đề khu vực */
  const g0=regionOf;
  /* tỉnh chỉ có 1 dự án → gộp chung 1 nhóm cuối cho đỡ trống */
  const lone=[...new Set(shown.map(x=>g0(x.p)))].filter(g=>shown.filter(x=>g0(x.p)===g).length===1);
  const LONE=lone.length>1?lone.join(" · "):"", grpOf=p=>LONE&&lone.includes(g0(p))?LONE:g0(p);
  const rOrd=[...new Set(shown.map(x=>regionOf(x.p)))], gReg=g=>regionOf(shown.find(x=>grpOf(x.p)===g).p);
  const gOrder=[...new Set(shown.map(x=>grpOf(x.p)))].sort((a,b)=>((a===LONE)-(b===LONE))||(rOrd.indexOf(gReg(a))-rOrd.indexOf(gReg(b)))||((a===gReg(a)?0:1)-(b===gReg(b)?0:1))), useG=gOrder.length>1;
  if(useG) shown=gOrder.flatMap(g=>shown.filter(x=>grpOf(x.p)===g));
  $("pjCount").innerHTML=`Đang hiển thị <b>${shown.length}</b> / ${list.length} dự án`;
  $("projects").innerHTML = shown.length ? shown.map(({p,i},k)=>{
    const g=grpOf(p), gh=useG&&(k===0||grpOf(shown[k-1].p)!==g)?`<div class="pj-grp"><i>Khu vực</i><b>${esc(g)}</b><span>${shown.filter(x=>grpOf(x.p)===g).length} dự án</span></div>`:"";
    const cover=cw(img(p.image)); const tags=[p.badge?`<span class="hot">${esc(p.badge)}</span>`:"", (p.type&&!p.badge)?`<span>${esc(p.type.split("·")[0].trim())}</span>`:"", p.handover?`<span class="gold">Bàn giao ${esc(p.handover.replace(/^dự kiến\s*/i,""))}</span>`:""].join("");
    return gh+`<a class="card reveal" style="--d:${(shown.findIndex(x=>x.i===i)%3)*110}ms" href="/${slug(p.name)}" data-i="${i}" aria-label="Xem chi tiết ${esc(p.name)}">
      ${cover?`<img src="${esc(cover)}" alt="Phối cảnh dự án ${esc(p.name)}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'ph'}))">`:`<div class="ph"></div>`}
      <div class="tags">${tags}</div>
      <div class="txt"><h3>${esc(p.name)}</h3>${p.location?`<div class="loc">${I.pin}<span>${esc(p.location)}</span></div>`:""}${typePrices(p)||`<div class="price">${priceTxt(p)}</div>`}${vonTxt(p)}<span class="more">Xem chi tiết ${I.arrow}</span></div></a>`;}).join("")
    : (budget||dev||kind||stt||pjq||region!=="Tất cả") ? `<p class="lead">Chưa có dự án phù hợp bộ lọc này — liên hệ để được tư vấn căn phù hợp.</p>` : `<p class="lead">Danh sách dự án đang được cập nhật.</p>`;
  $("lf-project").innerHTML=`<option value="">Chưa chọn, cần tư vấn</option>`+list.map(p=>`<option>${esc(p.name)}</option>`).join("");
  $("footProj").innerHTML=list.map((p,i)=>`<a href="/${slug(p.name)}" data-i="${i}">${esc(p.name)}</a>`).join("");
  observe(); renderStats(); renderHero(list); renderHeroV(list); renderHot(list); renderCompare(); renderAlert();
}
/* chính sách: "@ ghi chú", "+ ưu đãi", còn lại "Tên | Nổi bật | Mốc: giá trị; Mốc: giá trị" */
/* gộp các đợt liền nhau cùng % ("Đợt 2 · 20/02/2027: 5%" … "Đợt 8 · 20/01/2029: 5%") thành 1 mốc: "5% mỗi đợt · Đợt 2 – 8 · cách nhau khoảng 4 tháng" */
function groupSteps(steps){
  const out=[], dt=s=>{ const m=/^Đợt\s*(\d+)\s*·\s*(\d{1,2})\/(\d{1,2})\/(\d{4})$/i.exec(s.k); return m?{n:m[1],t:+m[4]*12+(+m[3])}:null; };
  const base=v=>String(v).replace(/\s*\([^)]*\)/g,"").trim(), notes=v=>(String(v).match(/\(([^)]*)\)/g)||[]).map(x=>x.slice(1,-1));
  steps.forEach(s=>{ const d=dt(s), L=out[out.length-1];
    if(d&&L&&L.g&&L.b===base(s.v)){ L.g.push(d); L.nt.push(...notes(s.v)); } else out.push(d?{k:s.k,v:s.v,b:base(s.v),g:[d],nt:notes(s.v)}:s); });
  return out.map(s=>{ if(!s.g||s.g.length<3) return s.g?{k:s.k,v:s.v}:s;
    const gaps=s.g.slice(1).map((d,i)=>d.t-s.g[i].t), cnt={}; gaps.forEach(x=>cnt[x]=(cnt[x]||0)+1);
    const mo=+Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0], same=gaps.every(x=>x===mo);
    return {k:`Đợt ${s.g[0].n} – ${s.g[s.g.length-1].n} · cách nhau ${same?"":"khoảng "}${mo} tháng${s.nt.length?" ("+s.nt.join("; ")+")":""}`, v:s.b+" mỗi đợt"}; });
}
function renderPolicy(p){
  const L=lines(p.policy); const note=L.filter(l=>/^@/.test(l)).map(l=>l.replace(/^@\s*/,"")).join(" · ");
  const perks=L.filter(l=>/^\+/.test(l)).map(l=>l.replace(/^\+\s*/,""));
  const plans=L.filter(l=>!/^[@+]/.test(l)).map(l=>{ const a=l.split(/\s*\|\s*/); return {name:a[0], badge:a[1]||"", steps:(a[2]||"").split(/\s*;\s*/).filter(Boolean).map(s=>{ const i=s.indexOf(":"); return i>0?{k:s.slice(0,i).trim(),v:s.slice(i+1).trim()}:{k:"",v:s.trim()}; })}; });
  $("pdPolBox").hidden=!plans.length&&!perks.length; $("pdPolT").textContent="Chính sách bán hàng "+p.name;
  $("pdPolNote").textContent=note; $("pdPolNote").hidden=!note;
  $("pdPol").innerHTML=plans.map(x=>`<div class="pl"><div class="pl-h"><b>${esc(x.name)}</b>${x.badge?`<span>${esc(x.badge)}</span>`:""}</div><div class="pl-s">${groupSteps(x.steps.filter(s=>!INFO_RE.test(s.k))).map(s=>`<div${String(s.v).length>40?' class="wide"':""}><b>${esc(s.v)}</b><small>${esc(s.k)}</small></div>`).join("")}</div>${polInfo(x.steps.filter(s=>INFO_RE.test(s.k)))}</div>`).join("");
  $("pdPerk").innerHTML=perks.map(t=>`<li>${esc(t)}</li>`).join("");
}
/* các dòng "Hỗ trợ lãi / Phí trả nợ trước hạn / Giá áp dụng" → danh sách lời thường bên dưới đường mốc */
var INFO_RE=/^(Hỗ trợ lãi|Phí trả nợ|Giá áp dụng)/i;
function polInfo(L){
  if(!L.length) return "";
  const li=[];
  L.forEach(s=>{ const v=s.v;
    if(/^Hỗ trợ lãi/i.test(s.k)){
      const z=/0%\s*(?:lãi(?: suất)?)?\s*((?:đến|trong)[^,;]*?(?:\([^)]*\))?)(?=,|;|$)/i.exec(v), af=/sau đó\s*(?:tối đa\s*)?([\d.,]+)%\/năm\s*trong\s*(\d+)\s*tháng/i.exec(v), g=/ân hạn gốc\s*(\d+)\s*tháng/i.exec(v);
      if(z) li.push(["Từ khi giải ngân "+z[1].replace(/đủ điều kiện /i,""),"0đ gốc · 0đ lãi"]);
      if(af) li.push([af[2]+" tháng tiếp theo",(g&&+g[1]>=+af[2]?"chưa trả gốc, ":"")+"chỉ trả lãi, tối đa "+af[1]+"%/năm (chủ đầu tư hỗ trợ phần vượt)"]);
      if(!z&&!af) li.push(["Hỗ trợ lãi",v]);
    } else if(/^Phí trả nợ/i.test(s.k)) li.push(["Trả nợ trước hạn",/^0%/.test(v)?v.replace(/^0%/,"miễn phí"):v]);
    else { const m=/cộng thêm\s*([\d.,]+%)\s*giá gốc/i.exec(v); li.push(["Giá áp dụng",m?"giá gốc + "+m[1]+"":v]); }
  });
  return `<ul class="pl-i">${li.map(([k,v])=>`<li><span>${esc(k)}</span><b>${esc(v)}</b></li>`).join("")}</ul>`;
}
function renderInfo(p){
  const base=[["Vị trí",p.location],["Khu vực",regionOf(p)],["Loại sản phẩm",p.type],["Pháp lý",p.legal],["Bàn giao",p.handover]].filter(x=>x[1]);
  const seen=new Set(base.map(x=>x[0].toLowerCase()));
  const all=base.concat(pairs(p.info).filter(([k,v])=>k&&v&&!seen.has(k.toLowerCase())));
  $("pdInfo").innerHTML=all.map(([k,v])=>`<div${k==="Vị trí"?' class="w"':""}><small>${esc(k)}</small><b>${esc(v)}</b></div>`).join("");
  $("pdIntroT").textContent="Giới thiệu dự án "+p.name;
}
function renderLoc(p){
  const L=pairs(p.loc).filter(([k,v])=>k&&v); const q=[p.name,p.location].filter(Boolean).join(", ");
  $("pdLocBox").hidden=!L.length&&!p.location; $("pdLocT").textContent="Vị trí và kết nối "+p.name;
  $("pdLoc").innerHTML=L.map(([k,v])=>`<li><b>${esc(k)}</b><span>${esc(v)}</span></li>`).join("");
  $("pdMap").innerHTML=q?`<iframe title="Bản đồ ${esc(p.name)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=14&output=embed"></iframe>`:"";
}
function renderProg(p){
  const L=lines(p.prog), urls=L.filter(l=>/^(https?:\/\/|\/img\/)/i.test(l)), txt=L.filter(l=>!/^(https?:\/\/|\/img\/)/i.test(l));
  $("pdProgBox").hidden=!L.length; $("pdProgT").textContent="Tiến độ xây dựng "+p.name+(txt[0]?" · "+txt[0]:"");
  $("pdProgTxt").innerHTML=txt.slice(1).map(t=>`<li>${esc(t)}</li>`).join("");
  $("pdProgImg").innerHTML=urls.map(u=>`<a href="${esc(safeUrl(u))}"><img src="${esc(safeUrl(u))}" alt="Tiến độ ${esc(p.name)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.closest('a').remove()"></a>`).join("");
}
let CALC={note:""};
function setupCalc(p){
  const a=String(p.loan||"").split(/\s*\|\s*/); const ltv=parseFloat(a[0])||(/(\d+)%/.exec(p.von||"")||[])[1]||70;
  const h=hotRows(p)[0]; const pr=h?hotNum(h):(prices(p).length?Math.min(...prices(p)):0);
  $("pdCalcBox").hidden=!pr; if(!pr) return;
  $("pc-price").value=String(pr).replace(".",","); $("pc-ltv").value=ltv; $("pc-rate").value=a[1]||"9,5"; $("pc-yrs").value=25;
  CALC.note=a[2]||""; $("pdCalcT").textContent="Tính khoản vay "+p.name;
  CALC.opts=calcOpts(p); CALC.sel=0; CALC.f=CALC.opts.length?CALC.opts[0].f:1; renderOpts(); pcalc();
}
/* Phương án thanh toán → hệ số giá so với giá gốc. Chỉ bật khi tính được giá của mọi phương án hiển thị,
   phương án tham chiếu là "Thanh toán sớm · Chiết khấu X%" (giá TTS ở bảng căn) và có phương án vay ghi rõ giá áp dụng. */
function calcOpts(p){
  const num=s=>parseFloat(String(s).replace(",","."));
  const rows=String(p.policy||"").split("\n").filter(l=>!/^\s*[@+]/.test(l)&&l.includes("|")).map(l=>{
    const [name,head="",txt=""]=l.split("|").map(s=>s.trim()); const all=head+" ; "+txt; let f=null;
    const up=/cộng thêm\s+(\d+(?:[.,]\d+)?)%\s*giá gốc/i.exec(all), ck=/Chiết khấu\s+(\d+(?:[.,]\d+)?)%(?!\s*\/)/i.exec(head);
    if(up) f=1+num(up[1])/100; else if(ck) f=1-num(ck[1])/100; else if(/^Giá gốc/i.test(head)) f=1;
    return {name,head,f,loan:/^Vay/i.test(name),txt,steps:optSteps(txt),sodo:/trừ vào tiền cọc/i.test(txt)};
  });
  const ref=rows.filter(r=>/^Thanh toán sớm/i.test(r.name)&&r.f!=null&&r.f<1);
  const ok=rows.filter(r=>r.f!=null);
  if(ref.length!==1||ok.length<2||!ok.some(r=>r.loan)) return [];
  CALC.plus=String(p.policy||"").split(/\n/).filter(l=>/^\s*\+/.test(l)).map(l=>l.replace(/^\s*\+\s*/,""));
  return [ref[0],...ok.filter(r=>r!==ref[0])];
}
/* "Ký HĐMB (7 ngày): 10% + 5% cọc; Sau 30 ngày: 15% + ngân hàng giải ngân 70%; ..." → các mốc khách tự đóng (% giá căn) */
function optSteps(txt){
  const pc=s=>(String(s).match(/\d+(?:[.,]\d+)?(?=%)/g)||[]).reduce((a,x)=>a+parseFloat(x.replace(",",".")),0);
  return String(txt).split(/\s*;\s*/).map(s=>{ const i=s.indexOf(": "); return i<0?null:[s.slice(0,i).trim(),s.slice(i+2).trim()]; }).filter(Boolean)
    .filter(([k])=>!/^(Đặt cọc|Hỗ trợ|Giá áp dụng|Phí trả nợ)/i.test(k))
    .map(([k,v])=>{ if(/trừ vào tiền cọc/i.test(v)) return null;
      let w=v.replace(/\([^)]*\)/g,""); const bank=pc((/ngân hàng giải ngân\s*[\d.,]+%/i.exec(w)||[""])[0]); const fee=pc((/[\d.,]+%\s*phí bảo trì/i.exec(w)||[""])[0]);
      w=w.replace(/ngân hàng giải ngân\s*[\d.,]+%/i,"").replace(/[\d.,]+%\s*phí bảo trì/i,"").replace(/VAT (?:phần\s*[\d.,]+%\s*cọc|của khoản cọc\s*[\d.,]+%)/i,"");
      return {k,own:pc(w),bank,fee,note:(/\(([^)]*)\)/.exec(v)||[])[1]||""}; }).filter(s=>s&&(s.own||s.bank||s.fee));
}
function fitText(o){
  const pre=o.steps.filter(s=>!/bàn giao|nhận sổ|cấp sổ/i.test(s.k)).reduce((a,s)=>a+s.own,0);
  if(o.loan) return "Chỉ cần tự trả "+String(pre).replace(".",",")+"% · "+o.head.replace(/^0% lãi/i,"không trả lãi");
  if(o.f<1&&!/^Thanh toán sớm/i.test(o.name)) return "Không cần vay · trả dần · "+o.head.replace(/^C/,"c");
  if(o.f<1) return "Có sẵn tiền · giá tốt nhất ("+o.head.toLowerCase()+")";
  const m=/(\d+)\s*tháng\/đợt\s*(\d+(?:[.,]\d+)?%)/i.exec(o.head);
  return "Không cần vay · trả dần"+(m?" "+m[2]+" mỗi "+m[1]+" tháng":" theo tiến độ");
}
function renderOpts(){
  const box=$("pcOpt"), O=CALC.opts||[]; box.hidden=O.length<2; if(box.hidden){ box.innerHTML=""; return; }
  const n=v=>{ const x=parseFloat(String(v).replace(/\s/g,"").replace(",",".")); return isFinite(x)?x:0; };
  const base=n($("pc-price").value)/CALC.f, cur=O[CALC.sel], price=base*cur.f*1e9, amt=p=>money(price*p/100), pf=p=>String(p).replace(".",",")+"%";
  /* gộp các đợt liền nhau cùng % thành 1 dòng */
  const rows=[]; cur.steps.forEach(s=>{ const L=rows[rows.length-1], d=/^Đợt\s*(\d+)\s*·\s*(.+)$/i.exec(s.k);
    rows.push(Object.assign({},s,d?{d:1,n1:d[1],t1:d[2],cnt:1}:{})); });
  let tOwn=0, tBank=0;
  const cell=(p,extra)=>p?`<b>${amt(p)}</b><i>${pf(p)}${extra||""}</i>`:`<span class="nil">–</span>`;
  const trs=rows.map(r=>{ const lab=r.d?`Đợt ${r.n1}`:r.k, sub=[r.d?`Chậm nhất ${r.t1}`:"", r.note].filter(Boolean).join(" · ");
    const k=r.cnt||1; tOwn+=(r.own*k+r.fee); tBank+=r.bank;
    const own=r.own?`<b>${amt(r.own)}</b><i>${pf(r.own)}${k>1?" mỗi đợt":""}</i>`:"";
    const fee=r.fee?`<b class="fee">${r.own?"+ ":""}${amt(r.fee)}</b><i>phí bảo trì ${pf(r.fee)}</i>`:"";
    return `<tr><th>${esc(lab)}${sub?`<i>${esc(sub)}</i>`:""}</th><td>${own+fee||`<span class="nil">–</span>`}</td><td>${cell(r.bank)}</td></tr>`; }).join("");
  const tot=`<tr class="tot"><th>Tổng cộng</th><td><b>${money(price*tOwn/100)}</b></td><td>${tBank?`<b>${money(price*tBank/100)}</b>`:`<span class="nil">–</span>`}</td></tr>`;
  /* phần vay: ân hạn gốc & lãi theo từng giai đoạn */
  let grace=""; CALC.graceM=0;
  if(tBank){ const L=price*tBank/100, h=(/Hỗ trợ lãi:\s*([^;]+)/i.exec(cur.txt)||[])[1]||CALC.note;
    const z=/0%\s*(?:lãi(?: suất)?)?\s*((?:đến|trong)[^,;]*?(?:\([^)]*\))?)(?=,|;|$)/i.exec(h), af=/sau đó\s*(?:tối đa\s*)?([\d.,]+)%\/năm\s*trong\s*(\d+)\s*tháng/i.exec(h), g=/ân hạn gốc\s*(\d+)\s*tháng/i.exec(h);
    const yrs=n($("pc-yrs").value)||25, rr=(n($("pc-rate").value)||7.5)/1200, mm=Math.max(1,Math.round(yrs*12)-(af?+af[2]:0)); CALC.graceM=af?+af[2]:0;
    const li=[];
    if(z){ const dm=/(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(z[1]); let mo="";
      if(dm){ const s0=new Date(Date.now()+37*864e5), e0=new Date(+dm[3],+dm[2]-1,+dm[1]); const k=(e0.getFullYear()-s0.getFullYear())*12+e0.getMonth()-s0.getMonth(); if(k>0) mo=`tối đa khoảng ${k} tháng`; }
      li.push(`<li><span>Từ khi giải ngân ${esc(z[1].replace(/đủ điều kiện /i,""))}</span><b>0đ gốc · 0đ lãi${mo?" · "+mo:""}</b>${mo?`<i>Tính từ lúc ngân hàng giải ngân (khoảng 30 ngày sau ký HĐMB); bàn giao sớm thì giai đoạn này ngắn hơn</i>`:""}</li>`); }
    if(af) li.push(`<li><span>${af[2]} tháng tiếp theo</span><b>${g&&+g[1]>=+af[2]?"0đ gốc · ":""}lãi ≈ ${money(L*parseFloat(af[1].replace(",","."))/1200)}/tháng</b><i>Lãi suất tối đa ${af[1]}%/năm, phần vượt chủ đầu tư hỗ trợ${g&&+g[1]>=+af[2]?"; chưa phải trả gốc":""}</i></li>`);
    li.push(`<li><span>${z||af?"Sau đó":"Sau thời gian hỗ trợ lãi suất"}</span><b>gốc + lãi ≈ ${money(L/mm+L*rr)}/tháng</b><i>Tạm tính lãi ${$("pc-rate").value||"7,5"}%/năm, vay ${yrs} năm; lãi thả nổi thực tế có thể cao hơn; dư nợ giảm dần</i></li>`);
    grace=`<div class="pc-grace"><small>Phần vay ngân hàng ≈ ${money(L)} · trả như thế nào</small><ul>${li.join("")}</ul></div>`;
  } else { const v=(CALC.plus||[]).find(l=>/vay/i.test(l));
    /* không bắt buộc vay, nhưng nếu có gói vay thêm (vd Techcombank) thì tính trả nợ theo gói đó */
    const ig=v&&/(\d+)\s*tháng đầu chưa trả lãi/i.exec(v), pg=v&&/(\d+)\s*tháng chưa trả gốc/i.exec(v), cap=v&&/lãi tối đa\s*([\d.,]+)%\/năm\s*trong\s*(\d+)\s*tháng/i.exec(v);
    if(v&&(ig||pg||cap)){ const bk=(/vay thêm\s+([^\s]+)/i.exec(v)||[])[1]||"ngân hàng", mx=+((/đến\s*(\d+)%/i.exec(v)||[])[1]||70);
      const ltv=Math.min(mx,n($("pc-ltv").value)||mx), L=price*ltv/100, yrs=n($("pc-yrs").value)||25, rr=(n($("pc-rate").value)||7.5)/1200;
      const a=ig?+ig[1]:0, b=pg?+pg[1]:0, cr=cap?parseFloat(cap[1].replace(",",".")):rr*1200, cm=cap?+cap[2]:0, mm=Math.max(1,Math.round(yrs*12)-b); CALC.graceM=b; CALC.bk=bk;
      const li=[]; if(a) li.push(`<li><span>Tối đa ${a} tháng đầu</span><b>0đ gốc · 0đ lãi</b></li>`);
      if(b>a) li.push(`<li><span>${a?`Tháng ${a+1} – ${b}`:`${b} tháng đầu`}</span><b>0đ gốc · lãi ≈ ${money(L*cr/1200)}/tháng</b><i>Lãi suất tối đa ${String(cr).replace(".",",")}%/năm${cm?` trong ${cm} tháng đầu`:""}; chưa phải trả gốc</i></li>`);
      li.push(`<li><span>Sau đó</span><b>gốc + lãi ≈ ${money(L/mm+L*rr)}/tháng</b><i>Tạm tính lãi ${$("pc-rate").value||"7,5"}%/năm, vay ${yrs} năm; lãi thả nổi thực tế có thể cao hơn${b?`, trả gốc trong ${Math.round(mm/12*10)/10} năm còn lại`.replace(".",","):""}; dư nợ giảm dần</i></li>`);
      const dk=(/Điều kiện:\s*(.+)$/i.exec(v)||[])[1];
      grace=`<div class="pc-grace"><small>Phương án này không bắt buộc vay · nếu vay thêm ${esc(bk)} ${ltv}% ≈ ${money(L)}, trả như sau</small><ul>${li.join("")}</ul>${dk?`<p>Điều kiện: ${esc(dk)}</p>`:""}</div>`;
    } else if(v) grace=`<div class="pc-grace"><small>Phương án này đóng bằng vốn tự có, không bắt buộc vay</small><p>${esc(v)}</p></div>`; }
  /* tiến độ thanh toán của phương án đang chọn nằm ngay dưới nút của phương án đó */
  const det=`<div class="pc-det"><div class="pc-sched"><small>Tiền cần đóng theo từng mốc · ${esc(cur.name)}</small><table><thead><tr><th>Mốc</th><th>Vốn tự có</th><th>Ngân hàng</th></tr></thead><tbody>${trs}${tot}</tbody></table></div>${grace}
  <p>Giá và số tiền các mốc là ước tính từ giá thanh toán sớm theo chính sách của chủ đầu tư; số chính xác còn tùy thuế VAT và phí bảo trì của từng căn.${cur.sodo?" Đợt nhận sổ được trừ vào tiền cọc, không phải đóng thêm.":""}</p></div>`;
  box.innerHTML=`<div class="pc-oh"><b>Chọn phương án thanh toán phù hợp với anh chị</b><span>Bấm vào từng phương án để xem số tiền cần đóng mỗi đợt</span></div><div class="seg">${O.map((o,i)=>`<button type="button" data-opt="${i}" aria-pressed="${i===CALC.sel}"><i class="rd" aria-hidden="true"></i><u>${i===CALC.sel?"Đang xem ▾":"Xem tiến độ ›"}</u><b>${esc(o.name)}</b><span>${esc(fitText(o))}</span><em>${i?"≈ ":""}${String((base*o.f).toFixed(2)).replace(".",",")} tỷ</em></button>${i===CALC.sel?det:""}`).join("")}</div>`;
}
$("pcOpt").addEventListener("click", e=>{ const b=e.target.closest("[data-opt]"); if(!b) return; const i=+b.dataset.opt, o=CALC.opts[i]; if(!o||i===CALC.sel) return;
  const v=parseFloat(String($("pc-price").value).replace(/\s/g,"").replace(",",".")); if(isFinite(v)) $("pc-price").value=String(+(v/CALC.f*o.f).toFixed(2)).replace(".",",");
  CALC.sel=i; CALC.f=o.f; renderOpts(); pcalc(); });
function pcalc(){
  const n=id=>{ const v=parseFloat(String($(id).value).replace(/\s/g,"").replace(",",".")); return isFinite(v)?v:0; };
  const price=n("pc-price")*1e9, L=price*Math.min(100,n("pc-ltv"))/100, m=Math.max(1,Math.round(n("pc-yrs")*12)), r=n("pc-rate")/1200;
  $("pc-own").textContent=money(price-L); $("pc-loan").textContent=money(L);
  const O=CALC.opts||[], noPkg=O.length>1&&!O[CALC.sel].loan;
  const zero=!noPkg&&/0%/.test(CALC.note), grace=/ân hạn gốc/i.test(CALC.note);
  $("pc-promo").textContent=noPkg?"Trả lãi ngay khi giải ngân":zero?(grace?"Không trả gốc, không trả lãi":"Không trả lãi"):"Theo chính sách ngân hàng";
  $("pc-promoN").textContent=noPkg?"Ưu đãi "+(CALC.note||"0% lãi")+" chỉ áp dụng khi chọn phương án vay ngân hàng":CALC.note;
  /* có nút chọn phương án: bảng 2 cột + khung trả nợ đã nói đủ → ô kết quả chỉ giữ số trả hàng tháng, tính cùng cách với khung trả nợ */
  const act=O.length>1, gm=act?(CALC.graceM||0):0, mm=Math.max(1,m-gm);
  ["pc-own","pc-loan","pc-promo"].forEach(id=>{ $(id).parentElement.hidden=act; });
  /* đã có nút phương án + bảng tiến độ + khung trả nợ → bỏ ô nhập/kết quả, thay bằng lời mời nhận bảng tính riêng */
  document.querySelector("#pdCalcBox .pc").hidden=act; $("pcCta").hidden=!act; $("pcNote").hidden=act;
  const lab=$("pc-after").parentElement.querySelector("small");
  lab.textContent=!act?"Hết ưu đãi, tháng đầu trả khoảng":noPkg?(gm?`Nếu vay thêm ${CALC.bk||""} ${Math.min(100,n("pc-ltv"))}% (${money(L)}), hết ân hạn mỗi tháng trả khoảng`:`Nếu vay ngân hàng ${Math.min(100,n("pc-ltv"))}% (${money(L)}), mỗi tháng trả khoảng`):`Hết ân hạn, mỗi tháng trả khoảng (vay ${money(L)})`;
  $("pc-after").textContent=money(L/mm+L*r);
}
$("pcForm").addEventListener("input", e=>{ renderOpts(); pcalc(); }); $("pcForm").addEventListener("submit", e=>e.preventDefault());
$("pcCtaB").addEventListener("click", ()=>{ const l=$("pdLead"); l.scrollIntoView({block:"center"}); const i=l.querySelector('input[name="phone"]'); if(i) i.focus({preventScroll:true}); });
$("pdHot").addEventListener("click", e=>{ const b=e.target.closest("[data-calc]"); if(!b) return; const O=CALC.opts||[], li=b.dataset.loan?O.findIndex(o=>o.loan):-1, v=parseFloat(b.dataset.calc);
  if(O.length&&li>0){ CALC.sel=li; CALC.f=O[li].f; $("pc-price").value=String(+(b.dataset.vay?parseFloat(b.dataset.vay):v/O[0].f*O[li].f).toFixed(2)).replace(".",","); CALC.f=b.dataset.vay?parseFloat(b.dataset.vay)/v*O[0].f:O[li].f; }
  else { $("pc-price").value=b.dataset.calc.replace(".",","); if(O.length){ CALC.sel=0; CALC.f=O[0].f; } }
  renderOpts(); pcalc(); $("pdCalcBox").scrollIntoView({behavior:"smooth",block:"start"}); });
function buildToc(){
  const secs=[...$("pd").querySelectorAll(".pd-body [data-toc]")].filter(e=>!e.hidden&&e.innerHTML.trim());
  $("pdToc").innerHTML=secs.map(e=>`<a href="#${e.id}" data-go="${e.id}">${esc(e.dataset.toc)}</a>`).join("");
  requestAnimationFrame(()=>{ const h=$("pd").querySelector(".pd-bar").offsetHeight; $("pd").style.setProperty("--barH",(h+12)+"px"); });
}
/* mục lục: tự cuộn khung dự án tới phần được bấm (trừ chiều cao thanh mục lục đang dính trên cùng) */
let TOC_LOCK=0;
function tocMark(cur){ const toc=$("pdToc"); toc.querySelectorAll("a").forEach(a=>a.classList.toggle("on",a===cur)); if(!cur) return; const l=cur.offsetLeft-toc.offsetLeft, r=l+cur.offsetWidth; if(l<toc.scrollLeft) toc.scrollLeft=l-16; else if(r>toc.scrollLeft+toc.clientWidth) toc.scrollLeft=r-toc.clientWidth+16; }
$("pdToc").addEventListener("click", e=>{ const a=e.target.closest("[data-go]"); if(!a) return; e.preventDefault(); const el=$(a.dataset.go); if(!el) return;
  tocGo(el); tocMark(a); });
/* cuộn tới phần cần xem; tính lại đích mỗi khung hình vì ảnh phía trên tải xong sẽ đẩy nội dung xuống */
let TOC_RUN=0;
function tocGo(el){
  const sc=$("pd").querySelector(".pd-in"), toc=$("pdToc"), run=++TOC_RUN;
  const goal=()=>Math.max(0,Math.min(sc.scrollHeight-sc.clientHeight, el.getBoundingClientRect().top-toc.getBoundingClientRect().bottom+sc.scrollTop-8));
  const stop=()=>{ TOC_RUN++; }; ["wheel","touchstart","keydown"].forEach(t=>sc.addEventListener(t,stop,{once:true,passive:true}));
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches, from=sc.scrollTop, t0=performance.now(), dur=reduce?0:450;
  const step=now=>{ if(run!==TOC_RUN) return; const k=dur?Math.min(1,(now-t0)/dur):1, e=1-Math.pow(1-k,3);
    TOC_LOCK=Date.now()+200; sc.scrollTop=from+(goal()-from)*e;
    if(now-t0<dur+1500) requestAnimationFrame(step); else TOC_LOCK=0; };
  requestAnimationFrame(step);
}
$("pd").querySelector(".pd-in").addEventListener("scroll", ()=>{ if(Date.now()<TOC_LOCK) return; const toc=$("pdToc"), lim=toc.getBoundingClientRect().bottom+12; let cur=null; for(const a of toc.querySelectorAll("a")){ const el=$(a.dataset.go); if(el && el.getBoundingClientRect().top<lim) cur=a; } tocMark(cur); }, {passive:true});
/* căn giá tốt: mỗi dòng "Loại | Diện tích | Tầng | Hướng | Giá" */
// che số tầng: 3 -> 0x, 13 -> 1x, 12A -> 1x
const flr = f => { f=String(f||"").replace(/^tầng\s*/i,"").trim(); if(/^\d+x$/i.test(f)) return f; const m=f.match(/^(\d+)/); return m?Math.floor(+m[1]/10)+"x":f; };
const hotRows = p => lines(p.hot).map(l=>{ const a=l.split(/\s*\|\s*/); return {type:a[0]||"",area:a[1]||"",floor:flr(a[2]),dir:a[3]||"",price:a[4]||"",vay:a[5]||""}; }).filter(r=>r.type&&r.price);
const hotNum = r => parseFloat(String(r.price).replace(",","."))||1e9;
/* cột thứ 6 của "căn tốt" = giá căn khi chọn phương án vay (theo bảng hàng SalePro) */
/* nhà phố liền kề: chính sách vay riêng → không dùng máy tính vay căn hộ */
/* giữ lựa chọn bộ lọc khi trang tải lại giá mới từ Sheet */
const HOTS = {md:"gia",cur:"all"};
/* vốn tự có = (100% − phần ngân hàng cho vay) × giá gói vay; không có giá gói vay thì trả 0 */
const bankPct = p => { for(const l of lines(p.policy)){ if(!/^vay/i.test(l)) continue; const m=l.match(/vay[^%|;]*?(\d{2})%/i); if(m) return +m[1]; } return 0; };
const ownNum = (p,r) => { const b=bankPct(p), v=vayNum(r); return b&&v?Math.round(v*(100-b))/100:0; };
const isLK = r => /liền kề|nhà phố/i.test(r.type);
const vayNum = r => parseFloat(String(r.vay||"").replace(",","."))||0;
const hotMeta = r => [r.area, r.floor&&("Tầng "+String(r.floor).replace(/^tầng\s*/i,"")), r.dir&&("Hướng "+r.dir)].filter(Boolean).join(" · ");
const hotMsg = (p,r) => `Chào anh, em quan tâm căn ${r.type} ${r.area}${r.floor?" tầng "+r.floor:""}${r.dir?" hướng "+r.dir:""} dự án ${p.name}, giá ${r.price}. Căn này còn không anh?`;
const hotAsk = (p,r,cls,txt) => { const z=digits(P.zalo||P.phone); return z?`<a data-nosnippet class="${cls}" href="https://zalo.me/${z}" target="_blank" rel="noopener" data-zmsg="${esc(hotMsg(p,r))}">${txt}</a>`:""; };
function renderHot(list){
  const box=document.getElementById("can-tot"); if(!box) return;
  const all=list.flatMap((p,i)=>hotRows(p).map((r,k)=>({p,i,r,k,n:hotNum(r),v:ownNum(p,r)})));
  const items=all.filter(x=>!x.k).sort((a,b)=>a.n-b.n);
  box.hidden=!items.length;
  /* lọc nhanh theo giá hoặc theo vốn đang có; mỗi lựa chọn chỉ hiện 5 căn (anh Trung yêu cầu 30/11/2026) */
  const pick=f=>{ const m=new Map(); all.forEach(x=>{ if(!x.v||!f(x.v)) return; const o=m.get(x.i); if(!o||x.v>o.v) m.set(x.i,x); }); return [...m.values()].sort((a,b)=>a.v-b.v); };
  const M={
    gia:[["all","Tất cả",()=>true],["lt4","Dưới 4 tỷ",n=>n<4],["4-7","4 – 7 tỷ",n=>n>=4&&n<=7],["gt7","Trên 7 tỷ",n=>n>7&&n<1e9]].map(([k,t,f])=>[k,t,items.filter(x=>f(x.n))]),
    von:[["v07","Dưới 700 triệu",v=>v<.7],["v1","700 triệu – 1 tỷ",v=>v>=.7&&v<=1],["v2","1 – 2 tỷ",v=>v>1&&v<=2],["v3","Trên 2 tỷ",v=>v>2]].map(([k,t,f])=>[k,t,pick(f)]) };
  for(const k in M) M[k]=M[k].filter(b=>b[2].length);
  let {md,cur}=HOTS; const LIM=5;
  const card=({p,i,r,v})=>{ const c=img(p.image); return `<div class="hc">
    <a class="hc-img" href="/${slug(p.name)}" data-i="${i}" style="${c?`background-image:url('${esc(c)}')`:""}"><span>${esc(r.type)}</span></a>
    <div class="hc-b"><a class="hc-p" href="/${slug(p.name)}" data-i="${i}">${esc(p.name)}</a>
    <div class="hc-t">${esc(r.type)} · ${esc(r.area)}</div>
    <div class="hc-pr"><b>${esc(r.price)}</b><small>Giá TT sớm</small></div>
    ${v?`<div class="hc-von">Vay ${bankPct(p)}%, vốn tự có <b>~${money(v*1e9)}</b></div>`:""}
    ${hotAsk(p,r,"btn zalo","Hỏi căn này qua Zalo")}</div></div>`; };
  const draw=()=>{ const B=M[md], b=B.find(x=>x[0]===cur)||B[0], L=b[2]; cur=b[0]; Object.assign(HOTS,{md,cur});
    $("hotF").innerHTML=B.length>2?B.map(([k,t,a])=>`<button type="button" data-k="${k}" aria-pressed="${k===cur}">${t}<small>${a.length}</small></button>`).join(""):"";
    $("hotGrid").innerHTML=L.slice(0,LIM).map(card).join(""); $("hotGrid").scrollLeft=0;
    $("hotVn").hidden=md!=="von"; $("hotMd").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.m===md));
    /* Xem thêm → mở bảng điền thông tin (data-reg) */
    const m=$("hotMore"); m.hidden=L.length<=LIM; m.textContent="Xem thêm"; m.dataset.need="Muốn xem thêm căn giá tốt"+(md==="von"?" (vốn "+b[1].toLowerCase()+")":cur==="all"?"":" ("+b[1]+")"); };
  $("hotMd").hidden=M.von.length<2;
  $("hotMd").onclick=e=>{ const b=e.target.closest("button"); if(!b||b.dataset.m===md) return; md=b.dataset.m; cur=""; draw(); };
  $("hotF").onclick=e=>{ const b=e.target.closest("button"); if(!b) return; const k=b.dataset.k, sl=$("hotF").scrollLeft; cur=k; draw(); $("hotF").scrollLeft=sl; const n=$("hotF").querySelector(`[data-k="${k}"]`); if(n) n.focus({preventScroll:true}); };
  draw();
}
function renderHero(list){
  const all=list.flatMap(prices); const vons=list.map(p=>(String(p.von||"").match(/từ\s*~?\s*(\d+(?:[.,]\d+)?)\s*tỷ/i)||[])[1]).filter(Boolean).map(x=>+x.replace(",","."));
  const set=(id,v)=>{const e=document.getElementById(id); if(e) e.textContent=v;};
  if(all.length){ const m=fmtTy(Math.min(...all)); set("cvMin",m); set("cvMin2",m); }
  if(vons.length){ const v=fmtTy(Math.min(...vons)); set("cvVon",v); set("cvVon2",v); }
  const op=list.filter(p=>/đang mở bán/i.test(p.badge||"")), n=op.length; if(n){ set("cvN",n); set("cvR",[...new Set(op.map(regionOf))].join(" – ")); } if(list.length) set("projH","Căn hộ, nhà phố "+[...new Set(list.map(regionOf))].join(" – "));
}
/* đầu trang kiểu A (anh Trung chọn 08/12/2026): 3 căn giá tốt nhất từ bảng "căn tốt" */
function renderHeroV(list){
  const v="a";
  const bia=$("bia"), box=$("hvBox"); if(!bia||!box) return; const h1=bia.querySelector("h1"), pp=bia.querySelector(".h2-txt p"), st=bia.querySelector(".h2-stats"), d=window.__hvD||(window.__hvD=($("cvDate")||{}).textContent||""); if(!h1||!pp) return;
  const pool=list.flatMap((p,i)=>hotRows(p).map(r=>({p,i,r,n:hotNum(r)}))).filter(x=>x.n<1e9).sort((a,b)=>a.n-b.n);
  const nm=p=>p.name.replace(/\s*-\s*Imperia Ocean City/i,"").replace(/^Vinhomes Global Gate /,"VGG ");
  const card=x=>{ const c=img(x.p.image), u="/"+slug(x.p.name); return `<div class="hv-c"><a class="im" href="${u}" data-i="${x.i}" style="${c?`background-image:url('${esc(c)}')`:""}"><span>${esc(x.r.type)}</span></a><div class="bd"><a class="pj" href="${u}" data-i="${x.i}">${esc(nm(x.p))}</a><div class="ty">${esc(x.r.type)} · ${esc(x.r.area)}</div><div class="mt">${esc([x.r.floor&&("Tầng "+x.r.floor),x.r.dir&&("Hướng "+x.r.dir)].filter(Boolean).join(" · "))}&nbsp;</div><div class="pr"><b>${esc(x.r.price)}</b><small>Giá TT sớm</small></div>${hotAsk(x.p,x.r,"btn zalo","Hỏi căn này qua Zalo")}</div></div>`; };
  /* chọn 3 căn: rẻ nhất, rồi ưu tiên dự án khác và loại căn khác */
  const pick3=arr=>{ const out=[]; for(const pass of [x=>!out.some(o=>o.p===x.p||o.r.type===x.r.type), x=>!out.some(o=>o.p===x.p), x=>!out.includes(x)]) for(const x of arr){ if(out.length>=3) break; if(pass(x)) out.push(x); } return out; };
  if(v==="a"){
    const top=pick3(pool.filter(x=>!isLK(x.r))); if(!top.length) return;
    h1.innerHTML=`Căn giá tốt nhất<br>tuần này`;
    const z=list.find(p=>/0% lãi đến khi nhận nhà/i.test(p.von||""));
    pp.innerHTML=`Giá gốc chủ đầu tư, đã trừ chiết khấu thanh toán sớm · Vay đến 70%${z?`, 0% lãi đến khi nhận nhà (${esc(nm(z))})`:""}. Cập nhật <span>${esc(d)}</span>.`;
    box.innerHTML=`<div class="hv-cards">${top.map(card).join("")}</div><div class="hv-note"><a href="#can-tot">Xem thêm căn giá tốt →</a></div>`;
    box.hidden=false; st.hidden=true; bia.classList.add("hv-on");
  }
}
(function(){ const t=document.getElementById("tick"); if(!t) return; const end=new Date(t.dataset.until+"T23:59:59+07:00"); const left=Math.ceil((end-Date.now())/864e5);
  if(left<1){ t.remove(); return; } t.querySelector(".tick-left").textContent=left; const row=t.querySelector(".tick-row"); const cp=row.cloneNode(true); cp.setAttribute("aria-hidden","true"); cp.querySelectorAll("a").forEach(a=>a.tabIndex=-1); row.parentNode.appendChild(cp); })();
function vCard(v,showProj){
  const u=v.id?`https://www.tiktok.com/@nguyentritrungbds/video/${v.id}`:safeUrl(v.url), yt=ytId(u);
  const tt=/tiktok/i.test(u)?"TikTok":(yt?"YouTube":"Video"), d=v.dur?`${Math.floor(v.dur/60)}:${String(v.dur%60).padStart(2,"0")}`:"";
  const th=v.thumb?img(v.thumb):(yt?`https://img.youtube.com/vi/${yt}/hqdefault.jpg`:"");
  return `<a class="vcard" href="${esc(u)}" target="_blank" rel="noopener" aria-label="Xem video trên ${tt}: ${esc(v.title)}">
    ${th?`<img src="${esc(th)}" alt="${esc(v.title)}" loading="lazy" width="480" height="688">`:""}<span class="src">${tt}${d?`<span class="dur">· ${d}</span>`:""}</span><span class="play">${I.play}</span>
    <span class="cap">${showProj&&v.project?`<small>${esc(v.project)}</small>`:""}${esc(v.title)}</span></a>`;
}
function renderVideos(list){
  VIDEOS=(list||[]).filter(v=>v&&(v.id||safeUrl(v.url)));
  const box=document.getElementById("videos"); if(!box) return;
  if(!VIDEOS.length){ $("video").hidden=true; return; } $("video").hidden=false;
  /* 21/12/2026: home:false = chỉ hiện ở trang dự án, ẩn ở dải video trang chủ (bìa chưa đẹp) */ box.innerHTML=VIDEOS.filter(v=>v.home!==false).map(v=>vCard(v,true)).join("");
  renderStats();
}

/* chi tiết dự án */
const pd=$("pd");

/* tông màu trang dự án theo chủ đầu tư (03/12/2026) */
const themeOf = p => { const s=(((pairs(p.info).find(([k])=>/chủ đầu tư/i.test(k))||[])[1]||"")+" "+p.name).toLowerCase();
  return /gamuda/.test(s)?"gamuda":/vinhomes|vingroup/.test(s)?"vinhomes":/masterise|masteri|lumière|lumiere/.test(s)?"masterise":/sunshine/.test(s)?"sunshine":/xuân cầu|edge|alumi/.test(s)?"alumi":/\bmic\b|iconia/.test(s)?"iconia":/mik/.test(s)?"mik":""; };
function openProject(i, fromRoute){
  const p=PROJECTS[i]; if(!p) return; CUR_PROJ=p.name; const th=themeOf(p); if(th) pd.dataset.th=th; else delete pd.dataset.th;
  $("pdImg").src=img(p.image)||""; $("pdImg").alt="Phối cảnh "+p.name; $("pdTitle").textContent=p.name;
  const f=[["Tên dự án",p.name],["Vị trí",p.location],["Khu vực",regionOf(p)],["Loại sản phẩm",p.type],["Pháp lý",p.legal],["Bàn giao",p.handover]].filter(x=>x[1]);
  $("pdSub1").textContent="Tổng quan dự án "+p.name;
  $("pdWhere").textContent=[p.location,regionOf(p)].filter(Boolean).filter((x,k,a)=>!(k&&a[0].includes(x))).join(" · ");
  $("pdBadge").textContent=p.badge||""; $("pdBadge").hidden=!p.badge;
  $("pdFacts").innerHTML=f.map(([k,v])=>`<li><b>${esc(k)}:</b> ${esc(v)}</li>`).join("");
  $("pdDesc").textContent=p.desc||"Liên hệ để nhận thông tin chi tiết về dự án, bảng hàng và chính sách bán hàng mới nhất.";
  const vids=VIDEOS.filter(v=>String(v.project).toLowerCase()===p.name.toLowerCase());
  $("pdVids").innerHTML=vids.map(v=>vCard(v,false)).join(""); $("pdVidBox").hidden=!vids.length; $("pdVidT").textContent="Video thực tế tại "+p.name;
  renderRich(p);
  const hr=hotRows(p); $("pdHotBox").hidden=!hr.length; $("pdHotT").textContent=hr.length+" căn giá tốt nhất tại "+p.name;
  /* phương án vay có giá rõ ràng → "Vay 70%: vốn ban đầu ~X" (giá gói vay suy từ giá TT sớm) */
  const LO=calcOpts(p), lo=LO.find(o=>o.loan), loOwn=lo?lo.steps.filter(s=>!/bàn giao|nhận sổ|cấp sổ/i.test(s.k)).reduce((a,s)=>a+s.own,0):0, loBank=lo?lo.steps.reduce((a,s)=>a+s.bank,0):0;
  const vonLine=r=>isLK(r)?`<em class="hr-von">${esc(p.von||"Vay 50% – 70%, hỗ trợ lãi suất 24 tháng")}</em>`:lo&&loOwn&&loBank&&hotNum(r)?`<em class="hr-von">Vay ${String(loBank).replace(".",",")}%: vốn ban đầu <span class="v">~${money((vayNum(r)||hotNum(r)*lo.f/LO[0].f)*1e9*loOwn/100)}</span> · ${esc(lo.head.replace(/^0%\s*lãi/i,"0đ lãi"))}</em>`:"";
  $("pdHot").innerHTML=hr.map(r=>`<div class="hr"><div><strong>${esc(r.type)} · ${esc(r.area)}</strong>${esc([r.floor&&("Tầng "+String(r.floor).replace(/^tầng\s*/i,"")), r.dir&&("Hướng "+r.dir)].filter(Boolean).join(" · "))}${vonLine(r)}</div><b>${esc(r.price)}<small>Giá TT sớm</small></b><span style="display:flex;gap:14px;align-items:center">${hotAsk(p,r,"","Hỏi căn này →")}${isLK(r)||/giãn xây/i.test(r.type)?'<span class="ca" style="visibility:hidden" aria-hidden="true">Tính vay</span>':`<button type="button" class="ca" data-calc="${esc(String(hotNum(r)))}"${vonLine(r)?' data-loan="1"':""}${vayNum(r)?` data-vay="${vayNum(r)}"`:""}>Tính vay</button>`}</span></div>`).join("")+((L=>L?`<a class="pd-cmp" style="margin:14px 0 6px" href="/${L[0]}">${L[1]} →</a>`:"")({"Vinhomes Global Gate Cổ Loa":["bang-gia-shophouse-vinhomes-global-gate-co-loa","Xem bảng giá 9 dãy phố, giá mỗi m² và vốn tự có"],"Vinhomes King Park":["bang-gia-vinhomes-king-park-bac-ninh","Xem vốn tự có, lịch đóng tiền và điều cần hỏi trước"],"The Parkland - Imperia Ocean City":["bang-gia-the-parkland-imperia-ocean-city","Xem giá mỗi m² và vốn tự có khi vay 70%"]}[p.name]))+(p.name==="Iconia Lakeside"?`<p class="hot-note">Riêng giá liền kề theo phiếu tính giá đầu tháng 12/2026.</p>`:""); /* 25/12/2026 */
  renderPolicy(p); renderInfo(p); renderLoc(p); renderProg(p); setupCalc(p); renderLead(p); $("alProj").innerHTML=""; $("alProj").hidden=true;
  const z=digits(P.zalo||P.phone), t0=digits(P.phone); $("pdDock").innerHTML=(t0?`<a data-nosnippet class="btn line" href="tel:${t0}">${I.phone}Gọi ngay</a>`:"")+(z?`<a data-nosnippet class="btn zalo" href="https://zalo.me/${z}" target="_blank" rel="noopener" data-zmsg="${esc(zaloMsg(p))}">Nhận bảng giá Zalo</a>`:"");
  const tel=digits(P.phone);
  const segs=String(p.price||"").split(/\s*·\s*/).map(x=>x.match(/^(.+?)\s+từ\s+(.+)$/i)).filter(Boolean);
  const priceHtml=segs.length>1?`<div class="pr-chips">${segs.map(m=>`<span><em>${esc(m[1])}</em><i>từ <b>${esc(m[2])}</b></i></span>`).join("")}</div>`:`<b>${esc(p.price||"Liên hệ")}</b>`;
  $("pdHl").innerHTML=`<div class="pr-main"><small>${priceLabel(p)}</small>${priceHtml}${vonTxt(p)}</div><div class="go" data-nosnippet>${zaloBtn(p)}${tel?`<a data-nosnippet class="btn line" href="tel:${tel}">${I.phone}Gọi ${fmtPhone(tel)}</a>`:""}</div>`;
  const fq=faqOf(p); $("pdFaqT").textContent="Hỏi – đáp về "+p.name;
  $("pdFaq").innerHTML=fq.map(([q,a],k)=>`<details${k===0?" open":""}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join(""); $("pdFaqBox").hidden=!fq.length;
  /* khung "người đồng hành": người thật đứng sau dự án */
  if(P.name){ const ph=P.photo?`<img src="${esc(P.photo)}" alt="${esc(P.name)}" loading="lazy">`:`<span class="ini">${esc(initial(P.name))}</span>`;
    $("pdCs").innerHTML=`${ph}<div class="cs-t"><small>Người đồng hành cùng anh chị tại ${esc(p.name)}</small><b>${esc(P.name)}</b><p>${esc($("footRole").textContent)}</p><div class="cs-go">${tel?`<a data-nosnippet class="btn line" href="tel:${tel}">${I.phone}Gọi ${fmtPhone(tel)}</a>`:""}${zaloBtn(p,"btn zalo").replace("Nhận bảng giá qua Zalo","Nhắn Zalo tư vấn")}</div></div>`;
    $("pdCs").hidden=false; }
  $("pdActs").innerHTML=`<a data-nosnippet class="btn gold" href="#nhan-thong-tin" data-proj="${esc(p.name)}">Đăng ký nhận bảng giá ${esc(p.name)}</a>`+(P.name?"":zaloBtn(p,"btn line")+(tel?`<a data-nosnippet class="btn line" href="tel:${tel}">${I.phone}Gọi ${fmtPhone(tel)}</a>`:""));
  $("pdBarActs").innerHTML=tel?`<a data-nosnippet class="btn gold sm" href="tel:${tel}">${I.phone}Gọi ngay</a>`:"";
  /* dự án cùng khu (08/12/2026): cùng cụm Cổ Loa / Ocean City lên trước, rồi cùng tỉnh */
  const rg=regionOf(p), ar=areaOf(p), near=q=>!!ar&&areaOf(q)===ar, score=q=>(near(q)?2:0)+(regionOf(q)===rg?1:0), others=PROJECTS.map((q,j)=>({q,j})).filter(x=>x.j!==i).sort((a,b)=>score(b.q)-score(a.q)).slice(0,4);
  $("pdOthT").textContent=others.some(x=>near(x.q))?"Dự án cùng khu vực và lân cận":"Dự án khác đang phân phối";
  $("pdOthers").innerHTML=others.map(({q,j})=>`<a class="card" href="/${slug(q.name)}" data-i="${j}">${img(q.image)?`<img src="${esc(cw(img(q.image)))}" alt="Phối cảnh dự án ${esc(q.name)}" loading="lazy">`:`<div class="ph"></div>`}<div class="txt">${near(q)?`<span class="near">Cùng khu vực</span>`:""}<h3>${esc(q.name)}</h3>${q.location?`<div class="loc">${I.pin}<span>${esc(q.location)}</span></div>`:""}${typePrices(q)||`<div class="price">${priceTxt(q)}</div>`}</div></a>`).join("");
  if(!pd.open){ if(pd.showModal) pd.showModal(); else pd.setAttribute("open",""); }
  buildToc(); pd.querySelector(".pd-in").scrollTop=0;
  const h="/"+slug(p.name); if(!fromRoute && curSlug()!==slug(p.name)){ history.pushState({pd:1},"",h); PUSHED=true; }
  if(!fromRoute){ const al=(pairs(p.info).find(([k])=>/tên trước đây|tên gọi khác/i.test(k))||[])[1]||""; const w=p.name.split(" ")[0]; const other=pairs(p.info).some(([k])=>/tên gọi khác/i.test(k)); const nm=al&&al!==p.name&&other?`${p.name} (${al})`:al&&al!==p.name?`${al} (${al.split(" ")[0]===w?p.name.slice(w.length).trim():p.name})`:p.name; const SEO_T={"Iconia Lakeside":"Iconia Lakeside 54 Tố Hữu – Bảng giá 2026, chính sách, mặt bằng","Vinhomes Global Gate Hạ Long":"Vinhomes Hạ Long Xanh (Global Gate Hạ Long) – Bảng giá 2026, chính sách","Gamuda Central Park":"Gamuda Central Park Yên Sở – Bảng giá, chính sách, mặt bằng","Vinhomes Global Centre":"Vinhomes Global Centre (Vinhomes Olympic) – Mở bán, phân khu, mặt bằng","Vinhomes King Park":"Vinhomes King Park Bắc Ninh – Thông tin mở bán, phân khu, mặt bằng","Vinhomes Global Gate Cổ Loa":"Vinhomes Cổ Loa (Global Gate) – Giá shophouse, bảng giá 2026","The Parkland - Imperia Ocean City":"The Parkland Ocean Park 2 (Imperia Ocean City) – Bảng giá 2026","Sunshine Legend City":"Sunshine Legend City Văn Giang – Bảng giá 2026, chính sách","The Magnolia":"The Magnolia Khai Sơn Long Biên – Bảng giá 2026, mặt bằng","Vinhomes The Gallery Giảng Võ":"Vinhomes The Gallery 148 Giảng Võ – Giá bán, mặt bằng","Masteri Grand Coast":"Masteri Grand Coast Ocean Park 2 – Bảng giá 2026, chính sách","The Cityon - Imperia Ocean City":"The Cityon Ocean Park 3 (Imperia Ocean City) – Bảng giá 2026","Masteri Era Landmark":"Masteri Era Landmark Ocean Park 3 – Bảng giá 2026, chính sách","Alumi - Alluvia City":"Alumi Alluvia City Văn Giang – Bảng giá 2026, chính sách","Imperia Sky Park":"Imperia Sky Park An Khánh – Bảng giá 2026, mặt bằng","HaNoi Season Garden":"HaNoi Season Garden Nguyễn Trãi – Bảng giá 2026, chính sách"}; document.title=(SEO_T[p.name]||nm+" – bảng giá, mặt bằng, chính sách")+" | ChọnCăn"; }
}
const slug=s=>s==="Vinhomes Global Centre"?"vinhomes-olympic":String(s).normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/đ/gi,"d").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
function hideProject(){ if(pd.open){ if(pd.close) pd.close(); else pd.removeAttribute("open"); } document.title=BASE_TITLE; }
const BASE_TITLE=document.title;
let PUSHED=false;
const curSlug=()=>{ const m=location.hash.match(/^#da\/(.+)$/); if(m) return decodeURIComponent(m[1]); const p=decodeURIComponent(location.pathname.replace(/^\/+|\.html$|\/$/g,"")); return p && p!=="index" ? p : ""; };
function goHome(hash){ if(document.querySelector(".seo-proj")){ location.href="/"+(hash||""); return; } hideProject(); history.replaceState(null,"","/"+(hash||"")); }
function closeProject(){ if(PUSHED){ PUSHED=false; history.back(); } else goHome(); }
function route(){ const sl=curSlug(); if(!sl) PUSHED=false; if(sl){ const i=PROJECTS.findIndex(p=>slug(p.name)===sl); if(i>=0) return openProject(i,true); } hideProject(); }
addEventListener("popstate", route);
pd.addEventListener("cancel", e=>{ e.preventDefault(); closeProject(); });
document.addEventListener("click", e=>{ const c=e.target.closest("[data-open]"); if(!c) return; const i=PROJECTS.findIndex(p=>slug(p.name)===c.dataset.open); if(i>=0){ e.preventDefault(); openProject(i, true); } });
$("pdOthers").addEventListener("click", e=>{ const c=e.target.closest("[data-i]"); if(c){ e.preventDefault(); openProject(+c.dataset.i); } });
$("projects").addEventListener("click", e=>{ const c=e.target.closest("[data-i]"); if(c){ e.preventDefault(); openProject(+c.dataset.i); } });
$("footProj").addEventListener("click", e=>{ const c=e.target.closest("[data-i]"); if(c){ e.preventDefault(); openProject(+c.dataset.i); } });
$("fDev").addEventListener("change", e=>{ dev=e.target.value; renderProjects(PROJECTS); });
$("fReg").addEventListener("change", e=>{ region=e.target.value||"Tất cả"; renderProjects(PROJECTS); });
$("fKind").addEventListener("change", e=>{ kind=e.target.value; renderProjects(PROJECTS); });
$("fSt").addEventListener("change", e=>{ stt=e.target.value; renderProjects(PROJECTS); });
$("fBud").addEventListener("change", e=>{ budget=+e.target.value; renderProjects(PROJECTS); });
{ let tq; $("pjQ").addEventListener("input", e=>{ clearTimeout(tq); tq=setTimeout(()=>{ pjq=e.target.value.trim(); renderProjects(PROJECTS); },180); }); }
$("pdClose").addEventListener("click", ()=>{ PUSHED=false; goHome("#du-an"); $("du-an").scrollIntoView(); });
pd.addEventListener("click", e=>{ if(e.target===pd) closeProject(); });
document.addEventListener("click", e=>{
  const a=e.target.closest("[data-proj]"); if(a){ e.preventDefault(); $("lf-project").value=a.dataset.proj; hideProject(); history.replaceState(null,"","#nhan-thong-tin"); $("nhan-thong-tin").scrollIntoView(); }
  const n=e.target.closest("[data-need]"); if(n){ document.querySelectorAll('#needs input').forEach(i=>{ if(i.value===n.dataset.need) i.checked=true; }); }
});

/* nội dung chi tiết: tiện ích kèm ảnh, mặt bằng theo nhóm, thư viện ảnh */
const parseRows = s => lines(s).map(l => { const p = l.split(/\s*\|\s*/); const last = (p[p.length-1]||"").trim(); const u = /^(https?:\/\/|\/img\/)/i.test(last) ? p.pop().trim() : ""; return { u, parts: p.map(x=>x.trim()).filter(Boolean) }; });
const thumb = (u, w=520) => /^\/img\/mb-.+\.webp(#pdf)?$/.test(u) ? u.replace(/\.webp(#pdf)?$/, "-t.webp") : /^\/img\/dg-.+\.jpg$/.test(u) ? u.replace(/\.jpg$/, "-t.webp") : /^https:\/\/lh3\.googleusercontent\.com\/d\//.test(u) ? u.replace(/=w\d+$/, "=w"+w) : /^https:\/\/(cdn|server)\.g-hub\.vn\//i.test(u) ? `https://wsrv.nl/?url=${encodeURIComponent(u)}&w=${w}&we&output=webp&q=82` : u;
const big = u => /^https:\/\/lh3\.googleusercontent\.com\/d\//.test(u) ? u.replace(/=w\d+$/, "=w2600") : u;
const pdfOrig = u => /#pdf$/.test(u) ? u.replace(/^(\/img\/.+)\.webp#pdf$/, "$1.pdf").replace(/#pdf$/, "") : ""; /* bản vẽ lưu trên web: mb-x.webp#pdf kèm mb-x.pdf đủ trang */
const ERR = `onerror="if(this.dataset.f){this.closest('figure')&&this.closest('figure').remove()}else{this.dataset.f=1;this.src=this.dataset.full}"`;
const isPdf = u => /\.pdf(\?|$)/i.test(u);
const tile = (u, cap, w) => isPdf(u)
  ? `<a class="pdf" href="${esc(u)}" target="_blank" rel="noopener"><i>PDF</i><span>${esc(cap||"Tài liệu")}</span><small>Bấm để xem · phóng to bằng 2 ngón</small></a>`
  : `<figure class="tile"><button type="button" data-lb="${esc(big(img(u)))}" data-cap="${esc(cap||"")}" data-orig="${esc(pdfOrig(u))}" aria-label="Phóng to ${esc(cap||"ảnh")}"><img src="${esc(thumb(img(u), w||520))}" data-full="${esc(img(u))}" alt="${esc(cap||"")}" loading="lazy" ${ERR}></button>${cap?`<figcaption>${esc(cap)}</figcaption>`:""}</figure>`;
let PLAN_GROUPS = [], planTab = 0;
function renderPlanGroup(){
  const g = PLAN_GROUPS[planTab]; if(!g){ $("pdPlanImgs").innerHTML=""; return; }
  $("pdPlanTabs").querySelectorAll("button").forEach((b,i)=>b.setAttribute("aria-selected", String(i===planTab)));
  const one = g.items.length===1 && !isPdf(g.items[0].u);
  $("pdPlanImgs").className = "plan-grid" + (one ? " one" : "");
  $("pdPlanImgs").innerHTML = g.items.map(it=>tile(it.u, it.cap, one ? 2000 : 1200)).join("");
}
function renderRich(p){
  const am = parseRows(p.amenities);
  const withImg = am.some(x=>x.u);
  $("pdAmenT").textContent = "Tiện ích dự án " + p.name;
  $("pdAmen").className = withImg ? "amen-cards" : "amen";
  $("pdAmen").innerHTML = am.map(x => { const t = x.parts.join(" | "); const k = t.search(/\s[–-]\s/); const title = k>0 ? t.slice(0,k) : t, note = k>0 ? t.slice(k+3) : "";
    if(!withImg) return `<div class="am-li"><b>${esc(title)}</b>${note?` <span>– ${esc(note)}</span>`:""}</div>`;
    return `<figure class="am-card">${x.u?`<button type="button" data-lb="${esc(img(x.u))}" data-cap="${esc(title+(note?" — "+note:""))}" aria-label="Phóng to ${esc(title)}"><img src="${esc(thumb(img(x.u), 800))}" data-full="${esc(img(x.u))}" alt="${esc(title)}" loading="lazy" ${ERR}></button>`:""}<figcaption><b>${esc(title)}</b>${note?`<span>${esc(note)}</span>`:""}</figcaption></figure>`; }).join("");
  $("pdAmenBox").hidden = !am.length;
  /* tiêu chuẩn bàn giao (bangiao.json) */
  const B = p.bangiao; $("pdBgT").textContent = "Tiêu chuẩn bàn giao " + p.name;
  $("pdBg").innerHTML = !B ? "" : B.pending ? `<p class="bg-pend">${esc(B.pending)}</p>` : (B.groups||[]).map((g,i)=>`<details class="bg-g"${i===0?" open":""}><summary>${esc(g.title)}</summary><dl>${g.items.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>${(g.imgs||[]).length?`<div class="plan-grid bg-imgs" data-lbg>${g.imgs.map(it=>tile(it.u,it.cap,900)).join("")}</div>`:""}</details>`).join("") + (B.note?`<p class="bg-note">${esc(B.note)}</p>`:"");
  $("pdBgBox").hidden = !B;
  // mặt bằng: mỗi dòng "Nhóm | Chú thích | link" (hoặc chỉ link)
  const rows = parseRows(p.planImages).filter(x=>x.u);
  const map = new Map();
  rows.forEach(x => { const grp = x.parts.length>=2 ? x.parts[0] : "Tổng mặt bằng"; const cap = x.parts.length>=2 ? x.parts.slice(1).join(" · ") : (x.parts[0]||""); if(!map.has(grp)) map.set(grp, []); map.get(grp).push({u:x.u, cap}); });
  PLAN_GROUPS = [...map].map(([name, items]) => ({name, items})); planTab = 0;
  $("pdPlanT").textContent = "Mặt bằng dự án " + p.name;
  $("pdPlan").textContent = p.plan || ""; $("pdPlan").hidden = !p.plan;
  $("pdPlanTabs").innerHTML = PLAN_GROUPS.length>1 ? PLAN_GROUPS.map((g,i)=>`<button type="button" role="tab" data-t="${i}">${esc(g.name)} <small>${g.items.length}</small></button>`).join("") : "";
  $("pdPlanTabs").hidden = PLAN_GROUPS.length<2;
  renderPlanGroup();
  $("pdPlanBox").hidden = !(p.plan || rows.length);
  const gal = parseRows(p.gallery).filter(x=>x.u);
  $("pdGalT").textContent = "Hình ảnh dự án " + p.name;
  $("pdGal").innerHTML = gal.map(x=>tile(x.u, x.parts.join(" · "), 900)).join("");
  $("pdGalBox").hidden = !gal.length;
}
$("pdPlanTabs").addEventListener("click", e => { const b = e.target.closest("[data-t]"); if(b){ planTab = +b.dataset.t; renderPlanGroup(); } });

/* khung xem ảnh: chạm 2 lần / 2 ngón / con lăn để phóng to, kéo để di chuyển, vuốt để chuyển ảnh */
const lb = $("lb"), lbImg = $("lbImg"), lbStage = $("lbStage");
const LB = { list: [], i: 0, s: 1, x: 0, y: 0 };
const lbApply = () => { lbImg.style.transform = `translate(${LB.x}px,${LB.y}px) scale(${LB.s})`; lb.classList.toggle("zoomed", LB.s>1.01); };
function lbClamp(){ const r = lbStage.getBoundingClientRect(), f = Math.min(r.width/(lbImg.naturalWidth||r.width), r.height/(lbImg.naturalHeight||r.height)), w = (lbImg.naturalWidth||r.width)*f*LB.s, h = (lbImg.naturalHeight||r.height)*f*LB.s; const mx = Math.max(0,(w-r.width)/2), my = Math.max(0,(h-r.height)/2); LB.x = Math.min(mx, Math.max(-mx, LB.x)); LB.y = Math.min(my, Math.max(-my, LB.y)); }
function lbZoom(ns, cx=0, cy=0){ ns = Math.min(6, Math.max(1, ns)); const k = ns/LB.s; LB.x = cx-(cx-LB.x)*k; LB.y = cy-(cy-LB.y)*k; LB.s = ns; if(ns===1){ LB.x=0; LB.y=0; } lbClamp(); lbApply(); }
function lbShow(){ const it = LB.list[LB.i]; LB.s=1; LB.x=0; LB.y=0; lbApply(); lbImg.src = it.u; lbImg.alt = it.c||""; $("lbCap").textContent = it.c||""; $("lbCount").textContent = LB.list.length>1 ? `${LB.i+1} / ${LB.list.length}` : ""; $("lbPrev").hidden = $("lbNext").hidden = LB.list.length<2; const o=$("lbOrig"); o.hidden=!it.o; if(it.o) o.href=it.o; }
function lbOpen(list, i){ LB.list = list; LB.i = i; lbShow(); if(!lb.open){ if(lb.showModal) lb.showModal(); else lb.setAttribute("open",""); } }
const lbGo = d => { if(LB.list.length<2) return; LB.i = (LB.i + d + LB.list.length) % LB.list.length; lbShow(); };
const lbClose = () => { if(lb.close) lb.close(); else lb.removeAttribute("open"); };
document.addEventListener("click", e => { const b = e.target.closest("[data-lb]"); if(!b) return; e.preventDefault();
  const box = b.closest("[data-lbg]") || document; const all = [...box.querySelectorAll("[data-lb]")];
  lbOpen(all.map(x=>({u:x.dataset.lb, c:x.dataset.cap, o:x.dataset.orig||""})), Math.max(0, all.indexOf(b))); });
$("lbX").addEventListener("click", lbClose); $("lbPrev").addEventListener("click", ()=>lbGo(-1)); $("lbNext").addEventListener("click", ()=>lbGo(1));
$("lbIn").addEventListener("click", ()=>lbZoom(LB.s*1.6)); $("lbOut").addEventListener("click", ()=>lbZoom(LB.s/1.6));
lb.addEventListener("keydown", e => { if(e.key==="ArrowLeft") lbGo(-1); if(e.key==="ArrowRight") lbGo(1); if(e.key==="+"||e.key==="=") lbZoom(LB.s*1.4); if(e.key==="-") lbZoom(LB.s/1.4); });
const center = (cx, cy) => { const r = lbStage.getBoundingClientRect(); return [cx-(r.left+r.width/2), cy-(r.top+r.height/2)]; };
lbStage.addEventListener("wheel", e => { e.preventDefault(); const [x,y] = center(e.clientX, e.clientY); lbZoom(LB.s*(e.deltaY<0?1.2:1/1.2), x, y); }, {passive:false});
const ptr = new Map(); let g0 = null, lastTap = 0, moved = false;
lbStage.addEventListener("pointerdown", e => { try{ lbStage.setPointerCapture(e.pointerId); }catch(_){} ptr.set(e.pointerId, {x:e.clientX, y:e.clientY}); if(ptr.size===1) moved = false;
  const p = [...ptr.values()];
  g0 = p.length===2 ? { d: Math.hypot(p[0].x-p[1].x, p[0].y-p[1].y), s: LB.s, mx:(p[0].x+p[1].x)/2, my:(p[0].y+p[1].y)/2, x: LB.x, y: LB.y } : { px: e.clientX, py: e.clientY, x: LB.x, y: LB.y }; });
lbStage.addEventListener("pointermove", e => { if(!ptr.has(e.pointerId)) return; ptr.set(e.pointerId, {x:e.clientX, y:e.clientY}); const p = [...ptr.values()];
  if(p.length===2 && g0 && g0.d){ const d = Math.hypot(p[0].x-p[1].x, p[0].y-p[1].y); const [cx,cy] = center(g0.mx, g0.my); LB.x=g0.x; LB.y=g0.y; LB.s=g0.s; lbZoom(g0.s*d/g0.d, cx, cy); moved = true; return; }
  if(p.length===1 && g0 && g0.px!=null){ const dx = e.clientX-g0.px, dy = e.clientY-g0.py; if(Math.abs(dx)+Math.abs(dy)>6) moved = true;
    if(LB.s>1.01){ LB.x = g0.x+dx; LB.y = g0.y+dy; lbClamp(); lbApply(); } else if(moved){ lbImg.style.transform = `translateX(${dx}px)`; } } });
const endPtr = e => { if(!ptr.has(e.pointerId)) return; const wasOne = ptr.size===1; ptr.delete(e.pointerId);
  if(wasOne && g0 && g0.px!=null){ const dx = e.clientX-g0.px;
    if(LB.s<=1.01 && moved && Math.abs(dx)>60){ lbGo(dx<0?1:-1); }
    else if(!moved){ const now = Date.now(); if(now-lastTap<320){ const [x,y] = center(e.clientX, e.clientY); lbZoom(LB.s>1.01?1:2.5, x, y); lastTap = 0; } else { lastTap = now; } }
    if(LB.s<=1.01) lbApply(); }
  const p = [...ptr.values()]; g0 = p.length===1 ? { px:p[0].x, py:p[0].y, x:LB.x, y:LB.y } : null; };
lbStage.addEventListener("pointerup", endPtr); lbStage.addEventListener("pointercancel", endPtr);

/* tính vay */
const num = id => { const v=parseFloat(String($(id).value).replace(/\s/g,"").replace(",",".")); return isFinite(v)?v:0; };
const money = v => { const m=v/1e6; if(!isFinite(m)||m<=0) return "–"; return m>=1000 ? (m/1000).toFixed(2).replace(/\.?0+$/,"").replace(".",",")+" tỷ" : Math.round(m).toLocaleString("vi-VN")+" triệu"; };
function loan(){
  const price=num("ln-price")*1e9, P=price*Math.min(100,num("ln-ltv"))/100, n=Math.max(1,Math.round(num("ln-yrs")*12)), r=num("ln-rate")/1200, g=Math.max(0,Math.min(Math.round(num("ln-grace")),n-1)), sp=Math.max(0,Math.min(Math.round(num("ln-sup")),n));
  /* dư nợ giảm dần; ân hạn gốc g tháng (chỉ trả lãi); CĐT hỗ trợ lãi 0% sp tháng đầu */
  const pay=[]; let bal=P, tot=0, sup=0; for(let k=0;k<n;k++){ const it=bal*r, pr=k>=g?P/(n-g):0; if(k<sp) sup+=it; else tot+=it; pay.push((k<sp?0:it)+pr); bal-=pr; }
  const nz=pay.findIndex(v=>v>1);
  if(pay[0]<=1&&nz>0){ $("ln-firstL").textContent=nz+" tháng đầu khách trả"; $("ln-first").textContent="0 đồng"; $("ln-firstS").textContent="Chủ đầu tư hỗ trợ lãi"+(g>=nz?", ân hạn gốc":"")+" · tiết kiệm "+money(sup); }
  else { $("ln-firstL").textContent="Tháng đầu trả khoảng"; $("ln-first").textContent=money(pay[0]); $("ln-firstS").textContent=g>0?"Ân hạn gốc "+g+" tháng: chỉ trả lãi":""; }
  const k2=nz>0&&pay[0]<=1?nz:g; $("ln-eqL").textContent="Từ tháng "+(k2+1)+" trả khoảng"+(k2<g?" (chỉ trả lãi)":""); $("ln-eq").textContent=money(pay[Math.min(k2,n-1)]);
  $("ln-own").textContent=money(price-P); $("ln-loan").textContent=money(P); $("ln-int").textContent=money(tot);
}
/* chọn dự án → điền theo chính sách bán hàng (Sheet cột loan: "tỷ lệ vay | lãi suất | hỗ trợ") */
const monthsTo = (y,m) => { const d=new Date(); return Math.max(0,(y-d.getFullYear())*12+(m-(d.getMonth()+1))); };
const handoverM = p => { const h=String(p.handover||""), q=h.match(/quý\s*(IV|III|II|I|[1-4])\s*[\/\-]?\s*(20\d\d)/i), mm=h.match(/(\d{1,2})\s*\/\s*(20\d\d)/), y=h.match(/(20\d\d)/);
  if(q){ const Q={I:1,II:2,III:3,IV:4}[q[1].toUpperCase()]||+q[1]; return monthsTo(+q[2],Q*3); } if(mm) return monthsTo(+mm[2],+mm[1]); if(y) return monthsTo(+y[1],12); const i=pairs(p.info).find(([k])=>/bàn giao/i.test(k)); return i&&!/bàn giao/i.test(h)?handoverM({handover:i[1]}):0; };
let EST=0;
const supMonths = (p,t) => { let m;
  if((m=t.match(/(\d+)\s*tháng\s*sau\s*(bàn giao|nhận nhà)/i))) return handoverM(p)+ +m[1];
  if((m=t.match(/đến\s*(?:ngày\s*)?(\d{1,2})\/(\d{1,2})\/(20\d\d)/i))) return monthsTo(+m[3],+m[2]);
  if((m=t.match(/đến\s*(?:tháng\s*)?(\d{1,2})\/(20\d\d)/i))) return monthsTo(+m[2],+m[1]);
  if((m=t.match(/(\d+)\s*tháng/i))) return +m[1];
  if(/khi\s*(bàn giao|nhận nhà)/i.test(t)){ const hm=handoverM(p); if(hm) return hm;
    if((m=t.match(/tối đa\s*(?:ngày\s*)?(\d{1,2})\/(\d{1,2})\/(20\d\d)/i))) return monthsTo(+m[3],+m[2]); return EST=24; }
  return 0; };
/* gói vay của dự án: hệ số giá vay / giá TT sớm, số tháng 0đ gốc 0đ lãi (sp) và tổng số tháng ân hạn gốc (g) */
function loanPlan(p,note){
  const num=s=>parseFloat(String(s).replace(",","."));
  const rows=String(p.policy||"").split("\n").filter(l=>!/^\s*[@+]/.test(l)&&l.includes("|")).map(l=>{ const [name,head="",txt=""]=l.split("|").map(s=>s.trim()); return {name,head,txt}; });
  const LO=rows.find(r=>/^Vay/i.test(r.name)), T=rows.find(r=>/^Thanh toán sớm/i.test(r.name)&&/(?:Chiết khấu|Hỗ trợ)\s+\d+(?:[.,]\d+)?%(?!\s*\/)/i.test(r.head));
  const ck=T?num(/(?:Chiết khấu|Hỗ trợ)\s+(\d+(?:[.,]\d+)?)%/i.exec(T.head)[1]):0;
  const all=LO?LO.head+" ; "+LO.txt:"", up=(/cộng(?: thêm)?\s+(\d+(?:[.,]\d+)?)%\s*giá gốc/i.exec(all)||[])[1], lck=LO&&/Chiết khấu\s+(\d+(?:[.,]\d+)?)%(?!\s*\/)/i.exec(LO.head);
  const fl=up?1+num(up)/100:lck?1-num(lck[1])/100:1, kf=LO&&T?fl/(1-ck/100):1;
  EST=0; const sp=/0\s*%/.test(note)?supMonths(p,note):0;
  /* theo đúng chữ chính sách: ân hạn gốc chỉ tính khi chính sách có ghi ("ân hạn gốc 24 tháng" → 24; "0% lãi và ân hạn gốc đến …" → bằng thời gian 0% lãi) */
  const ag=/ân hạn (?:nợ )?gốc\s*(\d+)\s*tháng/i.exec(all+" ; "+note), af=/([\d.,]+)%\/năm\s*(?:(?:và|&)\s*ân hạn (?:nợ )?gốc\s*)?trong\s*(\d+)\s*tháng/i.exec(all), afg=af&&/ân hạn/i.test(af[0]);
  const body=note.replace(/^0\s*%\s*lãi(?:\s*suất)?\s*/i,"").trim(), both=/^(?:và|&)\s*ân hạn (?:nợ )?gốc/i.test(body), spTxt=body.replace(/^(?:và|&)\s*ân hạn (?:nợ )?gốc\s*/i,"").trim();
  /* thời gian hỗ trợ lãi 0% luôn đi kèm ân hạn gốc (0đ gốc · 0đ lãi); sau HTLS chính sách ghi "lãi X%/năm và ân hạn gốc trong N tháng" → ân hạn gốc thêm N tháng;
     chính sách ghi "ân hạn nợ gốc N tháng" dài hơn thời gian 0% lãi → lấy N */
  const agN=ag?+ag[1]:0, g=afg?sp+ +af[2]:Math.max(sp,agN), ex=/^\d+\s*tháng/i.test(spTxt);
  return {kf,up:up?up.replace(".",","):"",sp,g,afg,both,spTxt,ex,rate:af?af[1]:"",after:af?`lãi ${af[1]}%/năm trong ${af[2]} tháng`:""};
}
function fillLoanProjects(list){
  const sel=$("ln-proj"); if(!sel) return; const cur=sel.value;
  const L=list.filter(p=>String(p.loan||"").trim()&&(hotRows(p).length||prices(p).length));
  sel.innerHTML='<option value="">Tự nhập thông tin</option>'+L.map(p=>`<option value="${esc(p.name)}">${esc(p.name)}</option>`).join(""); sel.value=cur;
  sel.onchange=()=>{ const p=L.find(x=>x.name===sel.value), pol=$("ln-pol");
    if(!p){ pol.hidden=true; $("ln-unitL").hidden=true; return; }
    /* danh sách căn đang có (cột "căn tốt" cập nhật hằng tuần), rẻ nhất lên đầu và được chọn sẵn */
    const U=hotRows(p).filter(r=>!isLK(r)).sort((x,y)=>(vayNum(x)||hotNum(x))-(vayNum(y)||hotNum(y))), us=$("ln-unit");
    /* máy tính này tính cho phương án VAY: giá "căn tốt" là giá thanh toán sớm → quy sang giá khi chọn gói vay
       (gói vay ghi "cộng thêm X% giá gốc" → giá gốc + X%; không ghi chiết khấu → giá gốc) */
    const a=String(p.loan).split(/\s*\|\s*/), note=a[2]||"", LP=loanPlan(p,note), kf=LP.kf, vp=r=>vayNum(r)||Math.round(hotNum(r)*kf*100)/100, f2=x=>String(x).replace(".",",");
    const real=U.length&&U.every(r=>vayNum(r));
    us.innerHTML=U.map((r,k)=>`<option value="${k}">${esc([r.type,r.area].filter(Boolean).join(" · "))} — ${f2(vp(r))} tỷ giá vay${vp(r)!==hotNum(r)?` (TT sớm ${esc(String(r.price))}${/tỷ/i.test(r.price)?"":" tỷ"})`:""}</option>`).join("")+(U.length?'<option value="">Căn khác: tự nhập giá</option>':"");
    $("ln-unitL").hidden=!U.length;
    us.onchange=()=>{ const r=U[+us.value]; if(us.value!==""&&r){ $("ln-price").value=f2(vp(r)); loan(); } else { $("ln-price").focus(); } };
    const h=U[0], pr=h?vp(h):Math.round(Math.min(...prices(p))*kf*100)/100;
    $("ln-price").value=f2(pr); $("ln-ltv").value=parseFloat(a[0])||70; $("ln-rate").value=a[1]||LP.rate||"9,5";
    $("ln-sup").value=LP.sp; $("ln-grace").value=LP.g;
    const gr=LP.sp?`<b>0đ gốc · 0đ lãi</b> ${esc(LP.spTxt)}${LP.ex?"":` (tính từ nay khoảng ${LP.sp} tháng)`}`+(LP.after?`; sau đó ${esc(LP.after)}${LP.afg?", <b>vẫn chưa trả gốc</b>":""}`:"")+(LP.g>LP.sp&&!LP.afg?`; sau đó chỉ trả lãi, <b>ân hạn gốc đến hết tháng ${LP.g}</b>`:""):"trả gốc + lãi ngay khi giải ngân";
    pol.innerHTML=`<b>Gói vay ${esc(p.name)}:</b> vay đến ${esc(parseFloat(a[0])||70)}% · ${gr}.${h?` Giá trong ô là <b>giá căn khi chọn gói vay</b> ${real?"theo bảng hàng chủ đầu tư":`(${LP.up?"giá gốc + "+esc(LP.up)+"%":"giá gốc"})`}${vp(h)!==hotNum(h)?", cao hơn giá thanh toán sớm":""}. Căn đang mở bán cập nhật ${esc((document.querySelector(".hotDate")||{}).textContent||"")}; bấm ô Chọn căn để xem căn khác.`:""}${EST?" Thời gian hỗ trợ lãi ước tính "+EST+" tháng vì chưa có ngày bàn giao.":""}`; pol.hidden=false;
    const need=document.querySelector('#tinh-vay [data-need]'); if(need) need.dataset.need="Cần phương án vay dự án "+p.name;
    loan(); };
}
$("loanForm").addEventListener("input", loan); $("loanForm").addEventListener("submit", e=>e.preventDefault()); loan();

/* hiệu ứng khi cuộn */
let io=null;
function observe(){
  if(!("IntersectionObserver" in window)){ document.querySelectorAll(".reveal").forEach(el=>el.classList.add("in")); return; }
  io = io || new IntersectionObserver(es=>es.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } }),{rootMargin:"0px 0px -8% 0px"});
  document.querySelectorAll(".reveal:not(.in)").forEach(el=>io.observe(el));
  /* dự phòng: trình duyệt trong Zalo/Facebook đôi khi không báo cuộn -> hiện hết sau 2,5 giây */
  clearTimeout(observe.t); observe.t=setTimeout(()=>document.querySelectorAll(".reveal:not(.in)").forEach(el=>el.classList.add("in")),2500);
}
const top_=$("top"); const onScroll=()=>top_.classList.toggle("solid", scrollY>60); addEventListener("scroll", onScroll, {passive:true}); onScroll();

/* tải dữ liệu từ Google Sheet */
/* 5 dự án ưu tiên đẩy top Google luôn đứng đầu trang chủ (05/12/2026) */
const PRIO=['Iconia Lakeside','Vinhomes Global Gate Hạ Long','Gamuda Central Park','Vinhomes Global Centre','Vinhomes Global Gate Cổ Loa'], prioRank=p=>{ const k=PRIO.indexOf(p.name); return k<0?99:k; };
function apply(d){ (d.projects||[]).forEach(p=>{ if(p.name==="Vinhomes Olympic") p.name="Vinhomes Global Centre"; }); const BG=window.__BG; if(d.projects) d.projects=d.projects.map((p,i)=>({p,i})).sort((a,b)=>prioRank(a.p)-prioRank(b.p)||a.i-b.i).map(x=>x.p); if(BG) (d.projects||[]).forEach(p=>{ if(BG[p.name]) p.bangiao=BG[p.name]; }); const X=window.__PREVIEW; if(X){ d.projects=d.projects||[]; d.projects.forEach(p=>Object.assign(p,X[p.name]||{})); Object.entries(X).forEach(([n,o])=>{ if(o.__new && !d.projects.some(p=>p.name===n)) d.projects.push(Object.assign({name:n},o)); }); } renderProjects(d.projects||[]); renderVideos(window.__VIDS||d.videos||[]); renderProfile(d.profile||{}); renderHot(d.projects||[]); renderCompare(); observe(); route(); if(window.__cmpGo) [350,1200].forEach(ms=>setTimeout(()=>$("so-sanh").scrollIntoView({behavior:"instant"}),ms)); }
async function load(){
  let cache=null; try{ cache=JSON.parse(localStorage.getItem("site-cache-v2")||"null"); }catch(e){}
  if(cache) apply(cache);
  /* dự phòng 28/12/2026: Google Sheet lỗi, bị đóng hoặc quá 6 giây chưa trả lời -> dùng bản dữ liệu lưu ngay trên web (/data.json, tạo mỗi lần đăng) */
  let live=false, snapP=null;
  const snap=()=>snapP=snapP||(async()=>{ try{ const s=await (await fetch("/data.json",{cache:"no-cache"})).json(); if(!live && s.ok && !(cache && (cache.at||0)>=(s.at||0))) apply(s); return !!s.ok; }catch(e){ return false; } })();
  const slow=setTimeout(snap,6000);
  try{ const r=await fetch(API+"?action=site&t="+Date.now(),{cache:"no-store"}); const j=await r.json();
    if(j.ok && (j.projects||[]).length){ live=true; clearTimeout(slow); apply(j); try{ localStorage.setItem("site-cache-v2",JSON.stringify(Object.assign({},j,{at:Date.now()}))); }catch(e){} return; } }catch(e){}
  clearTimeout(slow);
  if(!(await snap()) && !cache) apply({profile:{name:"Nguyễn Trí Trung",title:"Chuyên viên kinh doanh · Galaxy Group",area:"Hà Nội - Hưng Yên"},projects:[],videos:[]});
}
$("year").textContent=new Date().getFullYear();

/* form khách để lại thông tin */
$("leadForm").addEventListener("submit", async e=>{
  e.preventDefault();
  const f=new FormData(e.target), err=$("lf-err"), btn=$("lf-btn");
  const name=String(f.get("name")||"").trim(), phone=digits(f.get("phone"));
  err.hidden=true;
  if(!name){ err.textContent="Anh chị nhập giúp họ tên."; err.hidden=false; $("lf-name").focus(); return; }
  if(!/^0\d{9,10}$/.test(phone)){ err.textContent="Số điện thoại chưa đúng, anh chị kiểm tra lại giúp."; err.hidden=false; $("lf-phone").focus(); return; }
  const needs=f.getAll("need"), msg=[needs.length?"Nhu cầu: "+needs.join(", "):"", String(f.get("message")||"").trim()].filter(Boolean).join(". ");
  btn.disabled=true; btn.textContent="Đang gửi…";
  try{
    const r=await fetch(API,{method:"POST",body:JSON.stringify({action:"lead",name,phone,project:f.get("project"),message:msg,website:f.get("website")})});
    const j=await r.json(); if(!j.ok) throw new Error(j.error); track("generate_lead",{form:"form_chinh",project:String(f.get("project")||"")});
    e.target.hidden=true; $("lf-done").hidden=false;
  }catch(x){
    err.textContent = P.phone ? `Chưa gửi được. Anh chị gọi trực tiếp ${fmtPhone(P.phone)} giúp tôi.` : "Chưa gửi được, anh chị thử lại sau ít phút."; err.hidden=false;
  }finally{ btn.disabled=false; btn.textContent="Gửi thông tin"; }
});
load(); observe();
