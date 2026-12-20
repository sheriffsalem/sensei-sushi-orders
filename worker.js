// Sensei Sushi orders + bookings API and admin dashboard (Cloudflare Worker + D1)
const MENU = {"i0": {"n": "Classic Shrimp", "c": "Noodles", "v": [["", 260]]}, "i1": {"n": "Classic Beef", "c": "Noodles", "v": [["", 240]]}, "i2": {"n": "Sweet & Sour Shrimp", "c": "Noodles", "v": [["", 270]]}, "i3": {"n": "Creamy Sesame Noodles", "c": "Noodles", "v": [["", 240]]}, "i4": {"n": "Beef Ramen", "c": "Noodles", "v": [["", 250]]}, "i5": {"n": "Spicy Lemon", "c": "Fried Rolls", "v": [["5 pcs", 150], ["10 pcs", 280]]}, "i6": {"n": "New Hot Roll", "c": "Fried Rolls", "v": [["5 pcs", 175], ["10 pcs", 330]]}, "i7": {"n": "Crispy Shrimp", "c": "Fried Rolls", "v": [["5 pcs", 125], ["10 pcs", 230]]}, "i8": {"n": "Golden Lemon", "c": "Fried Rolls", "v": [["5 pcs", 175]]}, "i9": {"n": "Creamy Lava", "c": "Fried Rolls", "v": [["5 pcs", 175]]}, "i10": {"n": "Dragon Roll", "c": "Fried Rolls", "v": [["5 pcs", 125]]}, "i11": {"n": "Volcano", "c": "Fried Rolls", "v": [["5 pcs", 200]]}, "i12": {"n": "Hot Dynamite", "c": "Fried Rolls", "v": [["5 pcs", 200]]}, "i13": {"n": "Crispy Crab", "c": "Fried Rolls", "v": [["5 pcs", 175]]}, "i14": {"n": "California", "c": "Maki Rolls", "v": [["5 pcs", 125]]}, "i15": {"n": "Crab Masago", "c": "Maki Rolls", "v": [["5 pcs", 150]]}, "i16": {"n": "New Philadelphia", "c": "Maki Rolls", "v": [["5 pcs", 150]]}, "i17": {"n": "Pinky G Roll", "c": "Maki Rolls", "v": [["5 pcs", 200]]}, "i18": {"n": "Shrimp Paste", "c": "Maki Rolls", "v": [["5 pcs", 175]]}, "i19": {"n": "Alaska Roll", "c": "Maki Rolls", "v": [["5 pcs", 125]]}, "i20": {"n": "Smoked Salmon Roll", "c": "Maki Rolls", "v": [["5 pcs", 150]]}, "i21": {"n": "Merry Roll", "c": "Maki Rolls", "v": [["5 pcs", 200]]}, "i22": {"n": "Philadelphia", "c": "Maki Rolls", "v": [["5 pcs", 225]]}, "i23": {"n": "Crab Maki", "c": "Hosomaki", "v": [["5 pcs", 120]]}, "i24": {"n": "Shrimp Maki", "c": "Hosomaki", "v": [["5 pcs", 135]]}, "i25": {"n": "Futomaki Roll", "c": "Hosomaki", "v": [["5 pcs", 150]]}, "i26": {"n": "Crab", "c": "Hand Rolls", "v": [["", 75]]}, "i27": {"n": "Shrimp", "c": "Hand Rolls", "v": [["", 100]]}, "i28": {"n": "Salmon Nigiri", "c": "Nigiri", "v": [["", 40]]}, "i29": {"n": "Salmon Mayo Nigiri", "c": "Nigiri", "v": [["", 40]]}, "i30": {"n": "Crab Nigiri", "c": "Nigiri", "v": [["", 30]]}, "i31": {"n": "Red Caviar Nigiri", "c": "Nigiri", "v": [["", 35]]}, "i32": {"n": "Shrimp Nigiri", "c": "Nigiri", "v": [["", 35]]}, "i33": {"n": "Shrimp Tempura Nigiri", "c": "Nigiri", "v": [["", 35]]}, "i34": {"n": "Crab Tempura Nigiri", "c": "Nigiri", "v": [["", 30]]}, "i35": {"n": "Combo", "c": "Combos", "v": [["15 pcs", 440], ["25 pcs", 750], ["45 pcs", 1350]]}, "i36": {"n": "Salmon Sashimi", "c": "Sashimi", "v": [["", 180]]}, "i37": {"n": "Crab Salad", "c": "Sides", "v": [["", 100]]}, "i38": {"n": "Shrimp Salad", "c": "Sides", "v": [["", 100]]}, "i39": {"n": "Shrimp Tempura", "c": "Sides", "v": [["6 pcs", 100]]}, "i40": {"n": "Ginger", "c": "Sides", "v": [["", 25]]}, "i41": {"n": "Wasabi", "c": "Sides", "v": [["", 25]]}, "i42": {"n": "Masago", "c": "Sides", "v": [["", 50]]}, "i43": {"n": "Sauce · Hot Mayo", "c": "Sides", "v": [["", 30]]}, "i44": {"n": "Sauce · Teriyaki", "c": "Sides", "v": [["", 30]]}, "i45": {"n": "Sauce · Sweet Chilli", "c": "Sides", "v": [["", 30]]}, "i46": {"n": "Sauce · Soya", "c": "Sides", "v": [["", 30]]}, "i47": {"n": "Sauce · Sriracha", "c": "Sides", "v": [["", 30]]}, "i48": {"n": "Water", "c": "Drinks", "v": [["", 15]]}, "i49": {"n": "V Cola", "c": "Drinks", "v": [["", 25]]}, "i50": {"n": "Blue Tea", "c": "Drinks", "v": [["", 80]]}};
const DASH = "<!doctype html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\">\n<meta name=\"theme-color\" content=\"#0b0b0c\">\n<title>سينسي سوشي — الطلبات</title>\n<link rel=\"manifest\" href=\"/manifest.webmanifest\">\n<style>\n:root{--bg:#0b0b0c;--ink:#151517;--ink2:#1c1c1f;--line:#2a2a2e;--line2:#3a3a40;--white:#f4f2ee;--muted:#9c9a96;--red:#da0f10;--green:#1f9d55;--amber:#d99a00;--blue:#2f6fed}\n*{box-sizing:border-box}\nhtml,body{margin:0;padding:0;background:var(--bg);color:var(--white);font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",Tahoma,Arial,sans-serif}\nbody{padding-bottom:80px;-webkit-text-size-adjust:100%}\nheader{position:sticky;top:0;z-index:20;background:rgba(11,11,12,.96);backdrop-filter:blur(8px);border-bottom:1px solid var(--line);padding:10px 14px;display:flex;align-items:center;gap:10px}\nheader h1{font-size:1rem;margin:0;flex:1;font-weight:800;letter-spacing:.02em}\nheader .dot{width:8px;height:8px;border-radius:50%;background:var(--green);flex:0 0 auto}\nheader .dot.off{background:var(--red)}\nheader button{background:transparent;border:1px solid var(--line2);color:var(--muted);border-radius:8px;padding:6px 10px;font:inherit;font-size:.78rem}\nnav{display:flex;gap:6px;padding:10px 14px 0}\nnav button{flex:1;background:var(--ink);border:1px solid var(--line);color:var(--muted);border-radius:10px;padding:9px 6px;font:inherit;font-size:.86rem;font-weight:700}\nnav button.on{background:var(--red);border-color:var(--red);color:#fff}\nmain{padding:12px 14px}\n.card{background:var(--ink);border:1px solid var(--line);border-radius:14px;padding:12px 13px;margin-bottom:10px}\n.card.new{border-color:var(--red)}\n.card .top{display:flex;align-items:center;gap:8px;margin-bottom:6px}\n.card .code{font-weight:800;font-size:.9rem;color:var(--red);font-variant-numeric:tabular-nums}\n.card .time{font-size:.72rem;color:var(--muted);margin-right:auto}\n.card .who{font-size:.95rem;font-weight:700}\n.card .phone{color:var(--white);text-decoration:none;font-size:.9rem;font-variant-numeric:tabular-nums}\n.card .addr{font-size:.84rem;color:var(--muted);line-height:1.5;margin-top:4px}\n.items{margin:8px 0 0;padding:0;list-style:none;font-size:.86rem}\n.items li{display:flex;gap:8px;padding:3px 0;border-bottom:1px dotted var(--line)}\n.items li:last-child{border:0}\n.items .q{color:var(--red);font-weight:800;flex:0 0 auto}\n.items .nm{flex:1}\n.items .pr{color:var(--muted);font-variant-numeric:tabular-nums}\n.total{display:flex;justify-content:space-between;margin-top:8px;font-weight:800;font-size:1rem;border-top:1px solid var(--line);padding-top:8px}\n.total b{color:var(--red)}\n.note{font-size:.82rem;color:var(--amber);margin-top:6px}\n.actions{display:flex;gap:6px;margin-top:10px;flex-wrap:wrap}\n.actions a,.actions button{flex:1 1 auto;min-width:70px;text-align:center;text-decoration:none;font:inherit;font-size:.78rem;font-weight:700;border-radius:9px;padding:8px 6px;border:1px solid var(--line2);background:var(--ink2);color:var(--white)}\n.actions .call{background:var(--green);border-color:var(--green)}\n.actions .go{background:var(--blue);border-color:var(--blue)}\n.actions .done{background:#2a2a2e}\n.badge{display:inline-block;font-size:.68rem;font-weight:800;padding:3px 7px;border-radius:999px;border:1px solid var(--line2);color:var(--muted)}\n.badge.new{color:#fff;background:var(--red);border-color:var(--red)}\n.badge.confirmed{color:#fff;background:var(--blue);border-color:var(--blue)}\n.badge.out{color:#111;background:var(--amber);border-color:var(--amber)}\n.badge.done{color:#fff;background:var(--green);border-color:var(--green)}\n.badge.cancelled{opacity:.5}\nh2{font-size:.95rem;margin:16px 0 8px;color:var(--muted);font-weight:800}\n.empty{text-align:center;color:var(--muted);font-size:.9rem;padding:40px 0}\n.filters{display:flex;gap:6px;margin-bottom:10px}\n.filters input{flex:1;background:var(--ink);border:1px solid var(--line);color:var(--white);border-radius:9px;padding:9px 11px;font:inherit;font-size:.9rem}\n.filters button{background:var(--ink);border:1px solid var(--line);color:var(--muted);border-radius:9px;padding:9px 12px;font:inherit;font-size:.82rem;font-weight:700}\n.stat{display:flex;gap:8px;margin-bottom:12px}\n.stat div{flex:1;background:var(--ink);border:1px solid var(--line);border-radius:12px;padding:10px;text-align:center}\n.stat b{display:block;font-size:1.3rem;color:var(--red)}\n.stat span{font-size:.7rem;color:var(--muted)}\n.topic{font-family:ui-monospace,Menlo,monospace;background:#000;border:1px solid var(--line2);border-radius:9px;padding:10px;word-break:break-all;font-size:.86rem;direction:ltr;text-align:left}\n.setrow{display:flex;gap:8px;margin-top:10px}\n.setrow a,.setrow button{flex:1;text-align:center;text-decoration:none;font:inherit;font-size:.85rem;font-weight:700;border-radius:9px;padding:10px;background:var(--ink2);border:1px solid var(--line2);color:var(--white)}\n.setrow .primary{background:var(--red);border-color:var(--red)}\n#toast{position:fixed;left:12px;right:12px;bottom:16px;z-index:50;background:var(--red);color:#fff;border-radius:12px;padding:12px 14px;font-weight:800;font-size:.9rem;box-shadow:0 8px 30px rgba(0,0,0,.6);display:none}\n.hint{font-size:.78rem;color:var(--muted);line-height:1.6;margin-top:8px}\n\n/* ===== card redesign: state, next action, details ===== */\n.ocard{background:var(--ink);border:1px solid var(--line);border-radius:14px;margin-bottom:12px;overflow:hidden}\n.ocard.new{border-color:var(--red);box-shadow:0 0 0 1px rgba(218,15,16,.35)}\n.ocard .head{display:flex;align-items:center;gap:8px;padding:11px 13px;background:var(--ink2);border-bottom:1px solid var(--line)}\n.ocard .head .code{font-size:.95rem}\n.ocard .head .time{font-size:.72rem;color:var(--muted);margin-right:auto;font-variant-numeric:tabular-nums}\n.flag{background:var(--red);color:#fff;font-size:.74rem;font-weight:800;padding:7px 13px;display:flex;align-items:center;gap:7px}\n.flag:before{content:\"\";width:7px;height:7px;border-radius:50%;background:#fff;flex:0 0 auto}\n.ocard .body{padding:13px}\n.mtag{font-size:.68rem;font-weight:800;padding:3px 9px;border-radius:999px;border:1px solid var(--line2);color:var(--white);background:#1b1b1f;white-space:nowrap;flex:0 0 auto}\n.ocard .head .time{white-space:nowrap;flex:0 0 auto}\n.mtag.pickup{color:#f2c14e;border-color:rgba(242,193,78,.45);background:rgba(242,193,78,.12)}\n.fee .frow{display:flex;gap:8px;align-items:center}\n.fee input{flex:1;min-width:0;background:#0e0e10;border:1px solid var(--line2);border-radius:10px;padding:9px 10px;color:var(--white);font:inherit;font-size:.95rem;font-variant-numeric:tabular-nums}\n.fee input:focus{outline:none;border-color:var(--red);box-shadow:0 0 0 3px rgba(218,15,16,.18)}\n.fee button{background:var(--red);border:0;border-radius:10px;color:#fff;font:inherit;font-weight:800;font-size:.85rem;padding:10px 16px;cursor:pointer;flex:0 0 auto}\n.fee button:disabled{background:#3a3a3d;color:#9c9a96}\n.fee .fnote{margin:7px 0 0;font-size:.72rem;color:var(--muted);line-height:1.55}\n.fee .fsum{margin:8px 0 0;font-size:.82rem;font-weight:800;color:var(--white)}\n.fee .fsum span{color:var(--muted);font-weight:700}\n.steps{display:flex;margin:0 0 14px}\n.steps .st{flex:1;text-align:center;font-size:.7rem;color:var(--muted);position:relative;line-height:1.35;padding:0 2px}\n.steps .st .n{width:24px;height:24px;border-radius:50%;border:2px solid var(--line2);margin:0 auto 5px;display:flex;align-items:center;justify-content:center;font-size:.75rem;font-weight:800;background:var(--bg);color:var(--muted);position:relative;z-index:1}\n.steps .st.done{color:var(--white)}\n.steps .st.done .n{border-color:var(--green);background:var(--green);color:#fff}\n.steps .st.on{color:var(--white);font-weight:800}\n.steps .st.on .n{border-color:var(--red);background:var(--red);color:#fff;box-shadow:0 0 0 4px rgba(218,15,16,.16)}\n.steps .st:not(:last-child):after{content:\"\";position:absolute;top:11px;right:-50%;width:100%;height:2px;background:var(--line);z-index:0}\n.steps .st.done:not(:last-child):after{background:var(--green)}\n.next{margin:0 0 13px}\n.next .lb{font-size:.72rem;color:var(--muted);font-weight:800;margin-bottom:7px}\n.next .big{display:block;width:100%;border:0;border-radius:12px;padding:15px 12px;font:inherit;font-size:1rem;font-weight:800;background:var(--green);color:#fff;letter-spacing:.01em}\n.next .big:active{transform:scale(.99)}\n.next .sub{margin:7px 0 0;font-size:.74rem;color:var(--muted);text-align:center;line-height:1.4}\n.settled{display:flex;align-items:center;gap:8px;border-radius:12px;padding:13px;font-weight:800;font-size:.95rem;margin:0 0 13px}\n.settled.ok{background:rgba(31,157,85,.14);border:1px solid rgba(31,157,85,.6);color:#7fe0a6}\n.settled.off{background:var(--ink2);border:1px solid var(--line2);color:var(--muted)}\n.blk{border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin-bottom:10px;background:#101012}\n.blk h3{margin:0 0 7px;font-size:.7rem;color:var(--muted);font-weight:800}\n.kv{display:flex;gap:10px;font-size:.9rem;padding:3px 0;line-height:1.45}\n.kv .k{color:var(--muted);flex:0 0 64px}\n.kv .v{flex:1;font-weight:700;word-break:break-word}\n.kv .v a{color:var(--white);text-decoration:none;direction:ltr;display:inline-block;font-variant-numeric:tabular-nums;border-bottom:1px dashed var(--line2)}\n.blk .items{margin:0}\n.blk .total{margin-top:8px;padding-top:8px}\n.blk .note{margin-top:8px}\n.more{display:flex;gap:10px;align-items:center;justify-content:space-between;margin-top:2px}\n.more .left{display:flex;gap:14px;flex-wrap:wrap}\n.more a,.more button{background:transparent;border:0;color:var(--muted);font:inherit;font-size:.78rem;font-weight:700;padding:8px 0;text-decoration:underline;text-decoration-color:var(--line2);text-underline-offset:3px}\n.more .danger{color:#e05656;text-decoration-color:rgba(224,86,86,.45)}\n\n/* ===== stats ===== */\nnav button{font-size:.8rem;padding:9px 4px;white-space:nowrap}\n.range{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}\n.range button{background:var(--ink);border:1px solid var(--line);color:var(--muted);border-radius:999px;padding:7px 12px;font:inherit;font-size:.76rem;font-weight:700}\n.range button.on{background:var(--red);border-color:var(--red);color:#fff}\n.dates{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px}\n.dates label{display:flex;flex-direction:column;gap:4px;font-size:.68rem;color:var(--muted);font-weight:800;min-width:0}\n.dates input{background:var(--ink);border:1px solid var(--line);color:var(--white);border-radius:9px;padding:9px 8px;font:inherit;font-size:.86rem;width:100%;min-width:0;max-width:100%;box-sizing:border-box;-webkit-appearance:none;appearance:none;direction:ltr;text-align:center}\n.stxt{font-size:.72rem;color:var(--muted);margin:0 0 11px;line-height:1.5}\n.sgrid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}\n.sbox{background:var(--ink);border:1px solid var(--line);border-radius:12px;padding:11px 12px;min-width:0}\n.sbox b{display:block;font-size:1.28rem;font-weight:800;color:var(--white);font-variant-numeric:tabular-nums;line-height:1.2}\n.sbox b.red{color:var(--red)}\n.sbox span{display:block;font-size:.7rem;color:var(--muted);margin-top:3px}\n.sbox em{display:block;font-style:normal;font-size:.66rem;color:var(--muted);margin-top:4px;line-height:1.4}\n.panel{background:var(--ink);border:1px solid var(--line);border-radius:14px;padding:12px 13px;margin-bottom:12px}\n.panel h3{margin:0 0 10px;font-size:.84rem;font-weight:800;color:var(--white)}\n.panel .cap{font-size:.7rem;color:var(--muted);margin:8px 0 0;line-height:1.5}\n.mtabs{display:flex;gap:6px;margin-bottom:12px}\n.mtabs button{flex:1;background:var(--ink2);border:1px solid var(--line);color:var(--muted);border-radius:8px;padding:7px 3px;font:inherit;font-size:.74rem;font-weight:700}\n.mtabs button.on{background:var(--red);border-color:var(--red);color:#fff}\n.chart{display:flex;align-items:flex-end;gap:2px;height:112px;direction:ltr;padding-top:14px}\n.chart .bar{flex:1 1 0;min-width:2px;background:#3a3a40;border-radius:3px 3px 0 0}\n.chart .bar.on{background:var(--red)}\n.chart .empty{padding:30px 0;text-align:center;width:100%}\n.xaxis{display:flex;justify-content:space-between;font-size:.64rem;color:var(--muted);margin-top:6px;direction:ltr}\n.bars{list-style:none;margin:0;padding:0}\n.bars li{display:flex;align-items:center;gap:8px;font-size:.84rem;padding:6px 0;border-bottom:1px dotted var(--line)}\n.bars li:last-child{border:0}\n.bars .nm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.bars .q{color:var(--muted);font-variant-numeric:tabular-nums;flex:0 0 auto;font-size:.78rem}\n.bars .rev{font-weight:800;font-variant-numeric:tabular-nums;flex:0 0 auto}\n.two{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n.kpi{background:#101012;border:1px solid var(--line);border-radius:11px;padding:9px 6px;text-align:center;min-width:0}\n.kpi b{display:block;font-size:1rem;font-variant-numeric:tabular-nums}\n.kpi span{font-size:.66rem;color:var(--muted);display:block;margin-top:2px}\n\n/* ===== settings forms ===== */\n.setform{display:flex;flex-direction:column;gap:9px;margin-top:8px}\n.setform label{display:flex;flex-direction:column;gap:5px;font-size:.72rem;color:var(--muted);font-weight:800}\n.setform input,.setform select{background:#0e0e10;border:1px solid var(--line2);border-radius:10px;padding:11px 12px;color:var(--white);font:inherit;font-size:.95rem;width:100%;min-width:0}\n.setform input:focus,.setform select:focus{outline:none;border-color:var(--red);box-shadow:0 0 0 3px rgba(218,15,16,.18)}\n.setform .dates2{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n.setform .dates2 label{min-width:0}\n.setform input[type=date]{direction:ltr;text-align:center;box-sizing:border-box;max-width:100%;-webkit-appearance:none;appearance:none}\n.setform button{border:1px solid var(--line2);border-radius:10px;padding:12px;font:inherit;font-weight:800;font-size:.9rem;background:var(--ink2);color:var(--white)}\n.setform button.primary{background:var(--red);border-color:var(--red);color:#fff}\n.setform button.danger{background:#3a1010;border-color:#7a1b1b;color:#ff9d9d}\n.setform button:disabled{opacity:.45}\n.hint.ok{color:#7fe0a6}\n.dates input::-webkit-calendar-picker-indicator,\n.setform input[type=date]::-webkit-calendar-picker-indicator{opacity:.5;margin:0;padding:0}\n.dates input::-webkit-date-and-time-value,\n.setform input[type=date]::-webkit-date-and-time-value{text-align:center;margin:0}\n@media(max-width:359px){\n  .dates,.setform .dates2{grid-template-columns:1fr}\n}\n.whoami{font-size:.68rem;color:var(--muted);border:1px solid var(--line2);border-radius:999px;padding:4px 9px;white-space:nowrap;max-width:38vw;overflow:hidden;text-overflow:ellipsis}\n.whoami.admin{color:#fff;border-color:var(--red);background:rgba(218,15,16,.16)}\n.urow{display:flex;align-items:center;gap:7px;flex-wrap:wrap;border-top:1px solid var(--line);padding:10px 0;margin-top:2px}\n.urow .uname{flex:1 1 100%;display:flex;flex-direction:column;gap:2px;min-width:0}\n.urow .uname b{font-size:.9rem}\n.urow .uname span{font-size:.66rem;color:var(--muted)}\n.urow select{flex:1 1 90px;min-width:0;background:#0e0e10;border:1px solid var(--line2);border-radius:8px;padding:8px 6px;color:var(--white);font:inherit;font-size:.8rem}\n.urow button{flex:0 0 auto;background:var(--ink2);border:1px solid var(--line2);border-radius:8px;padding:8px 10px;color:var(--white);font:inherit;font-size:.76rem;font-weight:700}\n.urow button.off{color:#ff9d9d;border-color:#7a1b1b}\n.urow button.on{color:#7fe0a6;border-color:#1f6b45}\n.urow .me{font-size:.68rem;color:var(--muted);border:1px solid var(--line2);border-radius:999px;padding:3px 9px}\n\n</style>\n</head>\n<body>\n<header>\n  <span class=\"dot\" id=\"dot\"></span>\n  <h1>سينسي سوشي — لوحة الطلبات</h1>\n  <span class=\"whoami\" id=\"whoami\"></span>\n  <button id=\"refresh\">تحديث</button>\n  <button id=\"logout\">خروج</button>\n</header>\n<nav>\n  <button data-tab=\"orders\" class=\"on\">الطلبات <span id=\"nOrders\"></span></button>\n  <button data-tab=\"bookings\">الحجوزات <span id=\"nBookings\"></span></button>\n  <button data-tab=\"stats\">الإحصائيات</button>\n  <button data-tab=\"settings\">الإعدادات</button>\n</nav>\n<main>\n  <section id=\"tab-orders\">\n    <div class=\"stat\">\n      <div><b id=\"sToday\">0</b><span>طلبات النهاردة</span></div>\n      <div><b id=\"sNew\">0</b><span>جديدة</span></div>\n      <div><b id=\"sSales\">0</b><span>مبيعات النهاردة</span></div>\n    </div>\n    <div class=\"filters\">\n      <input id=\"q\" placeholder=\"دوّر بالاسم أو الرقم\">\n      <button id=\"showAll\">عرض الكل</button>\n    </div>\n    <div id=\"orders\"></div>\n  </section>\n  <section id=\"tab-bookings\" style=\"display:none\">\n    <div class=\"filters\">\n      <input id=\"qb\" placeholder=\"دوّر بالاسم أو الرقم\">\n      <button id=\"showAllB\">عرض الكل</button>\n    </div>\n    <div id=\"bookings\"></div>\n  </section>\n  <section id=\"tab-stats\" style=\"display:none\">\n    <div class=\"range\" id=\"stPresets\">\n      <button data-r=\"today\">النهاردة</button>\n      <button data-r=\"7\">٧ أيام</button>\n      <button data-r=\"30\" class=\"on\">٣٠ يوم</button>\n      <button data-r=\"month\">الشهر ده</button>\n      <button data-r=\"all\">كل الوقت</button>\n    </div>\n    <div class=\"dates\">\n      <label>من<input type=\"date\" id=\"stFrom\"></label>\n      <label>إلى<input type=\"date\" id=\"stTo\"></label>\n    </div>\n    <p class=\"stxt\" id=\"stRange\">…</p>\n    <div class=\"sgrid\" id=\"stTop\"></div>\n    <div class=\"panel\">\n      <h3>على مدار الزمن</h3>\n      <div class=\"mtabs\" id=\"stMetric\">\n        <button data-m=\"sales\" class=\"on\">المبيعات</button>\n        <button data-m=\"orders\">الطلبات</button>\n        <button data-m=\"bookings\">الحجوزات</button>\n      </div>\n      <div class=\"chart\" id=\"stChart\"></div>\n      <div class=\"xaxis\"><span id=\"stX1\"></span><span id=\"stX2\"></span></div>\n      <p class=\"cap\" id=\"stCap\"></p>\n    </div>\n    <div class=\"panel\">\n      <h3>أرقام الفترة</h3>\n      <div class=\"two\" id=\"stGrid\"></div>\n    </div>\n    <div class=\"panel\">\n      <h3>أكتر أصناف اتباعت</h3>\n      <ul class=\"bars\" id=\"stItems\"></ul>\n    </div>\n    <div class=\"panel\">\n      <h3>الطلبات على مدار اليوم</h3>\n      <div class=\"chart\" id=\"stHours\" style=\"height:78px;padding-top:0\"></div>\n      <div class=\"xaxis\"><span>12 AM</span><span>6 AM</span><span>12 PM</span><span>6 PM</span><span>11 PM</span></div>\n    </div>\n  </section>\n  <section id=\"tab-settings\" style=\"display:none\">\n    <div class=\"card\">\n      <div class=\"who\">كلمة سر الداشبورد</div>\n      <div class=\"setform\">\n        <label>كلمة السر الحالية<input type=\"password\" id=\"pcNow\" autocomplete=\"current-password\"></label>\n        <label>كلمة السر الجديدة (٦ حروف على الأقل)<input type=\"password\" id=\"pcNew\" autocomplete=\"new-password\"></label>\n        <button class=\"primary\" id=\"pcSave\">حفظ كلمة السر</button>\n      </div>\n      <p class=\"hint\" id=\"pcMsg\">بعد الحفظ أي جهاز تاني داخل بالقديمة هيخرج لوحده، والجهاز ده هيفضل داخل.</p>\n    </div>\n    <div class=\"card\">\n      <div class=\"who\">المستخدمين</div>\n      <div class=\"setform\">\n        <label>اسم مستخدم جديد<input id=\"nuName\" autocapitalize=\"none\" autocomplete=\"off\" spellcheck=\"false\" placeholder=\"مثال: mohamed\"></label>\n        <label>كلمة السر<input id=\"nuPass\" type=\"password\" autocomplete=\"new-password\"></label>\n        <label>الصلاحية<select id=\"nuRole\"><option value=\"supervisor\">مشرف</option><option value=\"admin\">أدمن</option></select></label>\n        <button class=\"primary\" id=\"nuAdd\">أضف مستخدم</button>\n      </div>\n      <p class=\"hint\" id=\"nuMsg\">الأدمن بيعمل كل حاجة. المشرف بيشوف الطلبات والحجوزات ويغيّر الحالة بس.</p>\n      <div id=\"userList\"></div>\n    </div>\n    <div class=\"card\">\n      <div class=\"who\">تنظيف البيانات</div>\n      <div class=\"setform\">\n        <label>النوع<select id=\"delKind\"><option value=\"orders\">طلبات</option><option value=\"bookings\">حجوزات</option></select></label>\n        <div class=\"dates2\">\n          <label>من<input type=\"date\" id=\"delFrom\"></label>\n          <label>إلى<input type=\"date\" id=\"delTo\"></label>\n        </div>\n        <button id=\"delCount\">احسب اللي هيتحذف</button>\n        <button class=\"danger\" id=\"delGo\" disabled>احذف نهائي</button>\n      </div>\n      <p class=\"hint\" id=\"delMsg\">الحذف نهائي ومش بيرجع. الطلبات بتتحذف بتاريخ إنشائها، والحجوزات بتتحذف بتاريخ يوم الحجز.</p>\n    </div>\n    <div class=\"card\">\n      <div class=\"who\">تنبيه الموبايل</div>\n      <p class=\"hint\">نزّل تطبيق ntfy واشترك في الموضوع ده، وهتوصلك رسالة على الموبايل أول ما ييجي طلب أو حجز.</p>\n      <div class=\"topic\" id=\"topic\">...</div>\n      <div class=\"setrow\">\n        <button class=\"primary\" id=\"copyTopic\">انسخ الموضوع</button>\n        <a id=\"ntfyApp\" href=\"https://ntfy.sh\" target=\"_blank\" rel=\"noopener\">افتح ntfy</a>\n      </div>\n      <div class=\"setrow\">\n        <a id=\"ntfySub\" href=\"#\" target=\"_blank\" rel=\"noopener\">اشترك من هنا</a>\n      </div>\n    </div>\n    <div class=\"card\">\n      <div class=\"who\">تصدير كل البيانات</div>\n      <div class=\"setrow\">\n        <button id=\"csvOrders\">كل الطلبات</button>\n        <button id=\"csvBookings\">كل الحجوزات</button>\n      </div>\n      <p class=\"hint\">بينزّل كل الطلبات أو الحجوزات من أول يوم لحد النهاردة في ملف CSV يفتح في Excel.</p>\n    </div>\n    <div class=\"card\">\n      <div class=\"who\">آخر تحديث</div>\n      <p class=\"hint\" id=\"lastSync\">—</p>\n      <p class=\"hint\">الصفحة بتحدّث نفسها كل ٢٠ ثانية وهي مفتوحة.</p>\n    </div>\n  </section>\n</main>\n<div id=\"toast\"></div>\n<script>\n(function(){\n  var state = {orders:[], bookings:[], topic:'', lastId:0, tab:'orders', all:false, allB:false, loaded:false, stats:null, metric:'sales', range:'30', barIdx:-1};\n  function $(id){return document.getElementById(id);}\n  function el(tag, cls, text){var e=document.createElement(tag); if(cls)e.className=cls; if(text!=null)e.textContent=text; return e;}\n  function money(n){return Number(n||0).toLocaleString('en-US');}\n  function cairo(iso){\n    try{\n      var d=new Date(iso);\n      return d.toLocaleString('ar-EG',{timeZone:'Africa/Cairo',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit',hour12:true});\n    }catch(e){return iso;}\n  }\n  var STATUS = {new:'جديد', confirmed:'مؤكد', out:'مع السواق', done:'تم', cancelled:'ملغي'};\n  function isNew(r){ return Number(r.seen||0)===0 && r.status!=='cancelled'; }\n  function api(path, opts){\n    opts = opts || {};\n    opts.credentials = 'same-origin';\n    if (opts.body && typeof opts.body !== 'string'){ opts.body = JSON.stringify(opts.body); opts.headers = {'content-type':'application/json'}; }\n    return fetch(path, opts).then(function(r){\n      if (r.status === 401){ location.href = '/admin'; throw new Error('auth'); }\n      return r.json();\n    });\n  }\n\n  function beep(){\n    try{\n      var C = window.AudioContext || window.webkitAudioContext; if(!C) return;\n      var c = new C(); var o = c.createOscillator(); var g = c.createGain();\n      o.type='sine'; o.frequency.value=880; g.gain.value=0.18;\n      o.connect(g); g.connect(c.destination); o.start();\n      setTimeout(function(){o.frequency.value=1180;},160);\n      setTimeout(function(){o.stop(); c.close();},420);\n    }catch(e){}\n  }\n  function toast(msg){\n    var t=$('toast'); t.textContent=msg; t.style.display='block';\n    setTimeout(function(){t.style.display='none';},6000);\n  }\n\n  var ORDER_STEPS = ['confirmed','out','done'];\n  var ORDER_LABELS = ['تم التأكيد','مع السواق','تم التسليم'];\n  var BOOK_LABELS = ['وصل الطلب','تم التأكيد'];\n\n  function kv(k, v){\n    var row = el('div','kv');\n    row.appendChild(el('span','k',k));\n    row.appendChild(el('div','v',v));\n    return row;\n  }\n  function kvPhone(k, phone){\n    var row = el('div','kv');\n    row.appendChild(el('span','k',k));\n    var v = el('div','v');\n    var a = el('a',null,phone); a.href='tel:'+phone;\n    v.appendChild(a); row.appendChild(v);\n    return row;\n  }\n  function stepsBar(labels, cur, allDone){\n    var w = el('div','steps');\n    labels.forEach(function(lb,i){\n      var done = allDone || (cur>=0 && i<cur);\n      var on = !allDone && i===cur;\n      var st = el('div','st'+(done?' done':'')+(on?' on':''));\n      st.appendChild(el('div','n', done ? '\\u2713' : String(i+1)));\n      st.appendChild(el('span',null,lb));\n      w.appendChild(st);\n    });\n    return w;\n  }\n  function trackLink(r){\n    if(!r.token) return null;\n    var a = el('a',null,'صفحة العميل'); a.href = '/t/' + r.token; a.target = '_blank'; a.rel='noopener';\n    return a;\n  }\n  function moreRow(r, isBooking){\n    var row = el('div','more');\n    var left = el('div','left');\n    if(r.phone){ var call=el('a',null,'اتصل'); call.href='tel:'+r.phone; left.appendChild(call); }\n    var tl = trackLink(r); if(tl) left.appendChild(tl);\n    if(isNew(r)){ var bs=el('button',null,'تم الاطلاع'); bs.onclick=function(){ if(isBooking) setBookingSeen(r); else setSeen(r); }; left.appendChild(bs); }\n    row.appendChild(left);\n    if(r.status==='cancelled'){\n      var undo=el('button',null,'رجّع');\n      undo.onclick=function(){ if(isBooking) setBookingStatus(r,'new'); else setStatus(r,'confirmed'); };\n      row.appendChild(undo);\n      if(!isBooking && isAdmin()){\n        var del=el('button','danger','حذف');\n        del.onclick=function(){ if(window.confirm('حذف الطلب '+r.code+' نهائي؟ مش هيرجع تاني.')){ delOrder(r); } };\n        row.appendChild(del);\n      }\n    } else if(r.status!=='done'){\n      var no=el('button','danger', isBooking?'إلغاء الحجز':'إلغاء الطلب');\n      no.onclick=function(){\n        if(window.confirm(isBooking?'متأكد إنك عايز تلغي الحجز؟':'متأكد إنك عايز تلغي الطلب؟')){\n          if(isBooking) setBookingStatus(r,'cancelled'); else setStatus(r,'cancelled');\n        }\n      };\n      row.appendChild(no);\n    }\n    return row;\n  }\n\n  function orderNext(o){\n    var pickup = o.mode === 'pickup';\n    if(o.status==='done') return el('div','settled ok', pickup ? '\\u2713 العميل استلم الطلب من الفرع' : '\\u2713 الطلب اتسلّم وخلص');\n    if(o.status==='cancelled') return el('div','settled off','الطلب ملغي');\n    var wrap = el('div','next');\n    var label, hint, target;\n    if(pickup){\n      if(o.status==='new'){ label='أكّد الطلب'; hint='الطلب لسه مستني تأكيدك'; target='confirmed'; }\n      else { label='العميل استلم الطلب من الفرع'; hint='دوس هنا لما العميل ييجي ياخد الطلب'; target='done'; }\n    }\n    else if(o.status==='new'){ label='أكّد الطلب'; hint='الطلب لسه مستني تأكيدك'; target='confirmed'; }\n    else if(o.status==='confirmed'){ label='سلّمت الطلب للسواق'; hint='دوس هنا لما الأوردر يطلع مع السواق'; target='out'; }\n    else { label='العميل استلم الطلب'; hint='دوس هنا لما السواق يوصّل'; target='done'; }\n    wrap.appendChild(el('div','lb','الخطوة الجاية'));\n    var b = el('button','big',label);\n    b.onclick = function(){ setStatus(o,target); };\n    wrap.appendChild(b);\n    wrap.appendChild(el('p','sub',hint));\n    return wrap;\n  }\n  function orderCustomer(o){\n    var blk = el('div','blk');\n    blk.appendChild(el('h3',null,'العميل'));\n    blk.appendChild(kv('نوع الطلب', o.mode==='pickup' ? 'استلام من الفرع' : 'ديليفري'));\n    blk.appendChild(kv('الاسم', o.name));\n    if(o.phone) blk.appendChild(kvPhone('الموبايل', o.phone));\n    if(o.address) blk.appendChild(kv('العنوان', o.address));\n    return blk;\n  }\n  function orderItems(o){\n    var blk = el('div','blk');\n    blk.appendChild(el('h3',null,'الطلب'));\n    var ul = el('ul','items');\n    var items = []; try{ items = JSON.parse(o.items||'[]'); }catch(e){}\n    items.forEach(function(it){\n      var li = el('li');\n      li.appendChild(el('span','q',it.qty+'x'));\n      li.appendChild(el('span','nm',it.name + (it.size?(' · '+it.size):'')));\n      li.appendChild(el('span','pr',money(it.price*it.qty)+' ج'));\n      ul.appendChild(li);\n    });\n    blk.appendChild(ul);\n    var tot = el('div','total'); tot.appendChild(el('span',null,'الإجمالي')); tot.appendChild(el('b',null,money(o.total)+' ج.م'));\n    blk.appendChild(tot);\n    if(o.note) blk.appendChild(el('div','note','ملاحظة: '+o.note));\n    return blk;\n  }\n\n  function orderFee(o){\n    if(o.mode === 'pickup') return null;\n    if(o.status === 'cancelled') return null;\n    var hasFee = !(o.fee === null || o.fee === undefined || o.fee === '');\n    var blk = el('div','blk fee');\n    blk.appendChild(el('h3',null,'رسوم التوصيل'));\n    var row = el('div','frow');\n    var inp = el('input');\n    inp.type = 'number'; inp.min = '0'; inp.step = '1'; inp.inputMode = 'numeric';\n    inp.placeholder = 'المبلغ بالجنيه';\n    inp.value = hasFee ? String(o.fee) : '';\n    inp.setAttribute('aria-label','رسوم التوصيل بالجنيه');\n    var btn = el('button',null, hasFee ? 'تعديل' : 'حفظ');\n    btn.onclick = function(){\n      btn.disabled = true; btn.textContent = 'بيتحفظ...';\n      setFee(o, inp.value, btn, hasFee ? 'تعديل' : 'حفظ');\n    };\n    row.appendChild(inp); row.appendChild(btn);\n    blk.appendChild(row);\n    blk.appendChild(el('p','fnote','رسوم التوصيل بيحددها مندوب التوصيل. سجّلها هنا لو حبيت تتابعها — بتظهر للعميل على صفحة الحالة. سيبها فاضية لو مش عايز تسجلها.'));\n    if(hasFee){\n      var s = el('p','fsum');\n      s.appendChild(el('span',null,'الإجمالي مع التوصيل: '));\n      s.appendChild(document.createTextNode(money(Number(o.total||0)+Number(o.fee||0))+' ج.م'));\n      blk.appendChild(s);\n    }\n    return blk;\n  }\n\n  function renderOrders(){\n    var box = $('orders'); box.innerHTML='';\n    var q = ($('q').value||'').trim().toLowerCase();\n    var list = state.orders.filter(function(o){\n      if(!state.all && (o.status==='done' || o.status==='cancelled')) return false;\n      if(!q) return true;\n      return (o.name+' '+o.phone+' '+o.code).toLowerCase().indexOf(q) >= 0;\n    });\n    if(!list.length){ box.appendChild(el('div','empty','مفيش طلبات هنا')); }\n    list.forEach(function(o){\n      var c = el('div','ocard'+(isNew(o)?' new':''));\n      var head = el('div','head');\n      head.appendChild(el('span','code',o.code));\n      var pk = o.mode === 'pickup';\n      head.appendChild(el('span','mtag'+(pk?' pickup':''), pk ? 'استلام' : 'ديليفري'));\n      head.appendChild(el('span','time',cairo(o.created_at)));\n      c.appendChild(head);\n      if(isNew(o)) c.appendChild(el('div','flag','طلب جديد — لسه محدش بص عليه'));\n      var body = el('div','body');\n      var pickup = o.mode === 'pickup';\n      var labels = pickup ? ['تم التأكيد','تم الاستلام'] : ORDER_LABELS;\n      var cur;\n      if(o.status==='cancelled') cur = -1;\n      else if(pickup) cur = (o.status==='done') ? 1 : 0;\n      else cur = (o.status==='new') ? 0 : ORDER_STEPS.indexOf(o.status);\n      body.appendChild(stepsBar(labels, cur, o.status==='done'));\n      body.appendChild(orderNext(o));\n      body.appendChild(orderCustomer(o));\n      body.appendChild(orderItems(o));\n      if(isAdmin()){ var feeBlk = orderFee(o); if(feeBlk) body.appendChild(feeBlk); }\n      body.appendChild(moreRow(o,false));\n      c.appendChild(body);\n      box.appendChild(c);\n    });\n    $('nOrders').textContent = state.orders.filter(isNew).length || '';\n    var today = new Date().toLocaleDateString('en-CA',{timeZone:'Africa/Cairo'});\n    var todays = state.orders.filter(function(o){ return cairoISO(o.created_at) === today; });\n    $('sToday').textContent = todays.length;\n    $('sNew').textContent = state.orders.filter(isNew).length;\n    $('sSales').textContent = todays.filter(function(o){return o.status!=='cancelled';}).reduce(function(a,o){return a+Number(o.total||0);},0).toLocaleString('en-US');\n  }\n  function cairoISO(iso){\n    try{ return new Date(iso).toLocaleDateString('en-CA',{timeZone:'Africa/Cairo'}); }catch(e){ return ''; }\n  }\n\n  function bookingNext(b){\n    if(b.status==='confirmed') return el('div','settled ok','\\u2713 الحجز مؤكد');\n    if(b.status==='cancelled') return el('div','settled off','الحجز ملغي');\n    var wrap = el('div','next');\n    wrap.appendChild(el('div','lb','الخطوة الجاية'));\n    var btn = el('button','big','أكّد الحجز');\n    btn.onclick = function(){ setBookingStatus(b,'confirmed'); };\n    wrap.appendChild(btn);\n    wrap.appendChild(el('p','sub','بعد ما تتأكد إن الترابيزة فاضية'));\n    return wrap;\n  }\n  function bookingInfo(b){\n    var blk = el('div','blk');\n    blk.appendChild(el('h3',null,'الحجز'));\n    blk.appendChild(kv('الاسم', b.name));\n    if(b.phone) blk.appendChild(kvPhone('الموبايل', b.phone));\n    blk.appendChild(kv('الأفراد', b.party+' أفراد'));\n    blk.appendChild(kv('الميعاد', b.date+' — '+b.time));\n    if(b.note) blk.appendChild(el('div','note','ملاحظة: '+b.note));\n    return blk;\n  }\n\n  function renderBookings(){\n    var box=$('bookings'); box.innerHTML='';\n    var q=($('qb').value||'').trim().toLowerCase();\n    var list = state.bookings.filter(function(b){\n      if(!state.allB && b.status==='cancelled') return false;\n      if(!q) return true;\n      return (b.name+' '+b.phone+' '+b.code+' '+b.date).toLowerCase().indexOf(q)>=0;\n    });\n    if(!list.length) box.appendChild(el('div','empty','مفيش حجوزات هنا'));\n    var groups={};\n    list.forEach(function(b){ (groups[b.date]=groups[b.date]||[]).push(b); });\n    Object.keys(groups).sort().forEach(function(d){\n      box.appendChild(el('h2',null,d));\n      groups[d].forEach(function(b){\n        var c=el('div','ocard'+(isNew(b)?' new':''));\n        var head=el('div','head');\n        head.appendChild(el('span','code',b.code));\n        head.appendChild(el('span','time',b.time));\n        c.appendChild(head);\n        if(isNew(b)) c.appendChild(el('div','flag','حجز جديد — لسه محتاج تأكيد'));\n        var body=el('div','body');\n        body.appendChild(stepsBar(BOOK_LABELS, b.status==='cancelled' ? -1 : 0, b.status==='confirmed'));\n        body.appendChild(bookingNext(b));\n        body.appendChild(bookingInfo(b));\n        body.appendChild(moreRow(b,true));\n        c.appendChild(body);\n        box.appendChild(c);\n      });\n    });\n    $('nBookings').textContent = state.bookings.filter(isNew).length || '';\n  }\n\n  // ---------- stats ----------\n  function dayLabel(k){\n    try{ return new Date(String(k)+'T12:00:00Z').toLocaleDateString('ar-EG',{timeZone:'Africa/Cairo',day:'2-digit',month:'2-digit'}); }catch(e){ return String(k); }\n  }\n  function monthLabel(k){\n    try{ return new Date(String(k).slice(0,7)+'-15T12:00:00Z').toLocaleDateString('ar-EG',{timeZone:'Africa/Cairo',month:'long',year:'2-digit'}); }catch(e){ return String(k); }\n  }\n  function bucketLabel(k){ return (state.stats && state.stats.unit==='month') ? monthLabel(k) : dayLabel(k); }\n  function dayKey(d){ try{ return d.toLocaleDateString('en-CA',{timeZone:'Africa/Cairo'}); }catch(e){ return ''; } }\n  function daysAgo(n){ return dayKey(new Date(Date.now()-n*86400000)); }\n  function setRange(kind){\n    state.range = kind;\n    var t = daysAgo(0), f = '';\n    if(kind==='today') f = t;\n    else if(kind==='7') f = daysAgo(6);\n    else if(kind==='30') f = daysAgo(29);\n    else if(kind==='month') f = t.slice(0,8)+'01';\n    $('stFrom').value = f;\n    $('stTo').value = (kind==='all') ? '' : t;\n    document.querySelectorAll('#stPresets button').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-r')===kind); });\n    loadStats();\n  }\n  function loadStats(){\n    var f = $('stFrom').value || '', t = $('stTo').value || '';\n    if(!state.stats) $('stRange').textContent = 'بيتحسب...';\n    api('/api/admin/stats?from='+encodeURIComponent(f)+'&to='+encodeURIComponent(t)).then(function(r){\n      if(!r || !r.ok){ $('stRange').textContent='مش قادر أجيب الإحصائيات، جرّب تحديث'; return; }\n      state.stats = r;\n      renderStats();\n    }).catch(function(){ $('stRange').textContent='مش قادر أجيب الإحصائيات، جرّب تحديث'; });\n  }\n  function sbox(label, value, cls, note){\n    var d = el('div','sbox');\n    d.appendChild(el('b', cls||null, value));\n    d.appendChild(el('span',null,label));\n    if(note) d.appendChild(el('em',null,note));\n    return d;\n  }\n  function kpi(label, value){\n    var d = el('div','kpi');\n    d.appendChild(el('b',null,value));\n    d.appendChild(el('span',null,label));\n    return d;\n  }\n  function metricVal(b){\n    if(state.metric==='orders') return Number(b.orders||0);\n    if(state.metric==='bookings') return Number(b.bookings||0);\n    return Number(b.sales||0);\n  }\n  function metricTxt(v){\n    if(state.metric==='orders') return num(v)+' طلب';\n    if(state.metric==='bookings') return num(v)+' حجز';\n    return num(v)+' ج.م';\n  }\n  function num(n){ return Number(n||0).toLocaleString('en-US'); }\n  function renderStats(){\n    var s = state.stats; if(!s) return;\n    var o = s.orders||{}, bk = s.bookings||{};\n    var span = s.first ? ('من '+bucketLabel(s.first)+' لـ '+bucketLabel(s.last)) : '';\n    var when = 'آخر تحديث '+new Date().toLocaleTimeString('ar-EG',{timeZone:'Africa/Cairo',hour12:true});\n    $('stRange').textContent = s.hasData ? (span+' · '+when) : (span ? (span+' · مفيش بيانات') : 'مفيش بيانات في الفترة دي');\n    var top = $('stTop'); top.innerHTML='';\n    top.appendChild(sbox('مبيعات الفترة (ج.م)', num(o.sales), 'red', o.cancelled ? ('من غير '+num(o.cancelled)+' طلب ملغي') : 'مفيش طلبات ملغية'));\n    top.appendChild(sbox('عدد الطلبات', num(o.count), null, o.cancelled ? ('منهم '+num(o.cancelled)+' ملغي') : 'كلهم شغالين'));\n    top.appendChild(sbox('متوسط الطلب (ج.م)', num(o.avg), null, 'لكل طلب متأكد'));\n    top.appendChild(sbox('الحجوزات', num(bk.count), null, num(bk.guests)+' فرد'));\n    var g = $('stGrid'); g.innerHTML='';\n    g.appendChild(kpi('ديليفري', num(o.delivery)));\n    g.appendChild(kpi('استلام من الفرع', num(o.pickup)));\n    g.appendChild(kpi('رسوم التوصيل', num(o.fees)));\n    g.appendChild(kpi('طلبات ملغية', num(o.cancelled)));\n    g.appendChild(kpi('حجوزات مؤكدة', num(bk.confirmed)));\n    g.appendChild(kpi('حجوزات ملغية', num(bk.cancelled)));\n    renderChart(); renderItems(); renderHours();\n  }\n  function renderChart(){\n    var s = state.stats, box = $('stChart');\n    box.innerHTML='';\n    var list = (s && s.buckets) || [];\n    var max = 0; list.forEach(function(b){ max = Math.max(max, metricVal(b)); });\n    if(!list.length || !max){\n      box.appendChild(el('div','empty','مفيش بيانات في الفترة دي'));\n      $('stX1').textContent=''; $('stX2').textContent=''; $('stCap').textContent=''; return;\n    }\n    list.forEach(function(b,i){\n      var v = metricVal(b);\n      var bar = el('div','bar'+(i===state.barIdx?' on':''));\n      bar.style.height = Math.max(2, Math.round(v/max*100))+'%';\n      bar.title = bucketLabel(b.k)+' — '+metricTxt(v);\n      bar.onclick = function(){ state.barIdx = i; renderChart(); };\n      box.appendChild(bar);\n    });\n    $('stX1').textContent = bucketLabel(list[0].k);\n    $('stX2').textContent = bucketLabel(list[list.length-1].k);\n    if(state.barIdx >= 0 && state.barIdx < list.length){\n      var b = list[state.barIdx];\n      $('stCap').textContent = bucketLabel(b.k)+': '+num(b.sales)+' ج.م · '+num(b.orders)+' طلب · '+num(b.bookings)+' حجز';\n    } else {\n      var best = list[0]; list.forEach(function(x){ if(metricVal(x) > metricVal(best)) best = x; });\n      $('stCap').textContent = 'أعلى '+(s.unit==='month'?'شهر':'يوم')+': '+bucketLabel(best.k)+' — '+metricTxt(metricVal(best))+' · دوس على أي عمود';\n    }\n  }\n  function renderItems(){\n    var s = state.stats, box = $('stItems');\n    box.innerHTML='';\n    var list = (s && s.items) || [];\n    if(!list.length){ box.appendChild(el('li',null,'مفيش أصناف في الفترة دي')); return; }\n    list.forEach(function(it){\n      var li = el('li');\n      li.appendChild(el('span','nm', it.name));\n      li.appendChild(el('span','q', num(it.qty)+'x'));\n      li.appendChild(el('span','rev', num(it.rev)+' ج'));\n      box.appendChild(li);\n    });\n  }\n  function renderHours(){\n    var s = state.stats, box = $('stHours');\n    box.innerHTML='';\n    var h = (s && s.hours) || [];\n    var max = 0; h.forEach(function(v){ max = Math.max(max, Number(v||0)); });\n    if(!max){ box.appendChild(el('div','empty','مفيش بيانات في الفترة دي')); return; }\n    for(var i=0;i<24;i++){\n      var v = Number(h[i]||0);\n      var bar = el('div','bar'+(v===max?' on':''));\n      bar.style.height = Math.max(2, Math.round(v/max*100))+'%';\n      bar.title = String(i)+':00 — '+num(v)+' طلب';\n      box.appendChild(bar);\n    }\n  }\n\n  function isAdmin(){ return !state.me || state.me.role === 'admin'; }\n  // ---------- users ----------\n  function roleName(r){ return r === 'admin' ? 'أدمن' : 'مشرف'; }\n  function applyRole(){\n    var admin = !state.me || state.me.role === 'admin';\n    var sn = document.querySelector('nav button[data-tab=\"settings\"]');\n    if(sn) sn.style.display = admin ? '' : 'none';\n    if(!admin && state.tab === 'settings'){\n      state.tab = 'orders';\n      document.querySelectorAll('nav button').forEach(function(x){ x.classList.toggle('on', x.getAttribute('data-tab') === 'orders'); });\n      ['orders','bookings','stats','settings'].forEach(function(t){ $('tab-' + t).style.display = (t === 'orders' ? '' : 'none'); });\n    }\n    var chip = $('whoami');\n    if(chip) chip.textContent = state.me ? (state.me.username + ' · ' + roleName(state.me.role)) : '';\n    var who = $('whoami');\n    if(who) who.className = 'whoami' + (state.me && state.me.role === 'admin' ? ' admin' : '');\n  }\n  function userAct(id, act, body){\n    api('/api/admin/users/' + id + '/' + act, {method:'POST', body:body}).then(function(r){\n      if(r && r.ok){ toast('اتحفظ'); renderUsers(); }\n      else if(r && r.error === 'self') toast('مش مسموح تعدّل نفسك');\n      else if(r && r.error === 'last_admin') toast('لازم يفضل أدمن واحد على الأقل');\n      else if(r && r.error === 'short') toast('كلمة السر قصيرة');\n      else toast('مش اتحفظ، جرب تاني');\n    }).catch(function(){ toast('مش اتحفظ، جرب تاني'); });\n  }\n  function renderUsers(){\n    var box = $('userList');\n    if(!box) return;\n    box.innerHTML = '';\n    if(!state.me || state.me.role !== 'admin') return;\n    api('/api/admin/users').then(function(r){\n      if(!r || !r.ok) return;\n      (r.users || []).forEach(function(u){\n        var row = el('div','urow');\n        var nm = el('div','uname');\n        nm.appendChild(el('b',null,u.username));\n        var meta = roleName(u.role) + (u.active ? '' : ' · موقوف') + (u.last_login ? (' · آخر دخول ' + cairo(u.last_login)) : ' · لسه مدخلش');\n        nm.appendChild(el('span',null,meta));\n        row.appendChild(nm);\n        if(u.id === r.me){\n          row.appendChild(el('span','me','إنت'));\n        } else {\n          var sel = el('select');\n          [['supervisor','مشرف'],['admin','أدمن']].forEach(function(pair){\n            var o = el('option',null,pair[1]);\n            o.value = pair[0];\n            if(u.role === pair[0]) o.selected = true;\n            sel.appendChild(o);\n          });\n          sel.onchange = function(){ userAct(u.id,'role',{role:sel.value}); };\n          row.appendChild(sel);\n          var tg = el('button', u.active ? 'off' : 'on', u.active ? 'إيقاف' : 'تشغيل');\n          tg.onclick = function(){ userAct(u.id,'active',{active:!u.active}); };\n          row.appendChild(tg);\n        }\n        var rp = el('button',null,'كلمة سر جديدة');\n        rp.onclick = function(){\n          var p = window.prompt('كلمة السر الجديدة لـ ' + u.username + ' (٦ حروف على الأقل)');\n          if(p === null) return;\n          if(String(p).length < 6){ toast('كلمة السر قصيرة'); return; }\n          userAct(u.id,'password',{password:String(p)});\n        };\n        row.appendChild(rp);\n        box.appendChild(row);\n      });\n    }).catch(function(){});\n  }\n  $('nuAdd').onclick = function(){\n    var un = ($('nuName').value || '').trim();\n    var pw = $('nuPass').value || '';\n    var role = $('nuRole').value;\n    if(!un || pw.length < 6){ setNote('nuMsg','اكتب اسم المستخدم وكلمة سر ٦ حروف على الأقل'); return; }\n    var btn = this; btn.disabled = true;\n    api('/api/admin/users',{method:'POST',body:{username:un,password:pw,role:role}}).then(function(r){\n      btn.disabled = false;\n      if(r && r.ok){ $('nuName').value = ''; $('nuPass').value = ''; setNote('nuMsg','اتضاف',true); renderUsers(); }\n      else if(r && r.error === 'taken') setNote('nuMsg','الاسم ده مستخدم قبل كده');\n      else if(r && r.error === 'username') setNote('nuMsg','الاسم لازم ٣-٢٤ حرف إنجليزي أو أرقام');\n      else if(r && r.error === 'short') setNote('nuMsg','كلمة السر قصيرة');\n      else setNote('nuMsg','مش اتضاف، جرب تاني');\n    }).catch(function(){ btn.disabled = false; setNote('nuMsg','مش اتضاف، جرب تاني'); });\n  };\n\n  function setStatus(o, s){\n    api('/api/admin/order/'+o.id+'/status',{method:'POST',body:{status:s}}).then(function(r){\n      if(r && r.ok){ o.status=s; o.seen=1; renderOrders(); }\n    });\n  }\n  function setBookingStatus(b, s){\n    api('/api/admin/booking/'+b.id+'/status',{method:'POST',body:{status:s}}).then(function(r){\n      if(r && r.ok){ b.status=s; b.seen=1; renderBookings(); }\n    });\n  }\n  function setFee(o, val, btn, label){\n    var n = null;\n    if(String(val).trim() !== ''){ n = Math.max(0, Math.min(100000, parseInt(val,10)||0)); }\n    api('/api/admin/order/'+o.id+'/fee',{method:'POST',body:{fee:n}}).then(function(r){\n      if(r && r.ok){ o.fee = n; o.seen = 1; renderOrders(); }\n      else { if(btn){ btn.disabled=false; btn.textContent=label; } toast('مش اتحفظت، جرب تاني'); }\n    }).catch(function(){ if(btn){ btn.disabled=false; btn.textContent=label; } toast('مش اتحفظت، جرب تاني'); });\n  }\n  function delOrder(o){\n    api('/api/admin/order/'+o.id+'/delete',{method:'POST',body:{}}).then(function(r){\n      if(r && r.ok){ toast('الطلب '+o.code+' اتحذف'); load(false); }\n      else { toast('مش اتحذف، جرب تاني'); }\n    }).catch(function(){ toast('مش اتحذف، جرب تاني'); });\n  }\n  function setSeen(o){\n    api('/api/admin/order/'+o.id+'/seen',{method:'POST',body:{}}).then(function(r){\n      if(r && r.ok){ o.seen=1; renderOrders(); }\n    });\n  }\n  function setBookingSeen(b){\n    api('/api/admin/booking/'+b.id+'/seen',{method:'POST',body:{}}).then(function(r){\n      if(r && r.ok){ b.seen=1; renderBookings(); }\n    });\n  }\n\n  function load(first){\n    return api('/api/admin/state').then(function(r){\n      if(!r || !r.ok) return;\n      var prevMax = state.orders.length ? Math.max.apply(null, state.orders.map(function(o){return o.id;})) : 0;\n      state.orders = r.orders || [];\n      state.bookings = r.bookings || [];\n      state.topic = r.topic || '';\n      state.me = r.me || null;\n      var newMax = state.orders.length ? Math.max.apply(null, state.orders.map(function(o){return o.id;})) : 0;\n      if(state.loaded && newMax > prevMax){ beep(); toast('طلب جديد ' + (state.orders[0] ? state.orders[0].code : '')); }\n      state.loaded = true;\n      $('dot').className = 'dot';\n      $('lastSync').textContent = new Date().toLocaleTimeString('ar-EG',{timeZone:'Africa/Cairo',hour12:true});\n      if(state.topic){\n        $('topic').textContent = state.topic;\n        $('ntfySub').href = 'https://ntfy.sh/' + state.topic;\n      }\n      applyRole();\n      renderOrders(); renderBookings();\n    }).catch(function(){ $('dot').className='dot off'; });\n  }\n\n  document.querySelectorAll('nav button').forEach(function(b){\n    b.onclick=function(){\n      state.tab=b.getAttribute('data-tab');\n      document.querySelectorAll('nav button').forEach(function(x){x.classList.toggle('on',x===b);});\n      ['orders','bookings','stats','settings'].forEach(function(t){ $('tab-'+t).style.display = (t===state.tab?'':'none'); });\n      window.scrollTo(0,0);\n      if(state.tab==='stats'){ if(!state.stats) setRange(state.range||'30'); else loadStats(); }\n    };\n  });\n  $('refresh').onclick=function(){ load(false); };\n  $('logout').onclick=function(){ fetch('/api/admin/logout',{method:'POST',credentials:'same-origin'}).then(function(){ location.href='/admin'; }); };\n  $('q').oninput=renderOrders;\n  $('qb').oninput=renderBookings;\n  $('showAll').onclick=function(){ state.all=!state.all; $('showAll').textContent = state.all?'عرض المفتوحة':'عرض الكل'; renderOrders(); };\n  $('showAllB').onclick=function(){ state.allB=!state.allB; $('showAllB').textContent = state.allB?'عرض بدون الملغي':'عرض الكل'; renderBookings(); };\n  $('copyTopic').onclick=function(){ if(navigator.clipboard){ navigator.clipboard.writeText(state.topic); toast('اتنسخ'); } };\n  function csvCell(v){ return '\"'+String(v==null?'':v).replace(/\"/g,'\"\"')+'\"'; }\n  function setNote(id, txt, ok){\n    var e=$(id); e.textContent=txt;\n    e.className = 'hint' + (ok?' ok':'');\n  }\n  $('pcSave').onclick=function(){\n    var cur=$('pcNow').value||'', nw=$('pcNew').value||'';\n    if(nw.length<6){ setNote('pcMsg','كلمة السر الجديدة لازم ٦ حروف على الأقل'); return; }\n    var btn=this; btn.disabled=true;\n    api('/api/admin/passcode',{method:'POST',body:{current:cur,next:nw}}).then(function(r){\n      btn.disabled=false;\n      if(r && r.ok){ $('pcNow').value=''; $('pcNew').value=''; setNote('pcMsg','اتحفظت. أي جهاز تاني داخل بالقديمة هيخرج لوحده.',true); toast('كلمة السر اتغيرت'); }\n      else if(r && r.error==='current') setNote('pcMsg','كلمة السر الحالية غلط');\n      else if(r && r.error==='short') setNote('pcMsg','كلمة السر الجديدة قصيرة');\n      else setNote('pcMsg','مش اتحفظت، جرب تاني');\n    }).catch(function(){ btn.disabled=false; setNote('pcMsg','مش اتحفظت، جرب تاني'); });\n  };\n\n  var del = {count:0, today:false, ready:false, kind:'orders', from:'', to:''};\n  $('delCount').onclick=function(){\n    var f=$('delFrom').value||'', t=$('delTo').value||'';\n    if(!f && !t){ setNote('delMsg','اختار مدى تاريخ الأول'); return; }\n    if(f && t && f > t){ setNote('delMsg','«من» بعد «إلى»'); return; }\n    var kind=$('delKind').value, btn=this;\n    btn.disabled=true; $('delGo').disabled=true;\n    api('/api/admin/purge/count?kind='+kind+'&from='+encodeURIComponent(f)+'&to='+encodeURIComponent(t)).then(function(r){\n      btn.disabled=false;\n      if(!r || !r.ok){ setNote('delMsg','مش قادر أحسب، جرب تاني'); return; }\n      var nm = kind==='bookings' ? 'حجز' : 'طلب';\n      del = {count:r.count, today:!!r.includesToday, ready:true, kind:kind, from:f, to:t};\n      if(!r.count){ setNote('delMsg','مفيش '+nm+' في المدى ده'); return; }\n      setNote('delMsg','هيتحذف '+num(r.count)+' '+nm+(r.includesToday?' — منهم حاجات النهاردة':''));\n      $('delGo').disabled=false;\n    }).catch(function(){ btn.disabled=false; setNote('delMsg','مش قادر أحسب، جرب تاني'); });\n  };\n  $('delGo').onclick=function(){\n    if(!del.ready || !del.count) return;\n    var nm = del.kind==='bookings' ? 'حجز' : 'طلب';\n    if(!window.confirm('هيتحذف '+num(del.count)+' '+nm+' نهائي ومش هيرجع. متأكد؟')) return;\n    if(del.today && !window.confirm('فيه '+nm+' من النهاردة جوه المدى. متأكد إنك عايز تمسحهم كمان؟')) return;\n    var btn=this; btn.disabled=true;\n    api('/api/admin/purge',{method:'POST',body:{kind:del.kind, from:del.from, to:del.to, confirm:'DELETE', todayAck:true}}).then(function(r){\n      if(r && r.ok){\n        toast('اتحذف '+num(r.deleted)+' '+nm);\n        setNote('delMsg','اتحذف '+num(r.deleted)+' '+nm+' خلاص.',true);\n        del={count:0,today:false,ready:false,kind:del.kind,from:'',to:''};\n        load(false); if(state.stats) loadStats();\n      } else {\n        btn.disabled=false;\n        if(r && r.error==='today') setNote('delMsg','فيه حاجات النهاردة، لازم تأكد تاني');\n        else setNote('delMsg','مش اتحذف، جرب تاني');\n      }\n    }).catch(function(){ btn.disabled=false; setNote('delMsg','مش اتحذف، جرب تاني'); });\n  };\n\n  $('csvOrders').onclick=function(){ location.href='/api/admin/export?kind=orders'; };\n  $('csvBookings').onclick=function(){ location.href='/api/admin/export?kind=bookings'; };\n\n\n  document.querySelectorAll('#stPresets button').forEach(function(b){\n    b.onclick=function(){ state.barIdx=-1; setRange(b.getAttribute('data-r')); };\n  });\n  ['stFrom','stTo'].forEach(function(id){\n    $(id).onchange=function(){\n      state.barIdx=-1;\n      state.range='';\n      document.querySelectorAll('#stPresets button').forEach(function(x){ x.classList.remove('on'); });\n      loadStats();\n    };\n  });\n  document.querySelectorAll('#stMetric button').forEach(function(b){\n    b.onclick=function(){\n      state.metric=b.getAttribute('data-m');\n      document.querySelectorAll('#stMetric button').forEach(function(x){ x.classList.toggle('on',x===b); });\n      state.barIdx=-1;\n      renderChart();\n    };\n  });\n\n  load(true);\n  setInterval(function(){ if(document.visibilityState!=='hidden'){ load(false); if(state.tab==='stats' && state.stats) loadStats(); } }, 20000);\n})();\n</script>\n</body>\n</html>\n";

const ORIGINS = ['https://sheriffsalem.github.io'];
const BUILD = 'v9-users2';
const TRACK_TPL = "<!doctype html>\n<html lang=\"en\" dir=\"ltr\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\">\n<meta name=\"theme-color\" content=\"#0b0b0c\">\n<meta name=\"robots\" content=\"noindex,nofollow\">\n<title>{{PAGE_TITLE}}</title>\n<style>\n:root{--bg:#0b0b0c;--ink:#151517;--line:#2a2a2e;--line2:#3a3a40;--white:#f4f2ee;--muted:#9c9a96;--red:#da0f10;--green:#1f9d55;--amber:#d99a00}\n*{box-sizing:border-box}\nhtml,body{margin:0;padding:0;background:var(--bg);color:var(--white);font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",Tahoma,Arial,sans-serif;-webkit-text-size-adjust:100%}\n.wrap{max-width:520px;margin:0 auto;padding:18px 16px 40px}\n.brand{display:flex;align-items:center;gap:10px;padding:6px 2px 16px}\n.brand b{font-size:1.05rem;letter-spacing:.08em}\n.brand span{font-size:.72rem;color:var(--muted);margin-left:10px;padding-left:10px;border-left:1px solid var(--line2);letter-spacing:.04em;text-transform:uppercase}\n.card{background:var(--ink);border:1px solid var(--line);border-radius:16px;padding:16px;margin-bottom:12px}\n.top{display:flex;align-items:center;gap:8px;margin-bottom:10px}\n.code{font-weight:800;font-size:.9rem;color:var(--red);font-variant-numeric:tabular-nums;direction:ltr}\n.pill{font-size:.68rem;font-weight:800;padding:3px 9px;border-radius:999px;border:1px solid var(--line2);color:var(--muted)}\n.pill.live{background:var(--red);border-color:var(--red);color:#fff}\n.pill.ok{background:var(--green);border-color:var(--green);color:#fff}\n.pill.off{background:#2a2a2e;border-color:var(--line2);color:var(--muted)}\nh1{font-size:1.22rem;line-height:1.4;margin:2px 0 6px;font-weight:800}\n.sub{color:var(--muted);font-size:.86rem;line-height:1.6;margin:0}\n.steps{display:flex;gap:0;margin:18px 0 4px}\n.step{flex:1;text-align:center;position:relative;font-size:.74rem;color:var(--muted)}\n.step .dot{width:26px;height:26px;border-radius:50%;border:2px solid var(--line2);display:flex;align-items:center;justify-content:center;margin:0 auto 7px;font-size:.8rem;font-weight:800;background:var(--bg);color:var(--muted);position:relative;z-index:1}\n.step.done .dot{border-color:var(--green);background:var(--green);color:#fff}\n.step.on .dot{border-color:var(--red);background:var(--red);color:#fff;box-shadow:0 0 0 5px rgba(218,15,16,.18)}\n.step.done,.step.on{color:var(--white);font-weight:700}\n.step:not(:last-child):after{content:\"\";position:absolute;top:13px;left:50%;width:100%;height:2px;background:var(--line2);z-index:0}\n.step.done:not(:last-child):after{background:var(--green)}\n.row{display:flex;justify-content:space-between;gap:10px;font-size:.88rem;padding:6px 0;border-bottom:1px dotted var(--line)}\n.row:last-child{border:0}\n.row span{color:var(--muted)}\n.row b{font-weight:700;text-align:right}\n.items{list-style:none;margin:6px 0 0;padding:0;font-size:.88rem}\n.items li{display:flex;gap:8px;padding:6px 0;border-bottom:1px dotted var(--line)}\n.items li:last-child{border:0}\n.items .q{color:var(--red);font-weight:800;flex:0 0 auto}\n.items .nm{flex:1}\n.items .pr{color:var(--muted);font-variant-numeric:tabular-nums;white-space:nowrap}\n.total{display:flex;justify-content:space-between;margin-top:10px;padding-top:10px;border-top:1px solid var(--line);font-weight:800}\n.total b{color:var(--red)}\n.foot{text-align:center;color:var(--muted);font-size:.76rem;line-height:1.7;margin:14px 0 0}\n.wa{display:block;text-align:center;text-decoration:none;background:#1f9d55;color:#fff;font-weight:800;font-size:.95rem;border-radius:12px;padding:14px;margin-top:14px}\n.note{font-size:.82rem;color:var(--amber);margin-top:10px}\n.fine{font-size:.82rem;color:var(--muted);margin-top:10px;line-height:1.5}\n.fee-callout{display:block;background:rgba(218,15,16,.14);border:1px solid rgba(218,15,16,.55);border-left:4px solid var(--red);border-radius:12px;color:var(--white);font-size:.92rem;font-weight:700;line-height:1.55;margin-top:12px;padding:12px}\n</style>\n</head>\n<body>\n<div class=\"wrap\">\n  <div class=\"brand\"><b>SENSEI SUSHI</b><span>{{KIND}}</span></div>\n\n  <div class=\"card\">\n    <div class=\"top\">\n      <span class=\"code\">{{CODE}}</span>\n      <span class=\"pill {{PILL_CLASS}}\">{{PILL}}</span>\n    </div>\n    <h1>{{HEAD}}</h1>\n    <p class=\"sub\">{{SUB}}</p>\n    <div class=\"steps\">{{STEPS}}</div>\n  </div>\n\n  <div class=\"card\">{{DETAILS}}</div>\n\n  <a class=\"wa\" href=\"https://wa.me/201094996401\">Message the restaurant on WhatsApp</a>\n  <p class=\"foot\">This page updates itself when your {{KINDL}} status changes.<br>Last updated: {{TS}}</p>\n</div>\n<script>\n(function(){\n  var token = \"{{TOKEN}}\";\n  var rendered = \"{{STATUS}}\";\n  function tick(){\n    if (document.visibilityState === 'hidden') return;\n    fetch('/api/track?t=' + encodeURIComponent(token), {cache:'no-store'}).then(function(r){ return r.json(); }).then(function(d){\n      if (d && d.ok && d.status !== rendered) { location.reload(); }\n    }).catch(function(){});\n  }\n  setInterval(tick, 15000);\n})();\n</script>\n</body>\n</html>\n";

function corsHeaders(req) {
  const o = req.headers.get('Origin') || '';
  const ok = ORIGINS.indexOf(o) >= 0 || /^http:\/\/localhost(:\d+)?$/.test(o) || /^http:\/\/127\.0\.0\.1(:\d+)?$/.test(o);
  const h = {
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Access-Control-Allow-Headers': 'content-type',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
  if (ok) h['Access-Control-Allow-Origin'] = o;
  return h;
}

function json(obj, status, extra) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: Object.assign({ 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }, extra || {})
  });
}

