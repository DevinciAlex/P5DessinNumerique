// COURBES - variante originale
// style: segments alternés, forme spiro + respiration
// ----------------------------------------------------
let DESSIN = 84;

// ----------------------------------------------------
let NP = 480,
  PI = Math.PI;

// Plus de points = plus fin
let N = 5200;

// Paramètres de forme (change-les pour explorer)
let R = NP * 0.22;     // grand rayon
let r = NP * 0.095;    // petit rayon
let d = NP * 0.18;     // distance du point (spiro)

// “Respiration” et ondulations
let BREATH = 0.24;     // amplitude enveloppe
let W1 = 7.0;          // fréquence respiration
let W2 = 3.0;          // ondulation secondaire
let TWIST = 0.75;      // torsion globale

// ----------------------------------------------------
function setup() {
  INIT2(720);
  background_(255);
  noFill_();

  let verts = [];

  for (let i = 0; i < N; i++) {
    // paramètre t (plusieurs tours)
    let t = (2 * PI * i) / N;
    t *= 22; // nombre de boucles globales (essaie 12, 18, 30...)

    // Enveloppe qui fait varier doucement le rayon
    let env = 1 + BREATH * (0.5 + 0.5 * cos(W1 * t));

    // Hypotrochoïde (spirographe intérieur)
    // x = (R-r)cos(t) + d cos((R-r)/r * t)
    // y = (R-r)sin(t) - d sin((R-r)/r * t)
    let k = (R - r) / r;

    // Petite ondulation pour rendre la forme moins “mathématique”
    let wob = 1 + 0.045 * sin(W2 * t) + 0.03 * cos((W2 + 1.7) * t);

    // Torsion (tourne légèrement l’ensemble au fil du tracé)
    let ang = TWIST * t;

    let x0 = (R - r) * cos(t) + d * cos(k * t);
    let y0 = (R - r) * sin(t) - d * sin(k * t);

    // Application enveloppe + wobble
    x0 *= env * wob;
    y0 *= env * wob;

    // Rotation progressive (twist)
    let xr = x0 * cos(ang) - y0 * sin(ang);
    let yr = x0 * sin(ang) + y0 * cos(ang);

    // Placement (et petit étirement vertical comme ton sketch)
    let X = int(NP * 0.5 + xr);
    let Y = int(1.25 * (NP * 0.5 + yr));

    verts.push({ x: X, y: Y });
  }

  // Couleurs alternées
  let colorEven = [220, 20, 60];
  let colorOdd = [30, 144, 255];

  strokeWeight(1);

  // Segments alternés (comme ton style)
  beginShape_();
  for (let i = 1; i < verts.length; i++) {
    if (i % 2 == 0) stroke_(colorEven);
    else stroke_(colorOdd);

    vertex_(verts[i - 1].x, verts[i - 1].y);
    vertex_(verts[i].x, verts[i].y);

    endShape_();
    beginShape_();
  }
  endShape_();
}
