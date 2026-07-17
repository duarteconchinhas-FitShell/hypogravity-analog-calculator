// Hypogravity Analog Calculator
//
// Lower-body positive pressure (LBPP) treadmills (e.g. AlterG) offload a
// calibrated fraction of body weight through air pressure applied via a
// sealed chamber, giving a direct mechanical relationship between the
// device's %BWS (body-weight support) setting and the fraction of body
// weight the legs must support during stance (Cutuk et al. 2006, J Appl
// Physiol 101(3):771-777). This is used here as a first-order approximation
// to express %BWS settings as an "equivalent gravity" analog, useful for
// mapping AlterG sessions onto planetary/lunar gravity references in
// simulated hypogravity protocols.
//
// effective_g_fraction = 1 - (BWS% / 100)
// required_BWS% to simulate target g = (1 - target_g_fraction) * 100

const EARTH_G = 1.0;

const REFERENCE_BODIES = [
  { name: 'Moon', g: 0.166 },
  { name: 'Mars', g: 0.38 },
  { name: 'Mercury', g: 0.38 },
  { name: 'Venus', g: 0.904 },
  { name: 'Titan', g: 0.14 },
];

function gFractionFromBws(bwsPercent) {
  return 1 - bwsPercent / 100;
}

function bwsFromGFraction(gFraction) {
  return (1 - gFraction) * 100;
}

function bodyLabelForG(gFraction) {
  let closest = null;
  let minDiff = Infinity;
  for (const body of REFERENCE_BODIES) {
    const diff = Math.abs(body.g - gFraction);
    if (diff < minDiff) {
      minDiff = diff;
      closest = body;
    }
  }
  return closest && minDiff < 0.05 ? closest.name : null;
}

function renderResult1() {
  const bw = Number(document.getElementById('bw1').value);
  const bws = Number(document.getElementById('bws1').value);
  const gFraction = gFractionFromBws(bws);
  const effectiveWeight = bw * gFraction;
  const label = bodyLabelForG(gFraction);

  document.getElementById('result1').innerHTML = `
    <div class="stat"><span>Simulated gravity</span><strong>${gFraction.toFixed(3)} g</strong></div>
    <div class="stat"><span>Effective leg-support weight</span><strong>${effectiveWeight.toFixed(1)} kg</strong></div>
    <div class="stat"><span>Closest analog</span><strong>${label || '—'}</strong></div>
  `;
}

function renderResult2() {
  const targetSelect = document.getElementById('target');
  const customWrap = document.getElementById('customWrap');
  let gFraction;
  if (targetSelect.value === 'custom') {
    customWrap.style.display = 'flex';
    gFraction = Number(document.getElementById('customG').value);
  } else {
    customWrap.style.display = 'none';
    gFraction = Number(targetSelect.value);
  }
  const bws = bwsFromGFraction(gFraction);
  document.getElementById('result2').innerHTML = `
    <div class="stat"><span>Target gravity</span><strong>${gFraction.toFixed(3)} g</strong></div>
    <div class="stat"><span>Required %BWS</span><strong>${bws.toFixed(1)}%</strong></div>
  `;
}

function renderReferenceTable() {
  const tbody = document.getElementById('refTable');
  tbody.innerHTML = '';
  REFERENCE_BODIES.forEach((body) => {
    const bws = bwsFromGFraction(body.g);
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${body.name}</td><td>${body.g.toFixed(3)}</td><td>${bws.toFixed(1)}%</td>`;
    tbody.appendChild(tr);
  });
}

document.getElementById('bw1').addEventListener('input', renderResult1);
document.getElementById('bws1').addEventListener('input', renderResult1);
document.getElementById('target').addEventListener('change', renderResult2);
document.getElementById('customG').addEventListener('input', renderResult2);

renderResult1();
renderResult2();
renderReferenceTable();