function html(body, status) {
  return new Response(body, {
    status: status || 200,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' }
  });
}

function clean(s, max) {
  return String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
}

function digits(s) {
  return String(s == null ? '' : s).replace(/[^\d+]/g, '').slice(0, 16);
}

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

function cairoTime(iso) {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hour12: true }).formatToParts(new Date(iso));
    const o = {};
    parts.forEach(function (p) { o[p.type] = p.value; });
    if (!o.day || !o.month) throw new Error('parts');
    return o.day + ' ' + o.month + ', ' + o.hour + ':' + o.minute + (o.dayPeriod ? ' ' + String(o.dayPeriod).toUpperCase() : '');
  } catch (e) {
    try { return new Date(iso).toLocaleString('en-GB', { timeZone: 'Africa/Cairo' }); } catch (e2) { return String(iso || ''); }
  }
}

function clock12(t) {
  const m = String(t || '').match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return String(t || '');
  let h = parseInt(m[1], 10);
  const ap = h >= 12 ? 'PM' : 'AM';
  h = h % 12; if (h === 0) h = 12;
  return h + ':' + m[2] + ' ' + ap;
}

function cairoDate(ymd) {
  try {
    const p = String(ymd || '').split('-');
    if (p.length !== 3) return String(ymd || '');
    const d = new Date(Date.UTC(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10), 12));
    return d.toLocaleDateString('en-GB', { timeZone: 'Africa/Cairo', weekday: 'long', day: 'numeric', month: 'long' });
  } catch (e) { return String(ymd || ''); }
}

