// EDIT YOUR CONTACT DETAILS HERE
const CONTACT = { phone: "+977 9747632404", email: "patelsushant093@gmail.com", location: "ALEX TECH SOLUTIONS" };
const $ = id => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
$("cPhone").textContent = CONTACT.phone || "Add your phone number";
$("cEmail").textContent = CONTACT.email || "Add your email";
$("cPlace").textContent = CONTACT.location || "Add your location";
$("year").textContent = new Date().getFullYear();
const menu = document.querySelector(".menu"), links = $("links");
const setMenu = open => { links.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); };
menu.onclick = () => setMenu(!links.classList.contains("open"));
links.onclick = () => setMenu(false);
const words = ["fixes slow laptops", "replaces broken screens", "upgrades to SSD", "removes viruses"];
if (!calm) {
  let w = 0, n = words[0].length, del = true;
  (function type() {
    n += del ? -1 : 1;
    $("typed").textContent = words[w].slice(0, n);
    let wait = del ? 35 : 70;
    if (!del && n === words[w].length) { del = true; wait = 1800; }
    else if (del && n === 0) { del = false; w = (w + 1) % words.length; wait = 250; }
    setTimeout(type, wait);
  })();
}
document.documentElement.classList.add("js");
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); }
}), { threshold: 0.15 });
document.querySelectorAll(".reveal, #steps").forEach(el => io.observe(el));
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.querySelectorAll("a").forEach(a =>
    a.classList.toggle("active", a.hash === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section").forEach(s => spy.observe(s));
const laptop = $("laptop"), lid = laptop.querySelector(".lid");
if (!calm) {
  lid.addEventListener("animationend", e => { if (e.target === lid) lid.style.animation = "none"; });
  laptop.addEventListener("pointermove", e => {
    const r = laptop.getBoundingClientRect();
    lid.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 12 + "deg");
    lid.style.setProperty("--rx", -((e.clientY - r.top) / r.height - .5) * 8 + "deg");
  });
  laptop.addEventListener("pointerleave", () => { lid.style.setProperty("--rx", "0deg"); lid.style.setProperty("--ry", "0deg"); });
}
const problems = {
  slow: ["Slow laptop", ["Hard drive health and free space", "Memory use and startup programs", "Malware and overheating"], "An SSD upgrade often helps an older laptop the most."],
  power: ["No power", ["Charger output and charging port", "Battery and power button", "Motherboard power circuit"], "Do not keep forcing it on after a liquid spill. Unplug it and bring it in."],
  heat: ["Heat and fan noise", ["Dust in the fan and vents", "Thermal paste condition", "Programs overloading the processor"], "Use it on a hard, flat surface so air can flow."],
  screen: ["Screen problem", ["Picture on an external monitor", "Display cable near the hinge", "The panel itself"], "Note your exact model so the right panel can be found."],
  battery: ["Battery drain", ["Battery health report", "Background programs", "Charger and power settings"], "A swollen battery is unsafe. Stop using and charging the laptop."]
};
const scan = document.querySelector(".scan");
function show(key) {
  const [title, list, tip] = problems[key];
  $("rTitle").textContent = title;
  $("rList").replaceChildren(...list.map(t => Object.assign(document.createElement("li"), { textContent: t })));
  $("rTip").textContent = tip;
  scan.classList.remove("go"); void scan.offsetWidth; scan.classList.add("go");
}
const buttons = document.querySelectorAll(".symptoms button");
buttons.forEach(b => b.onclick = () => { buttons.forEach(x => x.setAttribute("aria-pressed", x === b)); show(b.dataset.k); });
show("slow");
$("form").addEventListener("submit", e => {
  e.preventDefault();
  const text = `Hello Sushant, I am ${$("name").value}.\nLaptop: ${$("model").value || "not sure"}\nProblem: ${$("msg").value}`;
  $("preview").textContent = text;
  const digits = CONTACT.phone.replace(/\D/g, "");
  $("wa").hidden = !digits;
  $("wa").href = `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
  $("mail").hidden = !CONTACT.email;
  $("mail").href = `mailto:${CONTACT.email}?subject=Laptop%20repair&body=${encodeURIComponent(text)}`;
  $("ready").hidden = false;
  $("copy").textContent = "Copy message";
});
$("copy").onclick = () => navigator.clipboard.writeText($("preview").textContent).then(() => $("copy").textContent = "Copied").catch(() => $("copy").textContent = "Select the text above to copy");
const cv = $("circuit"), cx = cv.getContext("2d");
let W, H, traces;
function size() {
  const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1;
  W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
  traces = Array.from({ length: Math.round(W / 110) }, (_, i) => {
    const x = Math.random() * W, y = Math.random() * H, a = 40 + Math.random() * 90, s = i % 2 ? 1 : -1;
    return { p: [[x, y], [x + a, y], [x + a + 36, y + 36 * s], [x + a * 2 + 36, y + 36 * s]], t: Math.random() };
  });
  draw(0);
}
function draw(dt) {
  cx.clearRect(0, 0, W, H);
  traces.forEach(tr => {
    cx.strokeStyle = "rgba(47,107,255,.35)"; cx.lineWidth = 1.5; cx.beginPath();
    tr.p.forEach(([x, y], i) => i ? cx.lineTo(x, y) : cx.moveTo(x, y)); cx.stroke();
    tr.t = (tr.t + dt * .00015) % 1;
    const s = tr.t * 3, i = Math.floor(s), f = s - i, [a, b] = [tr.p[i], tr.p[i + 1]];
    cx.fillStyle = "#ff2d43"; cx.beginPath();
    cx.arc(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, 2.5, 0, 7); cx.fill();
  });
}
size();
addEventListener("resize", size);
if (!calm) { let last = 0; requestAnimationFrame(function loop(now) { draw(Math.min(now - last, 50)); last = now; requestAnimationFrame(loop); }); }
