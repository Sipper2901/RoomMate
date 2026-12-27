import { demoPlanFor, demoHass, wire } from "./demo.js";
const v = document.querySelector("roommate-view"), $ = (i) => document.getElementById(i), W = { da: null, en: { tid: ["Time", "Night", "Evening", "Day"], vejr: ["Weather", "Snow", "Clear", "Rain", "Cloudy"], pynt: ["Decorations", "Christmas", "New Year", "Easter", "Halloween", "None"], note: "Demo home with made-up devices. Nothing here controls a real home." } };
let c;
v.canEdit = true; v.save = async () => {};
W.da = { note: $("note").textContent }; for (const i of ["tid", "vejr", "pynt"]) W.da[i] = [$(i).previousElementSibling.textContent, ...[...$(i).options].map((o) => o.textContent)];
const start = (lang) => {
  document.documentElement.lang = lang; $("note").textContent = W[lang].note;
  for (const i of ["tid", "vejr", "pynt"]) { $(i).previousElementSibling.textContent = W[lang][i][0]; [...$(i).options].forEach((o, k) => { o.textContent = W[lang][i][k + 1]; }); }
  c = wire(v, demoHass(lang)); const p = demoPlanFor(lang); p.season = $("pynt").value; v.plan = p; $("tid").onchange(); $("vejr").onchange();
};
$("lang").onchange = () => start($("lang").value);
$("tid").onchange = () => c.set("sun.sun", null, { nat: { elevation: -20, azimuth: 300 }, aften: { elevation: 3, azimuth: 285 }, dag: { elevation: 38, azimuth: 200 } }[$("tid").value]);
$("vejr").onchange = () => c.set("weather.hjem", $("vejr").value, { temperature: $("vejr").value === "snowy" ? -1 : 14 });
$("pynt").onchange = () => { v.plan.season = $("pynt").value; v.env(); v.sc?.touch(); };
$("lang").value = (navigator.language || "da").startsWith("da") ? "da" : "en"; start($("lang").value);