function token16() {
  return Array.from(crypto.getRandomValues(new Uint8Array(8))).map(function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
}

let SCHEMA_OK = false;
async function ensureSchema(env) {
  if (SCHEMA_OK) return;
  let added = false;
  const cols = async function (tbl) {
    try {
      const r = await env.DB.prepare("SELECT name FROM pragma_table_info('" + tbl + "')").all();
      return (r.results || []).map(function (x) { return x.name; });
    } catch (e) { return []; }
  };
  const add = async function (tbl, col, ddl) {
    const have = await cols(tbl);
    if (have.length && have.indexOf(col) < 0) {
      await env.DB.prepare('ALTER TABLE ' + tbl + ' ADD COLUMN ' + ddl).run();
      added = true;
    }
  };
  try {
    await add('orders', 'seen', 'seen INTEGER NOT NULL DEFAULT 0');
    await add('orders', 'token', "token TEXT NOT NULL DEFAULT ''");
    await add('orders', 'mode', "mode TEXT NOT NULL DEFAULT 'delivery'");
    await add('orders', 'fee', 'fee INTEGER');
    await add('bookings', 'seen', 'seen INTEGER NOT NULL DEFAULT 0');
    await add('bookings', 'token', "token TEXT NOT NULL DEFAULT ''");
    if (added) {
      await env.DB.prepare("UPDATE orders SET token=lower(hex(randomblob(8))) WHERE token IS NULL OR token=''").run();
      await env.DB.prepare("UPDATE bookings SET token=lower(hex(randomblob(8))) WHERE token IS NULL OR token=''").run();
    }
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT NOT NULL UNIQUE, pass_hash TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'supervisor', active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL, last_login TEXT)").run();
    const ucount = await env.DB.prepare('SELECT COUNT(*) AS n FROM users').first();
    if (!ucount || !ucount.n) {
      const ph = await env.DB.prepare("SELECT v FROM settings WHERE k='passcode_hash'").first();
      if (ph && ph.v) {
        await env.DB.prepare("INSERT OR IGNORE INTO users (username, pass_hash, role, active, created_at) VALUES ('admin', ?, 'admin', 1, ?)").bind(ph.v, new Date().toISOString()).run();
      }
    }
    SCHEMA_OK = true;
  } catch (e) {}
}

