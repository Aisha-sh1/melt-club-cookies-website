// === SCROLL-LINKED ANİMASYON MOTORU ===
const container = document.getElementById("scrolly-container");

const elPlate = document.getElementById("layer-plate");
const elCookieBottom = document.getElementById("layer-cookie-bottom");
const elChoco = document.getElementById("layer-choco");
const elMeltedChoco = document.getElementById("layer-melted-choco");
const elMarsh = document.getElementById("layer-marshmallow");
const elMeltedMarsh = document.getElementById("layer-melted-marsh");
const elCookieTop = document.getElementById("layer-cookie-top");

// Sahne arka plan ve yazı renkleri
const themes = [
  { bg: "#F7F1E8", text: "#2B170F" }, // 0: Sahne 1
  { bg: "#3F2317", text: "#F7F1E8" }, // 1: Sahne 2
  { bg: "#9A5B2C", text: "#FFF8F0" }, // 2: Sahne 3
  { bg: "#EFE6D8", text: "#2B170F" }, // 3: Sahne 4
  { bg: "#2D1810", text: "#F7F1E8" }, // 4: Sahne 5
  { bg: "#F7F1E8", text: "#2B170F" }  // 5: Sahne 6
];

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function lerp(start, end, t) {
  return start + (end - start) * clamp(t, 0, 1);
}

function updateScrollAnimation() {
  const maxScroll = Math.max(1, container.offsetHeight - window.innerHeight);
  const currentScroll = clamp(window.scrollY, 0, maxScroll);
  const totalProgress = (currentScroll / maxScroll) * 5; // 0.0 -> 5.0

  // Tema rengi
  const activeIndex = Math.round(totalProgress);
  document.body.style.backgroundColor = themes[activeIndex].bg;
  document.body.style.color = themes[activeIndex].text;

  // Geçiş aralıkları
  const p1 = clamp(totalProgress - 0, 0, 1); // 1 -> 2: Çikolata iner
  const p2 = clamp(totalProgress - 1, 0, 1); // 2 -> 3: Marshmallow iner
  const p3 = clamp(totalProgress - 2, 0, 1); // 3 -> 4: Üst kurabiye iner
  const p4 = clamp(totalProgress - 3, 0, 1); // 4 -> 5: Bastırılır ve erir
  const p5 = clamp(totalProgress - 4, 0, 1); // 5 -> 6: Tabağa oturur (katmanlar görünür)

  // 1. ALT KURABİYE (En altta, tabağın üstünde)
  const bottomY = lerp(45, 72, p4) + lerp(0, -10, p5);
  const bottomScale = lerp(1, 1.02, p4) * lerp(1, 0.90, p5);
  elCookieBottom.style.transform = `translateY(${bottomY}px) scale(${bottomScale})`;

  // 2. KATI ÇİKOLATA (p1'de iner, p4'te erimiş olana dönüşür)
  const chocoY = lerp(-360, 8, p1) + lerp(0, 15, p4);
  const chocoRot = lerp(-12, 0, p1);
  const chocoOpacity = lerp(0, 1, p1 * 1.4) * (1 - p4);
  elChoco.style.opacity = chocoOpacity;
  elChoco.style.transform = `translateY(${chocoY}px) rotate(${chocoRot}deg) scale(${lerp(0.85, 1, p1)})`;

  // 3. ERİMİŞ ÇİKOLATA (Alt kurabiyenin üstünde net görünür)
  const meltedChocoOpacity = p4;
  const meltedChocoY = lerp(22, 26, p4) + lerp(0, -4, p5);
  const meltedChocoScale = lerp(0.85, 1.02, p4) * lerp(1, 0.92, p5);
  elMeltedChoco.style.opacity = meltedChocoOpacity;
  elMeltedChoco.style.transform = `translateY(${meltedChocoY}px) scale(${meltedChocoScale})`;

  // 4. SERT MARSHMALLOW (p2'de iner, p4'te erimiş olana dönüşür)
  const marshY = lerp(-380, -48, p2) + lerp(0, 16, p4);
  const marshOpacity = lerp(0, 1, p2 * 1.4) * (1 - p4);
  elMarsh.style.opacity = marshOpacity;
  elMarsh.style.transform = `translateY(${marshY}px) scale(${lerp(0.85, 1, p2)})`;

  // 5. ERİMİŞ MARSHMALLOW (Çikolata ile üst kurabiye arasında açıkta)
  const meltedMarshOpacity = p4;
  const meltedMarshY = lerp(-36, -24, p4) + lerp(0, -4, p5);
  const meltedMarshScaleX = lerp(0.85, 1.08, p4) * lerp(1, 0.94, p5);
  const meltedMarshScaleY = lerp(0.95, 0.86, p4) * lerp(1, 0.90, p5);
  elMeltedMarsh.style.opacity = meltedMarshOpacity;
  elMeltedMarsh.style.transform = `translateY(${meltedMarshY}px) scale(${meltedMarshScaleX}, ${meltedMarshScaleY})`;

  // 6. ÜST KURABİYE (Yeterince yukarıda kalır, alttaki katmanları kapatmaz)
  const topY = lerp(-420, -108, p3) + lerp(0, 22, p4) + lerp(0, -6, p5);
  const topOpacity = lerp(0, 1, p3 * 1.4);
  const topScale = lerp(0.9, 1, p3) * lerp(1, 1.02, p4) * lerp(1, 0.88, p5);
  elCookieTop.style.opacity = topOpacity;
  elCookieTop.style.transform = `translateY(${topY}px) scale(${topScale})`;

  // 7. FİNAL TABAK
  const plateY = lerp(180, 96, p5);
  const plateOpacity = p5;
  const plateScale = lerp(0.85, 1, p5);
  elPlate.style.opacity = plateOpacity;
  elPlate.style.transform = `translateY(${plateY}px) scale(${plateScale})`;
}

window.addEventListener("scroll", () => {
  requestAnimationFrame(updateScrollAnimation);
}, { passive: true });

window.addEventListener("resize", updateScrollAnimation);
updateScrollAnimation();