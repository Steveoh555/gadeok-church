/* 2027 첫 화면: 자료(js/data.js)로 저절로 채워지는 부분. 모자이크·지도·소식·새벽기도는 js/site.js의 pageHome()이 채운다. */
document.addEventListener("DOMContentLoaded", function () {
  var D = window.SITE_DATA, C = D.config;
  function $(s) { return document.querySelector(s); }
  function hm(t, ap) { var p = t.split(":"), h = +p[0]; return (ap ? (h < 12 ? "오전 " : "오후 ") : "") + (h > 12 ? h - 12 : h) + ":" + p[1]; }
  function day(d) { return +d.slice(4, 6) + "월 " + +d.slice(6, 8) + "일"; }
  var svc = {}; C.services.forEach(function (s) { svc[s.name] = s; });

  ["주일 오전예배", "주일 오후예배", "수요기도회", "새벽기도회"].forEach(function (n) {
    var s = svc[n]; if (!s) return;
    var r = document.createElement("div"), a = document.createElement("dt"), b = document.createElement("dd");
    a.textContent = n.replace("주일 ", ""); b.textContent = hm(s.time);
    r.appendChild(a); r.appendChild(b); $("#svcList").appendChild(r);
  });
  document.querySelectorAll("[data-svc]").forEach(function (e) {
    var s = svc[e.getAttribute("data-svc")]; if (s) e.textContent = s.day + " " + hm(s.time, true) + " · " + s.note;
  });

  /* 이번 주 말씀: 가장 최근 주일 주보 */
  var w = D.weeks.filter(function (x) { return !x.special && x.week; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; })[0];
  var q = ((w.study && w.study.quote) || w.quote || C.slogan).trim();
  $("#wordRef").textContent = "이번 주 말씀 · " + (w.scripture || "").replace(/^(\D+?)\s*(\d)/, "$1 $2");
  $("#wordQuote").textContent = /[.!?]$/.test(q) ? q : q + ".";
  $("#wordDay").textContent = day(w.date) + (w.sundayTitle ? " " + w.sundayTitle.replace(/^\d{4}년\s*/, "") : " 주일") + (w.hymn ? " · 찬송 " + w.hymn : "");
  $("#wordBul").href = "bulletins.html?date=" + w.date;
  if (w.study || w.studyImage) $("#wordStudy").href = "study.html?date=" + w.date; else $("#wordStudy").hidden = true;
  /* 이번 주 영상이 아직 없으면(토요일에 주보만 올라온 때) 지난 오전예배로 잇는다 */
  var main = D.videos.filter(function (v) { return v.kind === "오전예배"; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; })[0];
  if (main) {
    var now = main.date === w.date;
    [["#wordVideo", now ? "설교 영상 보기" : "지난 주일 설교 보기"], ["#heroSermon", now ? "이번 주 설교 보기" : "지난 주일 설교 보기"]].forEach(function (x) {
      $(x[0]).href = "sermons.html?date=" + main.date; $(x[0]).textContent = x[1];
    });
  }
  $("#missionNum").textContent = (C.mission || "").split(" · ")[0].replace(/선교사$/, "선교사와 함께합니다");

  /* 얼굴들: 가장 최근 교회 앨범 4개. 앨범 대표사진 대신 첫 화면에 쓸 사진은 PICK에 적는다 */
  var PICK = { "20261223-a084bd": "0de3957fa8", "20261220-a084bd": "a3b960ec86", "20261201-fe9172": "4bb8eed607" };
  D.albums.filter(function (a) { return !a.dept && a.cover && a.photos.length > 2; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 4).forEach(function (a) {
    var l = document.createElement("a"), i = document.createElement("img"), s = document.createElement("span");
    l.href = "photos.html?album=" + a.id; i.src = PICK[a.id] ? "assets/photos/" + a.id + "/" + PICK[a.id] + ".webp" : a.cover; i.alt = ""; i.loading = "lazy"; s.textContent = a.title;
    l.appendChild(i); l.appendChild(s); $("#faces").appendChild(l);
  });

  var open = document.querySelectorAll("#mosaicHolder .mosaic-tile:not(.empty)");
  if (open.length) open[open.length - 1].classList.add("now");

  /* 위쪽 「이번 주 말씀」과 겹치므로 칸을 누르기 전에는 설명을 접어 둔다 */
  $("#weekDetail").classList.remove("show");

  /* 접혀 있던 지도는 펼칠 때 교회가 가운데 오게 */
  $("#mapBox").addEventListener("toggle", function () { var s = $("#missionScroll"); if (this.open) s.scrollLeft = (s.scrollWidth - s.clientWidth) / 2; });
});