const ORDER_STEPS = [['confirmed', 'Confirmed'], ['out', 'On the way'], ['done', 'Delivered']];
const PICKUP_STEPS = [['confirmed', 'Confirmed'], ['done', 'Picked up']];
const BOOK_STEPS = [['new', 'Requested'], ['confirmed', 'Table confirmed']];

function trackState(kind, status, mode) {
  const pickup = kind === 'order' && mode === 'pickup';
  if (status === 'cancelled') {
    return { head: kind === 'order' ? 'Order cancelled' : 'Booking cancelled', sub: 'If this is not what you expected, message us on WhatsApp and we will sort it out.', pill: 'Cancelled', pillClass: 'off', idx: -1 };
  }
  if (pickup) {
    if (status === 'done') return { head: 'Picked up. Enjoy your meal', sub: 'Thanks for ordering from Sensei Sushi. See you again soon.', pill: 'Picked up', pillClass: 'ok', idx: 1 };
    return { head: 'Your order is confirmed', sub: 'We are preparing it now. You pick it up at the restaurant, nothing is delivered to your address.', pill: 'Confirmed', pillClass: 'ok', idx: 0 };
  }
  if (kind === 'order') {
    if (status === 'done') return { head: 'Delivered. Enjoy your meal', sub: 'Thanks for ordering from Sensei Sushi. See you again soon.', pill: 'Delivered', pillClass: 'ok', idx: 2 };
    if (status === 'out') return { head: 'Your order is on the way', sub: 'The driver is heading to your address. Keep your phone nearby.', pill: 'On the way', pillClass: 'live', idx: 1 };
    if (status === 'confirmed') return { head: 'Your order is confirmed', sub: 'We have your order and started preparing it. Nothing else you need to do.', pill: 'Confirmed', pillClass: 'live', idx: 0 };
    return { head: 'Order received', sub: 'We will confirm it shortly. This page updates itself.', pill: 'Confirming', pillClass: 'live', idx: 0 };
  }
  if (status === 'confirmed') return { head: 'Your table is confirmed', sub: 'Your table is booked under your name. See you soon.', pill: 'Confirmed', pillClass: 'ok', idx: 1 };
  return { head: 'Table request received', sub: 'We will confirm your table shortly. This page updates itself the moment it is confirmed.', pill: 'Confirming', pillClass: 'live', idx: 0 };
}

