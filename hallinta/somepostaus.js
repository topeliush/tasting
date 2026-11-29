/* Viinitasting tasting: Somepostaus-osio tilaisuuden yhteenvetoon.
   Tekee tuloksista Instagram-kuvat (1080 × 1350) design systemin tyylillä:
   tuloskortti (sijoitus) ja voittaja + yllättäjä, sekä kuvatekstin luonnoksen.
   Pohjat: design systemin komponentti TastingPostaukset. */
(function () {
  "use strict";
  var VARASTO = "https://claude.ai/artifact/WJVw3pHGNmYtkVa5HVW31v";
  var W = 1080, H = 1350;
  var INK = "#2d2d2a", VOI = "#e8d390", PINTA = "#fbf5e1", G = "#41853c", B = "#406496";
  var CAP = "Caprasimo, 'Cooper Black', Georgia, serif", NUN = "Nunito, 'Trebuchet MS', Arial, sans-serif";
  var data = {};

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  function desi(x) { return x.toFixed(1).replace(".", ","); }

  // Tulosten poiminta yhteenvedosta: pääsarja (viinit), arvioidut viinit järjestyksessä, yllättäjä loppukysymyksestä.
  function poimi(t, K) {
    var L = (K.linjat || [])[0] || { tahdet: [], kysymykset: [] };
    var sij = L.tahdet.filter(function (x) { return x.ka != null && x.n > 0; }).slice(0, 5);
    var ylla = null;
    (L.kysymykset || []).forEach(function (q) {
      if (ylla || !/yll[aä]tt/i.test(q.kysymys || "") || !q.yht) return;
      var top = q.rivit.slice().sort(function (a, b) { return b.n - a.n; })[0];
      if (top && top.n > 0) ylla = { nimi: String(top.nimi).replace(/^Lasi \d+ · /, ""), osuus: Math.round(100 * top.n / q.yht), kysymys: q.kysymys };
    });
    return { teema: t.nimi || "Tasting", mukana: K.mukana || 0, sij: sij, ylla: ylla };
  }

  /* ---------- Piirto ---------- */
  function teksti(c, s, x, y, koko, vari, reuna, varjo, tasaus, fontti) {
    c.font = fontti || ("400 " + koko + "px " + CAP);
    c.textAlign = tasaus || "center"; c.textBaseline = "alphabetic"; c.lineJoin = "round";
    c.lineWidth = Math.max(4, koko / 16);
    if (varjo) { c.strokeStyle = INK; c.fillStyle = INK; c.strokeText(s, x + varjo, y + varjo); c.fillText(s, x + varjo, y + varjo); }
    c.strokeStyle = reuna || INK; c.strokeText(s, x, y);
    c.fillStyle = vari; c.fillText(s, x, y);
  }
  function ylarivi(c, s, x, y, vari, tasaus) {
    c.font = "800 40px " + NUN; c.textAlign = tasaus || "center"; c.lineJoin = "round";
    var u = s.toUpperCase();
    if ("letterSpacing" in c) c.letterSpacing = "2.4px"; // 0,06em
    c.lineWidth = 8; c.strokeStyle = INK; c.fillStyle = INK; c.strokeText(u, x + 6, y + 6); c.fillText(u, x + 6, y + 6);
    c.strokeText(u, x, y); c.fillStyle = vari || VOI; c.fillText(u, x, y);
    if ("letterSpacing" in c) c.letterSpacing = "0px";
  }
  function sovita(c, s, max, koko, min, paino, perhe) {
    for (var k = koko; k >= min; k -= 2) { c.font = paino + " " + k + "px " + perhe; if (c.measureText(s).width <= max) return { s: s, k: k }; }
    c.font = paino + " " + min + "px " + perhe; var t = s;
    while (t.length > 3 && c.measureText(t + "…").width > max) t = t.slice(0, -1);
    return { s: t + "…", k: min };
  }
  function pallo(c, x, y, r, n, tausta) {
    c.fillStyle = INK; c.beginPath(); c.arc(x + 8, y + 8, r, 0, 2 * Math.PI); c.fill();
    c.fillStyle = tausta; c.beginPath(); c.arc(x, y, r, 0, 2 * Math.PI); c.fill();
    c.lineWidth = 4; c.strokeStyle = INK; c.stroke();
    c.font = "400 58px " + CAP; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = INK; c.fillText(String(n), x, y + 3);
    c.textBaseline = "alphabetic";
  }
  function pyorea(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function jalka(c, P, y) {
    c.font = "800 34px " + NUN; c.textAlign = "center"; c.fillStyle = "#ffffff";
    if ("letterSpacing" in c) c.letterSpacing = "2px";
    var f = sovita(c, (P.mukana + " maistajaa · " + P.teema).toUpperCase(), 940, 34, 24, 800, NUN);
    c.font = "800 " + f.k + "px " + NUN; c.fillText(f.s, W / 2, y);
    if ("letterSpacing" in c) c.letterSpacing = "0px";
  }

  function tuloskortti(cv, P) {
    var c = cv.getContext("2d"); c.fillStyle = G; c.fillRect(0, 0, W, H);
    ylarivi(c, "Porukka äänesti", W / 2, 150);
    teksti(c, "Illan voittaja", W / 2, 300, 132, VOI, INK, 10);
    var n = P.sij.length, rh = 150, y0 = 420 + (5 - n) * rh / 2;
    P.sij.forEach(function (x, i) {
      var y = y0 + i * rh;
      pallo(c, 84 + 52, y + 52, 52, i + 1, i === 0 ? VOI : PINTA);
      var f = sovita(c, x.nimi, 560, 42, 30, 800, NUN);
      c.font = "800 " + f.k + "px " + NUN; c.textAlign = "left"; c.fillStyle = "#ffffff"; c.fillText(f.s, 270, y + 40);
      c.fillStyle = "rgba(251,245,225,.28)"; pyorea(c, 270, y + 62, 560, 18, 9); c.fill();
      c.fillStyle = VOI; pyorea(c, 270, y + 62, Math.max(18, 560 * x.ka / 5), 18, 9); c.fill();
      teksti(c, desi(x.ka), W - 84, y + 80, 72, VOI, INK, 6, "right");
    });
    jalka(c, P, H - 96);
  }

  function voittajaKortti(cv, P) {
    var c = cv.getContext("2d"); c.fillStyle = B; c.fillRect(0, 0, W, H);
    var v = P.sij[0], y = P.ylla;
    // Nimi yhdelle riville, tai kahdelle, jos se ei mahdu vähintään 88 px:n koossa.
    function rivit(nimi) {
      for (var k = 112; k >= 88; k -= 4) { c.font = "400 " + k + "px " + CAP; if (c.measureText(nimi).width <= 900) return { r: [nimi], k: k }; }
      var sanat = nimi.split(" "), paras = null;
      for (var i = 1; i < sanat.length; i++) {
        var a = sanat.slice(0, i).join(" "), b = sanat.slice(i).join(" ");
        c.font = "400 100px " + CAP; var w = Math.max(c.measureText(a).width, c.measureText(b).width);
        if (!paras || w < paras.w) paras = { r: [a, b], w: w };
      }
      if (!paras) { var f = sovita(c, nimi, 900, 88, 56, 400, CAP); return { r: [f.s], k: f.k }; }
      for (var k2 = 104; k2 >= 56; k2 -= 4) { c.font = "400 " + k2 + "px " + CAP; if (Math.max(c.measureText(paras.r[0]).width, c.measureText(paras.r[1]).width) <= 900) return { r: paras.r, k: k2 }; }
      return { r: paras.r, k: 56 };
    }
    function korkeus(nimi) { var R = rivit(nimi); return 60 + R.r.length * R.k + 70; }
    function nosto(otsikko, nimi, syy, yy) {
      ylarivi(c, otsikko, W / 2, yy);
      var R = rivit(nimi), y2 = yy + 30;
      R.r.forEach(function (r) { y2 += R.k; teksti(c, r, W / 2, y2, R.k, VOI, INK, 10); });
      c.font = "700 38px " + NUN; c.textAlign = "center"; c.fillStyle = "#ffffff"; c.fillText(syy, W / 2, y2 + 66);
      return y2 + 66;
    }
    if (y) {
      var yht = korkeus(v.nimi) + 120 + korkeus(y.nimi), alku = Math.max(170, (H - 140 - yht) / 2 + 40);
      var loppu = nosto("Voittaja", v.nimi, "Keskiarvo " + desi(v.ka) + " / 5", alku);
      var vy = loppu + 64;
      c.fillStyle = INK; pyorea(c, W / 2 - 96, vy + 4, 200, 4, 2); c.fill(); c.fillStyle = VOI; pyorea(c, W / 2 - 100, vy, 200, 4, 2); c.fill();
      nosto("Yllättäjä", y.nimi, y.osuus + " % vastasi: " + y.kysymys.replace(/\?$/, "") + "?", vy + 110);
    } else {
      nosto("Voittaja", v.nimi, "Keskiarvo " + desi(v.ka) + " / 5", (H - korkeus(v.nimi)) / 2);
    }
    jalka(c, P, H - 96);
  }

  /* ---------- Kuvateksti ---------- */
  function kuvateksti(P) {
    var v = P.sij[0];
    var r = ["[Koukkuotsikko]", "",
      P.teema + ": " + P.mukana + " maistajaa ja " + P.sij.length + " viiniä. Porukan suosikiksi nousi " + v.nimi + " (keskiarvo " + desi(v.ka) + " / 5)." +
      (P.ylla ? " Eniten yllätti " + P.ylla.nimi + "." : ""), "",
      "[Mikä illasta jäi mieleen?]", "",
      "Viinitasting tuodaan teidän tiloihinne Tampereella ja koko Suomessa: viinitasting.com/laske", "",
      "#viinitasting #viinitastingtampere #viinivinkki"];
    return r.join("\n");
  }

  /* ---------- Osio ---------- */
  function html(t, K) {
    var P = poimi(t, K); data[t.id] = P;
    var h = '<section class="h-some"><h3>Somepostaus</h3>';
    if (!P.sij.length) return h + '<p class="h-ohje">Kuvat syntyvät, kun tähtiä on annettu.</p></section>';
    h += '<p class="h-ohje">Tulokset Instagram-kuviksi. Ilta-postauksen kanneksi rivistökuva viidestä pullosta, toiseksi tuloskortti. Julkaise 1–3 päivän sisällä tastingista. Tulokset ovat nimettömiä; yrityksen nimen voi mainita vain asiakkaan luvalla.</p>' +
      '<div class="h-some__kuvat">' +
      '<figure><canvas data-some="tulos" data-id="' + esc(t.id) + '" width="' + W + '" height="' + H + '"></canvas><figcaption>Tuloskortti</figcaption>' +
      '<button class="h-pieni" data-act="some-tallenna" data-id="' + esc(t.id) + '" data-k="tulos">Tallenna kuva</button></figure>' +
      '<figure><canvas data-some="voittaja" data-id="' + esc(t.id) + '" width="' + W + '" height="' + H + '"></canvas><figcaption>' + (P.ylla ? "Voittaja ja yllättäjä" : "Voittaja") + "</figcaption>" +
      '<button class="h-pieni" data-act="some-tallenna" data-id="' + esc(t.id) + '" data-k="voittaja">Tallenna kuva</button></figure></div>' +
      (P.ylla ? "" : '<p class="h-ohje">Yllättäjä-kortti tarvitsee loppukysymyksen "Mikä viini yllätti?". Lisää se seuraavaan settiin.</p>') +
      '<h5>Kuvatekstin luonnos</h5><textarea class="o-kentta h-some__teksti" id="some-teksti-' + esc(t.id) + '" rows="9">' + esc(kuvateksti(P)) + "</textarea>" +
      '<div class="h-rivi" style="margin-top:var(--vali-2)"><button class="h-pieni" data-act="some-kopioi" data-id="' + esc(t.id) + '">Kopioi kuvateksti</button>' +
      '<a class="h-pieni" style="display:inline-flex;align-items:center;text-decoration:none;color:inherit" href="' + VARASTO + '" target="_blank" rel="noopener">Avaa postausvarasto</a></div>' +
      '<p class="h-ohje" style="margin-top:var(--vali-2)">Lähetä Claudelle kuvat, tämä yhteenveto ja kolmen lauseen muistiinpano, niin muut postaukset tulevat postausvarastoon.</p></section>';
    return h;
  }

  function piirra(juuri) {
    var cs = (juuri || document).querySelectorAll("canvas[data-some]");
    if (!cs.length) return;
    var f = document.fonts && document.fonts.load ? Promise.all([document.fonts.load("400 100px Caprasimo"), document.fonts.load("800 40px Nunito"), document.fonts.load("700 38px Nunito")]).catch(function () {}) : Promise.resolve();
    f.then(function () {
      Array.prototype.forEach.call(cs, function (cv) {
        var P = data[cv.dataset.id]; if (!P || !P.sij.length) return;
        (cv.dataset.some === "tulos" ? tuloskortti : voittajaKortti)(cv, P);
      });
    });
  }

  function tallenna(id, k, ilmoita) {
    var cv = document.querySelector('canvas[data-some="' + k + '"][data-id="' + (window.CSS && CSS.escape ? CSS.escape(id) : id) + '"]');
    if (!cv) return;
    var nimi = "tasting-" + String(id).replace(/[^a-z0-9-]/gi, "") + "-" + k + ".png";
    cv.toBlob(function (blob) {
      if (!blob) { ilmoita("Kuvan teko epäonnistui"); return; }
      var file = null;
      try { file = new File([blob], nimi, { type: "image/png" }); } catch (e) {}
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file] }).catch(function () {});
        return;
      }
      var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nimi;
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      ilmoita("Kuva tallennettu");
    }, "image/png");
  }

  function kopioi(id, ilmoita) {
    var el = document.getElementById("some-teksti-" + id);
    var s = el ? el.value : (data[id] ? kuvateksti(data[id]) : "");
    (navigator.clipboard ? navigator.clipboard.writeText(s) : Promise.reject()).then(function () { ilmoita("Kuvateksti kopioitu"); }, function () { ilmoita("Kopiointi ei onnistunut"); });
  }

  window.VTSome = { html: html, piirra: piirra, tallenna: tallenna, kopioi: kopioi, poimi: poimi, kuvateksti: kuvateksti };
})();