function stepsHtml(kind, idx, mode) {
  const list = kind === 'order' ? (mode === 'pickup' ? PICKUP_STEPS : ORDER_STEPS) : BOOK_STEPS;
  let out = '';
  for (let i = 0; i < list.length; i++) {
    const last = (i === list.length - 1);
    const cls = idx < 0 ? 'step' : (i < idx ? 'step done' : (i === idx ? (last ? 'step done' : 'step on') : 'step'));
    const mark = idx < 0 ? '' : (i < idx ? '✓' : String(i + 1));
    out += '<div class="' + cls + '"><div class="dot">' + mark + '</div>' + list[i][1] + '</div>';
  }
  return out;
}

function orderDetails(o) {
  let items = [];
  try { items = JSON.parse(o.items || '[]'); } catch (e) {}
  const pickup = o.mode === 'pickup';
  const itemsTotal = parseInt(o.total, 10) || 0;
  const hasFee = !pickup && o.fee !== null && o.fee !== undefined && String(o.fee) !== '';
  const fee = hasFee ? (parseInt(o.fee, 10) || 0) : 0;
  let h = '<div class="row"><span>Name</span><b>' + esc(o.name) + '</b></div>';
  h += '<div class="row"><span>Ordered</span><b>' + esc(cairoTime(o.created_at)) + '</b></div>';
  h += '<div class="row"><span>' + (pickup ? 'Pickup' : 'Delivery') + '</span><b>' + (pickup ? 'From the restaurant' : 'To your address') + '</b></div>';
  h += '<ul class="items">';
  items.forEach(function (it) {
    h += '<li><span class="q">' + (parseInt(it.qty, 10) || 0) + 'x</span><span class="nm">' + esc(it.name) + (it.size ? ' · ' + esc(it.size) : '') + '</span><span class="pr">' + ((parseInt(it.price, 10) || 0) * (parseInt(it.qty, 10) || 0)) + ' LE</span></li>';
  });
  h += '</ul>';
  if (pickup) {
    h += '<div class="total"><span>Total</span><b>' + itemsTotal + ' LE</b></div>';
  } else if (hasFee) {
    h += '<div class="row"><span>Items</span><b>' + itemsTotal + ' LE</b></div>';
    h += '<div class="row"><span>Delivery fee</span><b>' + (fee > 0 ? fee + ' LE' : 'Free') + '</b></div>';
    h += '<div class="total"><span>Total</span><b>' + (itemsTotal + fee) + ' LE</b></div>';
    h += '<p class="fee-callout">The delivery fee is paid to the rep with the delivery.</p>';
  } else {
    h += '<div class="total"><span>Total</span><b>' + itemsTotal + ' LE</b></div>';
    h += '<p class="fee-callout">The delivery fee is set by the delivery rep and paid with the delivery.</p>';
  }
  if (o.note) h += '<p class="note">Note: ' + esc(o.note) + '</p>';
  return h;
}

function bookingDetails(b) {
  let h = '<div class="row"><span>Name</span><b>' + esc(b.name) + '</b></div>';
  h += '<div class="row"><span>Guests</span><b>' + esc(b.party) + '</b></div>';
  h += '<div class="row"><span>Date</span><b>' + esc(cairoDate(b.date)) + '</b></div>';
  h += '<div class="row"><span>Time</span><b>' + esc(clock12(b.time)) + '</b></div>';
  if (b.note) h += '<p class="note">Note: ' + esc(b.note) + '</p>';
  return h;
}

function renderTrack(kind, row) {
  const st = trackState(kind, row.status, row.mode);
  const kindLabel = kind === 'order' ? 'Order' : 'Booking';
  const map = {
    '{{PAGE_TITLE}}': esc(kindLabel + ' ' + row.code + ' — Sensei Sushi'),
    '{{KIND}}': esc(kindLabel + ' status'),
    '{{KINDL}}': esc(kindLabel.toLowerCase()),
    '{{CODE}}': esc(row.code),
    '{{PILL_CLASS}}': st.pillClass,
    '{{PILL}}': esc(st.pill),
    '{{HEAD}}': esc(st.head),
    '{{SUB}}': esc(st.sub),
    '{{STEPS}}': stepsHtml(kind, st.idx, row.mode),
    '{{DETAILS}}': kind === 'order' ? orderDetails(row) : bookingDetails(row),
    '{{TS}}': esc(cairoTime(new Date().toISOString())),
    '{{TOKEN}}': String(row.token || ''),
    '{{STATUS}}': String(row.status || '')
  };
  return TRACK_TPL.replace(/\{\{[A-Z_]+\}\}/g, function (m) { return map[m] != null ? map[m] : ''; });
}

function notFoundPage() {
  return '<!doctype html><html lang="en" dir="ltr"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1"><title>Link not found — Sensei Sushi</title>' +
    '<style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0b0b0c;color:#f4f2ee;font-family:-apple-system,Tahoma,Arial,sans-serif;padding:24px;text-align:center}' +
    'div{max-width:340px}h1{font-size:1.1rem;margin:0 0 10px}p{color:#9c9a96;font-size:.88rem;line-height:1.7}</style></head><body><div>' +
    '<h1>This link does not work</h1><p>The link is wrong or has changed. If you have your order number, message us on WhatsApp and we will help.</p>' +
    '<p><a href="https://wa.me/201094996401" style="color:#fff">Message the restaurant on WhatsApp</a></p></div></body></html>';
}

function setupPage(msg) {
  return '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0b0b0c">' +
    '<title>سينسي سوشي — أول تشغيل</title><style>' +
    'body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0b0b0c;color:#f4f2ee;font-family:-apple-system,Tahoma,Arial,sans-serif;padding:20px}' +
    'form{width:100%;max-width:360px;background:#151517;border:1px solid #2a2a2e;border-radius:16px;padding:24px}' +
    'h1{font-size:1.1rem;margin:0 0 6px}p{color:#9c9a96;font-size:.85rem;margin:0 0 18px;line-height:1.5}' +
    'input{width:100%;box-sizing:border-box;background:#0e0e10;border:1px solid #3a3a40;border-radius:10px;padding:13px;color:#fff;font:inherit;font-size:1rem;margin-bottom:12px}' +
    'button{width:100%;background:#da0f10;border:0;border-radius:10px;padding:13px;color:#fff;font:inherit;font-weight:800;font-size:1rem}' +
    '.e{color:#da0f10;font-size:.82rem;margin:0 0 12px;min-height:1em}' +
    '</style></head><body><form id="f"><h1>سينسي سوشي</h1><p>أول تشغيل: اختار كلمة السر بتاعة لوحة الطلبات. اكتبها واحفظها في مكان آمن.</p>' +
    '<p class="e" id="e">' + (msg || '') + '</p>' +
    '<input id="p" type="password" autocomplete="new-password" placeholder="كلمة السر (٦ حروف على الأقل)" required>' +
    '<button type="submit">حفظ</button></form><script>' +
    'document.getElementById("f").onsubmit=function(e){e.preventDefault();' +
    'var p=document.getElementById("p").value;' +
    'fetch("/api/admin/setup",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({passcode:p})})' +
    '.then(function(r){return r.json();}).then(function(r){ if(r&&r.ok){location.href="/admin";} else {document.getElementById("e").textContent="كلمة السر قصيرة، ٦ حروف على الأقل";} })' +
    '.catch(function(){document.getElementById("e").textContent="حصلت مشكلة، جرب تاني";});};' +
    '</script></body></html>';
}

async function sha256hex(str) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
}

function timingSafe(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let out = 0;
  for (let i = 0; i < a.length; i++) out |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return out === 0;
}

async function readJson(req) {
  try {
    const t = await req.text();
    if (!t || t.length > 20000) return null;
    return JSON.parse(t);
  } catch (e) { return null; }
}

function clientIp(req) {
  return req.headers.get('CF-Connecting-IP') || '0.0.0.0';
}

const LOGIN_HITS = new Map();

async function getTopic(env) {
  const row = await env.DB.prepare("SELECT v FROM settings WHERE k='ntfy_topic'").first();
  if (row && row.v) return row.v;
  const t = 'sensei-' + Array.from(crypto.getRandomValues(new Uint8Array(10))).map(function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
  await env.DB.prepare("INSERT OR IGNORE INTO settings (k, v) VALUES ('ntfy_topic', ?)").bind(t).run();
  const again = await env.DB.prepare("SELECT v FROM settings WHERE k='ntfy_topic'").first();
  return (again && again.v) || t;
}

async function notify(env, title, body, click) {
  try {
    const topic = await getTopic(env);
    const headers = { 'Title': title, 'Priority': '5', 'Tags': 'bell' };
    if (click) headers['Click'] = click;
    const ac = new AbortController();
    const t = setTimeout(function () { ac.abort(); }, 5000);
    const r = await fetch('https://ntfy.sh/' + encodeURIComponent(topic), { method: 'POST', headers: headers, body: body, signal: ac.signal });
    clearTimeout(t);
    return r.status;
  } catch (e) {
    return 0;
  }
}

async function passHash(env) {
  const row = await env.DB.prepare("SELECT v FROM settings WHERE k='passcode_hash'").first();
  let h = (row && row.v) || '';
  if (!h && env.PASSCODE) {
    const eh = await sha256hex('pc|' + env.PASSCODE);
    await env.DB.prepare("INSERT INTO settings (k, v) VALUES ('passcode_hash', ?) ON CONFLICT(k) DO UPDATE SET v=excluded.v").bind(eh).run();
    h = eh;
  }
  return h;
}

async function sessionToken(row) {
  return await sha256hex('sensei-session-v3|' + row.id + '|' + row.pass_hash);
}

async function userByCookie(req, env) {
  const cookie = req.headers.get('Cookie') || '';
  const m = cookie.match(/(?:^|;\s*)ses=(\d+)\.([a-f0-9]{64})/);
  if (!m) return null;
  const row = await env.DB.prepare('SELECT id, username, pass_hash, role, active FROM users WHERE id=?').bind(Number(m[1])).first();
  if (!row || !row.active) return null;
  const expect = await sessionToken(row);
  if (!timingSafe(m[2], expect)) return null;
  return row;
}

async function authed(req, env) {
  return !!(await userByCookie(req, env));
}

async function activeAdminCount(env) {
  const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM users WHERE role='admin' AND active=1").first();
  return r ? r.n : 0;
}

function setCookie(value, maxAge) {
  return 'ses=' + value + '; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=' + maxAge;
}

function loginPage(msg) {
  return '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0b0b0c">' +
    '<title>سينسي سوشي — دخول</title><style>' +
    'body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0b0b0c;color:#f4f2ee;font-family:-apple-system,Tahoma,Arial,sans-serif;padding:20px}' +
    'form{width:100%;max-width:360px;background:#151517;border:1px solid #2a2a2e;border-radius:16px;padding:24px}' +
    'h1{font-size:1.1rem;margin:0 0 6px}p{color:#9c9a96;font-size:.85rem;margin:0 0 18px;line-height:1.5}' +
    'input{width:100%;box-sizing:border-box;background:#0e0e10;border:1px solid #3a3a40;border-radius:10px;padding:13px;color:#fff;font:inherit;font-size:1rem;margin-bottom:12px}' +
    'button{width:100%;background:#da0f10;border:0;border-radius:10px;padding:13px;color:#fff;font:inherit;font-weight:800;font-size:1rem}' +
    '.e{color:#da0f10;font-size:.82rem;margin:0 0 12px;min-height:1em}' +
    '</style></head><body><form id="f"><h1>سينسي سوشي</h1><p>لوحة الطلبات والحجوزات. اكتب اسم المستخدم وكلمة السر.</p>' +
    '<p class="e" id="e">' + (msg || '') + '</p>' +
    '<input id="u" autocapitalize="none" autocomplete="username" placeholder="اسم المستخدم" required>' +
    '<input id="p" type="password" autocomplete="current-password" placeholder="كلمة السر" required>' +
    '<button type="submit">دخول</button></form><script>' +
    'document.getElementById("f").onsubmit=function(e){e.preventDefault();' +
    'var p=document.getElementById("p").value;' +
    'fetch("/api/admin/login",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({user:document.getElementById("u").value,passcode:p})})' +
    '.then(function(r){return r.json();}).then(function(r){ if(r&&r.ok){location.reload();} else {document.getElementById("e").textContent="اسم المستخدم أو كلمة السر غلط";} })' +
    '.catch(function(){document.getElementById("e").textContent="حصلت مشكلة، جرب تاني";});};' +
    '</script></body></html>';
}


function cairoDayKey(iso) {
  try { return new Date(iso).toLocaleDateString('en-CA', { timeZone: 'Africa/Cairo' }); }
  catch (e) { return String(iso || '').slice(0, 10); }
}

function cairoHourOf(iso) {
  try {
    const h = new Date(iso).toLocaleString('en-GB', { timeZone: 'Africa/Cairo', hour: '2-digit', hourCycle: 'h23' });
    const n = parseInt(h, 10);
    return (isFinite(n) ? n : 0) % 24;
  } catch (e) { return 0; }
}

function statsPayload(orders, bookings, from, to) {
  const inRange = function (d) { return (!from || d >= from) && (!to || d <= to); };
  const days = {};
  const items = {};
  const hours = new Array(24).fill(0);
  let first = from || '', last = to || '';
  let oCount = 0, oCancel = 0, sales = 0, fees = 0, feeCount = 0, delivery = 0, pickup = 0;
  let bCount = 0, bCancel = 0, bConf = 0, guests = 0;

  const dayCache = {}, hourCache = {};
  const dayOf = function (iso) {
    const k = String(iso).slice(0, 13);
    if (dayCache[k] === undefined) dayCache[k] = cairoDayKey(iso);
    return dayCache[k];
  };
  const hourOf = function (iso) {
    const k = String(iso).slice(0, 13);
    if (hourCache[k] === undefined) hourCache[k] = cairoHourOf(iso);
    return hourCache[k];
  };

  const touch = function (d) {
    if (!from && (!first || d < first)) first = d;
    if (!to && (!last || d > last)) last = d;
    if (!days[d]) days[d] = { orders: 0, sales: 0, bookings: 0, guests: 0 };
    return days[d];
  };

  (orders || []).forEach(function (r) {
    const d = dayOf(r.created_at);
    if (!inRange(d)) return;
    const day = touch(d);
    oCount++;
    day.orders++;
    hours[hourOf(r.created_at)]++;
    if (r.status === 'cancelled') { oCancel++; return; }
    const total = Number(r.total || 0);
    sales += total;
    day.sales += total;
    if (r.mode === 'pickup') pickup++;
    else {
      delivery++;
      if (r.fee !== null && r.fee !== undefined && String(r.fee) !== '') {
        const f = Number(r.fee || 0);
        fees += f;
        feeCount++;
      }
    }
    let list = [];
    try { list = JSON.parse(r.items || '[]'); } catch (e) { list = []; }
    (list || []).forEach(function (it) {
      const name = String((it && it.name) || '').slice(0, 60);
      if (!name) return;
      const qty = Number((it && it.qty) || 0);
      const rev = Number((it && it.price) || 0) * qty;
      if (!items[name]) items[name] = { name: name, qty: 0, rev: 0 };
      items[name].qty += qty;
      items[name].rev += rev;
    });
  });

  (bookings || []).forEach(function (r) {
    const d = dayOf(r.created_at);
    if (!inRange(d)) return;
    const day = touch(d);
    bCount++;
    day.bookings++;
    if (r.status === 'cancelled') { bCancel++; return; }
    if (r.status === 'confirmed') bConf++;
    const n = parseInt(String(r.party || '').replace(/[^\d]/g, ''), 10);
    const g = isFinite(n) ? n : 0;
    guests += g;
    day.guests += g;
  });

  let unit = 'day';
  if (first && last) {
    const span = Math.round((Date.parse(last + 'T00:00:00Z') - Date.parse(first + 'T00:00:00Z')) / 86400000) + 1;
    if (span > 92) unit = 'month';
  }

  const buckets = [];
  if (first && last) {
    if (unit === 'day') {
      const end = Date.parse(last + 'T00:00:00Z');
      for (let t = Date.parse(first + 'T00:00:00Z'); t <= end; t += 86400000) {
        const k = new Date(t).toISOString().slice(0, 10);
        const x = days[k] || { orders: 0, sales: 0, bookings: 0, guests: 0 };
        buckets.push({ k: k, orders: x.orders, sales: x.sales, bookings: x.bookings, guests: x.guests });
      }
    } else {
      const months = {};
      Object.keys(days).sort().forEach(function (k) {
        const mk = k.slice(0, 7);
        if (!months[mk]) months[mk] = { orders: 0, sales: 0, bookings: 0, guests: 0 };
        months[mk].orders += days[k].orders;
        months[mk].sales += days[k].sales;
        months[mk].bookings += days[k].bookings;
        months[mk].guests += days[k].guests;
      });
      const start = Date.parse(first.slice(0, 7) + '-01T00:00:00Z');
      const end = Date.parse(last.slice(0, 7) + '-01T00:00:00Z');
      for (let t = start; t <= end && buckets.length < 240; t = Date.UTC(new Date(t).getUTCFullYear(), new Date(t).getUTCMonth() + 1, 1)) {
        const k = new Date(t).toISOString().slice(0, 7);
        const x = months[k] || { orders: 0, sales: 0, bookings: 0, guests: 0 };
        buckets.push({ k: k, orders: x.orders, sales: x.sales, bookings: x.bookings, guests: x.guests });
      }
    }
  }

  const top = Object.keys(items).map(function (k) { return items[k]; })
    .sort(function (a, b) { return b.qty - a.qty || b.rev - a.rev; })
    .slice(0, 8);

  const active = oCount - oCancel;
  return {
    ok: true,
    from: from || '',
    to: to || '',
    unit: unit,
    first: first,
    last: last,
    hasData: (oCount + bCount) > 0,
    orders: {
      count: oCount,
      cancelled: oCancel,
      sales: sales,
      avg: active > 0 ? Math.round(sales / active) : 0,
      delivery: delivery,
      pickup: pickup,
      fees: fees,
      feeCount: feeCount
    },
    bookings: { count: bCount, cancelled: bCancel, confirmed: bConf, guests: guests },
    items: top,
    hours: hours,
    buckets: buckets
  };
}

function csvCellSrv(v) {
  return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
}

async function purgeTargets(env, kind, from, to) {
  const out = [];
  if (kind === 'bookings') {
    const lo = from || '0000';
    const hi = to || '9999';
    const r = await env.DB.prepare('SELECT id, date FROM bookings WHERE date >= ? AND date <= ? LIMIT 20000').bind(lo, hi).all();
    (r.results || []).forEach(function (row) {
      const d = String(row.date || '').slice(0, 10);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return;
      if (from && d < from) return;
      if (to && d > to) return;
      out.push({ id: row.id, day: d });
    });
    return out;
  }
  const lo = from ? new Date(Date.parse(from + 'T00:00:00Z') - 86400000).toISOString() : '0000';
  const hi = to ? new Date(Date.parse(to + 'T00:00:00Z') + 2 * 86400000).toISOString() : '9999';
  const r = await env.DB.prepare('SELECT id, created_at FROM orders WHERE created_at >= ? AND created_at < ? LIMIT 20000').bind(lo, hi).all();
  (r.results || []).forEach(function (row) {
    const d = cairoDayKey(row.created_at);
    if (from && d < from) return;
    if (to && d > to) return;
    out.push({ id: row.id, day: d });
  });
  return out;
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    const cors = corsHeaders(req);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });

    try {
      if (!env.DB) return json({ ok: false, error: 'no_db' }, 503, cors);
      await ensureSchema(env);

      if (url.pathname === '/') return Response.redirect(url.origin + '/admin', 302);
      if (url.pathname === '/api/health') {
        const c = await env.DB.prepare('SELECT COUNT(*) AS n FROM orders').first();
        const h = await passHash(env);
        return json({ ok: true, orders: c ? c.n : 0, hasPasscode: !!h, fromSecret: !!env.PASSCODE, v: BUILD }, 200, cors);
      }
      if (url.pathname === '/manifest.webmanifest') {
        return new Response(JSON.stringify({
          name: 'سينسي سوشي — الطلبات', short_name: 'Sensei Admin', start_url: '/admin',
          display: 'standalone', background_color: '#0b0b0c', theme_color: '#0b0b0c',
          icons: [{ src: 'https://sheriffsalem.github.io/sensei-sushi-home/assets/logo.png', sizes: '512x512', type: 'image/png' }]
        }), { headers: { 'content-type': 'application/manifest+json' } });
      }

      if (url.pathname === '/api/order' && req.method === 'POST') return await handleOrder(req, env, cors, url, ctx);
      if (url.pathname === '/api/booking' && req.method === 'POST') return await handleBooking(req, env, cors, url, ctx);

      if (url.pathname.indexOf('/t/') === 0 && req.method === 'GET') {
        const tk = url.pathname.slice(3).replace(/[^a-f0-9]/gi, '').slice(0, 32);
        if (tk) {
          const o = await env.DB.prepare('SELECT * FROM orders WHERE token=?').bind(tk).first();
          if (o) return html(renderTrack('order', o));
          const bk = await env.DB.prepare('SELECT * FROM bookings WHERE token=?').bind(tk).first();
          if (bk) return html(renderTrack('booking', bk));
        }
        return html(notFoundPage(), 404);
      }

      if (url.pathname === '/api/track' && req.method === 'GET') {
        const tk = (url.searchParams.get('t') || '').replace(/[^a-f0-9]/gi, '').slice(0, 32);
        if (!tk) return json({ ok: false }, 400, cors);
        const o = await env.DB.prepare('SELECT code,status,created_at FROM orders WHERE token=?').bind(tk).first();
        if (o) return json({ ok: true, kind: 'order', code: o.code, status: o.status, created_at: o.created_at }, 200, cors);
        const bk = await env.DB.prepare('SELECT code,status,created_at FROM bookings WHERE token=?').bind(tk).first();
        if (bk) return json({ ok: true, kind: 'booking', code: bk.code, status: bk.status, created_at: bk.created_at }, 200, cors);
        return json({ ok: false }, 404, cors);
      }

      if (url.pathname === '/api/admin/login' && req.method === 'POST') {
        const ip = clientIp(req);
        const now = Date.now();
        const rec = LOGIN_HITS.get(ip) || { n: 0, t: now };
        if (now - rec.t > 600000) { rec.n = 0; rec.t = now; }
        if (rec.n >= 12) return json({ ok: false, error: 'too_many' }, 429, cors);
        const b = await readJson(req);
        const given = b && typeof b.passcode === 'string' ? b.passcode : '';
        const uname = clean((b && (b.user || b.username)) || 'admin', 40).toLowerCase() || 'admin';
        const row = await env.DB.prepare('SELECT id, username, pass_hash, role, active FROM users WHERE lower(username)=?').bind(uname).first();
        const ok = !!row && !!row.active && timingSafe(await sha256hex('pc|' + given), row.pass_hash);
        if (!ok) { rec.n++; LOGIN_HITS.set(ip, rec); return json({ ok: false }, 401, cors); }
        LOGIN_HITS.delete(ip);
        await env.DB.prepare('UPDATE users SET last_login=? WHERE id=?').bind(new Date().toISOString(), row.id).run();
        const headers = Object.assign({}, cors, { 'set-cookie': setCookie(row.id + '.' + (await sessionToken(row)), 2592000) });
        return json({ ok: true, username: row.username, role: row.role }, 200, headers);
      }
      if (url.pathname === '/api/admin/logout' && req.method === 'POST') {
        const headers = Object.assign({}, cors, { 'set-cookie': setCookie('x', 0) });
        return json({ ok: true }, 200, headers);
      }

      if (url.pathname === '/api/admin/setup' && req.method === 'POST') {
        const have = await passHash(env);
        if (have) return json({ ok: false, error: 'already_set' }, 400, cors);
        const b = await readJson(req);
        const p = b && typeof b.passcode === 'string' ? b.passcode.trim() : '';
        if (p.length < 6) return json({ ok: false, error: 'short' }, 400, cors);
        const nh = await sha256hex('pc|' + p);
        await env.DB.prepare("INSERT INTO settings (k, v) VALUES ('passcode_hash', ?) ON CONFLICT(k) DO UPDATE SET v=excluded.v").bind(nh).run();
        await env.DB.prepare("INSERT OR IGNORE INTO users (username, pass_hash, role, active, created_at) VALUES ('admin', ?, 'admin', 1, ?)").bind(nh, new Date().toISOString()).run();
        const nrow = await env.DB.prepare("SELECT id, username, pass_hash, role, active FROM users WHERE lower(username)='admin'").first();
        const headers = Object.assign({}, cors, { 'set-cookie': setCookie(nrow.id + '.' + (await sessionToken(nrow)), 2592000) });
        return json({ ok: true }, 200, headers);
      }

      if (url.pathname === '/admin') {
        const uc = await env.DB.prepare('SELECT COUNT(*) AS n FROM users').first();
        if (!uc || !uc.n) return html(setupPage(''));
        if (!(await authed(req, env))) return html(loginPage(''));
        return html(DASH);
      }

      if (url.pathname.indexOf('/api/admin/') === 0) {
        const me = await userByCookie(req, env);
        if (!me) return json({ ok: false, error: 'auth' }, 401, cors);


        if (url.pathname === '/api/admin/users' && req.method === 'GET') {
          if (me.role !== 'admin') return json({ ok: false, error: 'forbidden' }, 403, cors);
                    const r = await env.DB.prepare('SELECT id, username, role, active, created_at, last_login FROM users ORDER BY id ASC').all();
          return json({ ok: true, users: r.results || [], me: me.id }, 200, cors);
        }

        if (url.pathname === '/api/admin/users' && req.method === 'POST') {
          if (me.role !== 'admin') return json({ ok: false, error: 'forbidden' }, 403, cors);
                    const b = await readJson(req);
          if (!b) return json({ ok: false }, 400, cors);
          const un = String(b.username || '').trim().toLowerCase();
          const pw = String(b.password || '');
          const role = b.role === 'admin' ? 'admin' : 'supervisor';
          if (!/^[a-z0-9._-]{3,24}$/.test(un)) return json({ ok: false, error: 'username' }, 400, cors);
          if (pw.length < 6) return json({ ok: false, error: 'short' }, 400, cors);
          const exists = await env.DB.prepare('SELECT id FROM users WHERE lower(username)=?').bind(un).first();
          if (exists) return json({ ok: false, error: 'taken' }, 400, cors);
          await env.DB.prepare('INSERT INTO users (username, pass_hash, role, active, created_at) VALUES (?,?,?,1,?)')
            .bind(un, await sha256hex('pc|' + pw), role, new Date().toISOString()).run();
          return json({ ok: true }, 200, cors);
        }

        let um = url.pathname.match(/^\/api\/admin\/users\/(\d+)\/(role|active|password)$/);
        if (um && req.method === 'POST') {
          if (me.role !== 'admin') return json({ ok: false, error: 'forbidden' }, 403, cors);
                    const id = Number(um[1]);
          const act = um[2];
          const b = await readJson(req);
          if (!b) return json({ ok: false }, 400, cors);
          const row = await env.DB.prepare('SELECT id, username, role, active FROM users WHERE id=?').bind(id).first();
          if (!row) return json({ ok: false, error: 'not_found' }, 404, cors);

          if (act === 'role') {
            if (id === me.id) return json({ ok: false, error: 'self' }, 400, cors);
            const role = b.role === 'admin' ? 'admin' : 'supervisor';
            if (row.role === 'admin' && role !== 'admin') {
              const n = await activeAdminCount(env);
              if (n <= 1) return json({ ok: false, error: 'last_admin' }, 400, cors);
            }
            await env.DB.prepare('UPDATE users SET role=? WHERE id=?').bind(role, id).run();
            return json({ ok: true }, 200, cors);
          }

          if (act === 'active') {
            if (id === me.id) return json({ ok: false, error: 'self' }, 400, cors);
            const on = b.active === true || b.active === 1 || b.active === '1';
            if (!on && row.role === 'admin') {
              const n = await activeAdminCount(env);
              if (n <= 1) return json({ ok: false, error: 'last_admin' }, 400, cors);
            }
            await env.DB.prepare('UPDATE users SET active=? WHERE id=?').bind(on ? 1 : 0, id).run();
            return json({ ok: true }, 200, cors);
          }

          const pw = String(b.password || '');
          if (pw.length < 6) return json({ ok: false, error: 'short' }, 400, cors);
          await env.DB.prepare('UPDATE users SET pass_hash=? WHERE id=?').bind(await sha256hex('pc|' + pw), id).run();
          return json({ ok: true }, 200, cors);
        }

        if (url.pathname === '/api/admin/state' && req.method === 'GET') {
          const orders = await env.DB.prepare('SELECT * FROM orders ORDER BY id DESC LIMIT 300').all();
          const bookings = await env.DB.prepare('SELECT * FROM bookings ORDER BY date DESC, time DESC LIMIT 300').all();
          return json({ ok: true, orders: orders.results || [], bookings: bookings.results || [], topic: await getTopic(env), me: { id: me.id, username: me.username, role: me.role } }, 200, cors);
        }

        if (url.pathname === '/api/admin/stats' && req.method === 'GET') {
          const okDay = function (s) { return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : ''; };
          const f = okDay(url.searchParams.get('from') || '');
          const t = okDay(url.searchParams.get('to') || '');
          const lo = f ? new Date(Date.parse(f + 'T00:00:00Z') - 86400000).toISOString() : '0000';
          const hi = t ? new Date(Date.parse(t + 'T00:00:00Z') + 2 * 86400000).toISOString() : '9999';
          const orders = await env.DB.prepare(
            'SELECT created_at, status, total, fee, mode, items FROM orders WHERE created_at >= ? AND created_at < ? ORDER BY created_at ASC LIMIT 20000'
          ).bind(lo, hi).all();
          const bookings = await env.DB.prepare(
            'SELECT created_at, status, party FROM bookings WHERE created_at >= ? AND created_at < ? ORDER BY created_at ASC LIMIT 20000'
          ).bind(lo, hi).all();
          return json(statsPayload(orders.results || [], bookings.results || [], f, t), 200, cors);
        }

                  if (url.pathname === '/api/admin/passcode' && req.method === 'POST') {
          if (me.role !== 'admin') return json({ ok: false, error: 'forbidden' }, 403, cors);
          const b = await readJson(req);
          if (!b) return json({ ok: false }, 400, cors);
          const cur = String(b.current || '');
          const next = String(b.next || '');
          const curHash = await sha256hex('pc|' + cur);
          if (!timingSafe(curHash, me.pass_hash)) return json({ ok: false, error: 'current' }, 400, cors);
          if (next.length < 6 || next.length > 100) return json({ ok: false, error: 'short' }, 400, cors);
          const nh = await sha256hex('pc|' + next);
          await env.DB.prepare('UPDATE users SET pass_hash=? WHERE id=?').bind(nh, me.id).run();
          const ses = me.id + '.' + (await sha256hex('sensei-session-v3|' + me.id + '|' + nh));
          return json({ ok: true }, 200, Object.assign({}, cors, { 'Set-Cookie': setCookie(ses, 60 * 60 * 24 * 30) }));
        }

                  if (url.pathname === '/api/admin/purge/count' && req.method === 'GET') {
          if (me.role !== 'admin') return json({ ok: false, error: 'forbidden' }, 403, cors);
          const okDay = function (s) { return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : ''; };
          const kind = url.searchParams.get('kind') === 'bookings' ? 'bookings' : 'orders';
          const from = okDay(url.searchParams.get('from') || '');
          const to = okDay(url.searchParams.get('to') || '');
          if (!from && !to) return json({ ok: false, error: 'range' }, 400, cors);
          const targets = await purgeTargets(env, kind, from, to);
          const today = cairoDayKey(new Date().toISOString());
          const includesToday = targets.some(function (t) { return t.day === today; });
          return json({ ok: true, count: targets.length, includesToday: includesToday, today: today }, 200, cors);
        }

                  if (url.pathname === '/api/admin/purge' && req.method === 'POST') {
          if (me.role !== 'admin') return json({ ok: false, error: 'forbidden' }, 403, cors);
          const b = await readJson(req);
          if (!b || b.confirm !== 'DELETE') return json({ ok: false, error: 'confirm' }, 400, cors);
          const okDay = function (s) { return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : ''; };
          const kind = b.kind === 'bookings' ? 'bookings' : 'orders';
          const from = okDay(b.from || '');
          const to = okDay(b.to || '');
          if (!from && !to) return json({ ok: false, error: 'range' }, 400, cors);
          const targets = await purgeTargets(env, kind, from, to);
          const today = cairoDayKey(new Date().toISOString());
          const includesToday = targets.some(function (t) { return t.day === today; });
          if (includesToday && b.todayAck !== true) return json({ ok: false, error: 'today', count: targets.length }, 400, cors);
          const table = kind === 'bookings' ? 'bookings' : 'orders';
          let deleted = 0;
          for (let i = 0; i < targets.length; i += 400) {
            const chunk = targets.slice(i, i + 400).map(function (t) { return t.id; });
            const marks = chunk.map(function () { return '?'; }).join(',');
            const res = await env.DB.prepare('DELETE FROM ' + table + ' WHERE id IN (' + marks + ')').bind(...chunk).run();
            if (res && res.meta && typeof res.meta.changes === 'number') deleted += res.meta.changes;
            else deleted += chunk.length;
          }
          return json({ ok: true, deleted: deleted }, 200, cors);
        }

                  if (url.pathname === '/api/admin/export' && req.method === 'GET') {
          if (me.role !== 'admin') return json({ ok: false, error: 'forbidden' }, 403, cors);
          const kind = url.searchParams.get('kind') === 'bookings' ? 'bookings' : 'orders';
          const lines = [];
          if (kind === 'bookings') {
            lines.push(['code', 'created_at', 'name', 'phone', 'party', 'date', 'time', 'status', 'note'].map(csvCellSrv).join(','));
            const r = await env.DB.prepare('SELECT code,created_at,name,phone,party,date,time,status,note FROM bookings ORDER BY id ASC').all();
            (r.results || []).forEach(function (x) {
              lines.push([x.code, x.created_at, x.name, x.phone, x.party, x.date, x.time, x.status, x.note || ''].map(csvCellSrv).join(','));
            });
          } else {
            lines.push(['code', 'created_at', 'name', 'phone', 'address', 'items', 'total', 'status', 'mode', 'fee', 'note'].map(csvCellSrv).join(','));
            const r = await env.DB.prepare('SELECT code,created_at,name,phone,address,items,total,status,mode,fee,note FROM orders ORDER BY id ASC').all();
            (r.results || []).forEach(function (x) {
              let items = [];
              try { items = JSON.parse(x.items || '[]'); } catch (e) { items = []; }
              const flat = (items || []).map(function (it) { return it.qty + 'x ' + it.name + (it.size ? ' ' + it.size : ''); }).join(' | ');
              lines.push([x.code, x.created_at, x.name, x.phone, x.address, flat, x.total, x.status, x.mode || 'delivery', (x.fee === null || x.fee === undefined) ? '' : x.fee, x.note || ''].map(csvCellSrv).join(','));
            });
          }
          const body = '\ufeff' + lines.join('\r\n');
          return new Response(body, {
            status: 200,
            headers: {
              'content-type': 'text/csv; charset=utf-8',
              'content-disposition': 'attachment; filename="sensei-' + kind + '-' + cairoDayKey(new Date().toISOString()) + '.csv"',
              'cache-control': 'no-store'
            }
          });
        }

        let m = url.pathname.match(/^\/api\/admin\/order\/(\d+)\/status$/);
        if (m && req.method === 'POST') {
          const b = await readJson(req);
          const s = b && b.status;
          if (['new', 'confirmed', 'out', 'done', 'cancelled'].indexOf(s) < 0) return json({ ok: false }, 400, cors);
          await env.DB.prepare('UPDATE orders SET status=?, seen=1 WHERE id=?').bind(s, Number(m[1])).run();
          return json({ ok: true }, 200, cors);
        }

        m = url.pathname.match(/^\/api\/admin\/booking\/(\d+)\/status$/);
        if (m && req.method === 'POST') {
          const b = await readJson(req);
          const s = b && b.status;
          if (['new', 'confirmed', 'cancelled'].indexOf(s) < 0) return json({ ok: false }, 400, cors);
          await env.DB.prepare('UPDATE bookings SET status=?, seen=1 WHERE id=?').bind(s, Number(m[1])).run();
          return json({ ok: true }, 200, cors);
        }

                  m = url.pathname.match(/^\/api\/admin\/order\/(\d+)\/delete$/);
        if (m && req.method === 'POST') {
          if (me.role !== 'admin') return json({ ok: false, error: 'forbidden' }, 403, cors);
          await env.DB.prepare('DELETE FROM orders WHERE id=?').bind(Number(m[1])).run();
          return json({ ok: true }, 200, cors);
        }

                  m = url.pathname.match(/^\/api\/admin\/order\/(\d+)\/fee$/);
        if (m && req.method === 'POST') {
          if (me.role !== 'admin') return json({ ok: false, error: 'forbidden' }, 403, cors);
          const b = await readJson(req);
          if (!b) return json({ ok: false }, 400, cors);
          let fee = null;
          if (b.fee !== null && b.fee !== undefined && String(b.fee).trim() !== '') {
            const n = parseInt(b.fee, 10);
            if (!isFinite(n) || n < 0 || n > 100000) return json({ ok: false, error: 'fee' }, 400, cors);
            fee = n;
          }
          await env.DB.prepare('UPDATE orders SET fee=?, seen=1 WHERE id=?').bind(fee, Number(m[1])).run();
          return json({ ok: true, fee: fee }, 200, cors);
        }

        m = url.pathname.match(/^\/api\/admin\/order\/(\d+)\/seen$/);
        if (m && req.method === 'POST') {
          await env.DB.prepare('UPDATE orders SET seen=1 WHERE id=?').bind(Number(m[1])).run();
          return json({ ok: true }, 200, cors);
        }

        m = url.pathname.match(/^\/api\/admin\/booking\/(\d+)\/seen$/);
        if (m && req.method === 'POST') {
          await env.DB.prepare('UPDATE bookings SET seen=1 WHERE id=?').bind(Number(m[1])).run();
          return json({ ok: true }, 200, cors);
        }
        return json({ ok: false, error: 'not_found' }, 404, cors);
      }

      return json({ ok: false, error: 'not_found' }, 404, cors);
    } catch (e) {
      return json({ ok: false, error: 'server', detail: String(e && e.message || e).slice(0, 200) }, 500, cors);
    }
  }
};

async function handleOrder(req, env, cors, url, ctx) {
  const b = await readJson(req);
  if (!b) return json({ ok: false, error: 'bad_request' }, 400, cors);
  if (b.hp) return json({ ok: true, code: '', total: 0 }, 200, cors);

  const name = clean(b.name, 60);
  const phone = digits(b.phone);
  const address = clean(b.address, 300);
  const note = clean(b.note, 300);
  const mode = (b.mode === 'pickup') ? 'pickup' : 'delivery';
  const addr = mode === 'pickup' ? '' : address;
  if (name.length < 2) return json({ ok: false, error: 'name' }, 400, cors);
  if (!/^\+?\d{8,15}$/.test(phone)) return json({ ok: false, error: 'phone' }, 400, cors);
  if (mode === 'delivery' && addr.length < 5) return json({ ok: false, error: 'address' }, 400, cors);

  const items = Array.isArray(b.items) ? b.items.slice(0, 60) : [];
  if (!items.length) return json({ ok: false, error: 'items' }, 400, cors);

  const out = [];
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    const it = items[i] || {};
    const m = MENU[String(it.id)];
    if (!m) return json({ ok: false, error: 'item' }, 400, cors);
    const v = parseInt(it.v, 10) || 0;
    const variant = m.v[v];
    if (!variant) return json({ ok: false, error: 'variant' }, 400, cors);
    const qty = Math.max(1, Math.min(99, parseInt(it.qty, 10) || 0));
    const price = variant[1];
    total += price * qty;
    out.push({ id: it.id, name: m.n, size: variant[0] || '', price: price, qty: qty });
  }
  if (total <= 0) return json({ ok: false, error: 'items' }, 400, cors);

  const ip = clientIp(req);
  const salt = await sha256hex('ip|' + (env.PASSCODE || 'x'));
  const ipHash = (await sha256hex(ip + '|' + salt)).slice(0, 24);
  const since = new Date(Date.now() - 10 * 60000).toISOString();
  const recent = await env.DB.prepare('SELECT COUNT(*) AS n FROM orders WHERE ip=? AND created_at > ?').bind(ipHash, since).first();
  if (recent && recent.n >= 6) return json({ ok: false, error: 'rate' }, 429, cors);

  const now = new Date().toISOString();
  const token = token16();
  const ins = await env.DB.prepare(
    'INSERT INTO orders (code, created_at, name, phone, address, note, items, total, status, ip, seen, token, mode, fee) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)'
  ).bind('', now, name, phone, addr, note, JSON.stringify(out), total, 'confirmed', ipHash, 0, token, mode, null).run();
  const id = ins.meta && ins.meta.last_row_id;
  const code = 'S-' + String(id).padStart(4, '0');
  await env.DB.prepare('UPDATE orders SET code=? WHERE id=?').bind(code, id).run();

  const lines = out.map(function (it) { return it.qty + 'x ' + it.name + (it.size ? ' (' + it.size + ')' : '') + ' - ' + (it.price * it.qty) + ' LE'; });
  const body = (mode === 'pickup' ? 'طلب استلام من الفرع جديد ' : 'طلب ديليفري جديد ') + code + ' (اتأكد أوتوماتيك)\n' +
    name + ' - ' + phone + '\n' + (mode === 'pickup' ? 'استلام من الفرع\n' : addr + '\n') +
    lines.join('\n') + '\n' +
    'الإجمالي: ' + total + ' جنيه' + (note ? ('\nملاحظة: ' + note) : '');
  const push = notify(env, 'New order ' + code + ' - ' + total + ' LE', body, url.origin + '/admin');
  if (ctx && ctx.waitUntil) ctx.waitUntil(push); else await push;

  return json({ ok: true, code: code, total: total, status: 'confirmed', mode: mode, track: url.origin + '/t/' + token }, 200, cors);
}

async function handleBooking(req, env, cors, url, ctx) {
  const b = await readJson(req);
  if (!b) return json({ ok: false, error: 'bad_request' }, 400, cors);
  if (b.hp) return json({ ok: true, code: '' }, 200, cors);

  const name = clean(b.name, 60);
  const phone = digits(b.phone);
  const party = clean(b.party, 4);
  const date = clean(b.date, 10);
  const time = clean(b.time, 5);
  const note = clean(b.note, 300);

  if (name.length < 2) return json({ ok: false, error: 'name' }, 400, cors);
  if (!/^\+?\d{8,15}$/.test(phone)) return json({ ok: false, error: 'phone' }, 400, cors);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return json({ ok: false, error: 'date' }, 400, cors);
  if (!/^\d{1,2}:\d{2}$/.test(time)) return json({ ok: false, error: 'time' }, 400, cors);
  if (!party) return json({ ok: false, error: 'party' }, 400, cors);

  const ip = clientIp(req);
  const salt = await sha256hex('ip|' + (env.PASSCODE || 'x'));
  const ipHash = (await sha256hex(ip + '|' + salt)).slice(0, 24);
  const since = new Date(Date.now() - 10 * 60000).toISOString();
  const recent = await env.DB.prepare('SELECT COUNT(*) AS n FROM bookings WHERE ip=? AND created_at > ?').bind(ipHash, since).first();
  if (recent && recent.n >= 6) return json({ ok: false, error: 'rate' }, 429, cors);

  const now = new Date().toISOString();
  const token = token16();
  const ins = await env.DB.prepare(
    'INSERT INTO bookings (code, created_at, name, phone, party, date, time, note, status, ip, seen, token) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)'
  ).bind('', now, name, phone, party, date, time, note, 'new', ipHash, 0, token).run();
  const id = ins.meta && ins.meta.last_row_id;
  const code = 'B-' + String(id).padStart(4, '0');
  await env.DB.prepare('UPDATE bookings SET code=? WHERE id=?').bind(code, id).run();

  const body = 'حجز ترابيزة جديد ' + code + '\n' +
    name + ' - ' + phone + '\n' +
    party + ' أفراد - ' + date + ' الساعة ' + time + (note ? ('\nملاحظة: ' + note) : '');
  const pushB = notify(env, 'New booking ' + code + ' - ' + party + 'p ' + date + ' ' + time, body, url.origin + '/admin');
  if (ctx && ctx.waitUntil) ctx.waitUntil(pushB); else await pushB;

  return json({ ok: true, code: code, status: 'new', track: url.origin + '/t/' + token }, 200, cors);
}

