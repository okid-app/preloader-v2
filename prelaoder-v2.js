<script>
// Create the overlay container
const overlay = document.createElement('div');
overlay.id = 'loader';
overlay.style.cssText = `
    display: flex;
    justify-content: center;
    align-items: center;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(255, 255, 255, 0.7);
    z-index: 9999;
    transition: opacity 0.3s ease; /* effet fade */
`;

// Inject inline SVG
overlay.innerHTML = `
<svg id="okidLoader" viewBox="0 0 300 150" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet"
     style="width:80vw; max-width:400px; min-width:200px; height:auto;">
  <style>
    .okid { font-family: 'Inter', sans-serif; font-weight: 800; letter-spacing: -0.5; }
    .dot { font-family: 'Times New Roman', serif; font-weight: 800; }
  </style>

  <!-- Groupe logo centré -->
  <g text-anchor="middle">
    <text x="150" y="50" class="okid" font-size="21" fill="#000000">OKID</text>
    <text x="180" y="50" class="dot" font-size="30" fill="#722BFF">.</text>
  </g>

  <!-- Barre de fond gris -->
  <rect x="60" y="70" rx="4" ry="4" width="180" height="8" fill="#F2F1F3"/>

  <!-- Barre violette animée -->
  <rect x="60" y="70" rx="4" ry="4" width="0" height="8" fill="#722BFF">
    <animate attributeName="width" from="0" to="180" dur="3s" repeatCount="1"
             begin="0s" fill="freeze"
             keySplines="0.42 0 0.58 1" calcMode="spline"/>
  </rect>
</svg>
`;

// Append overlay to body
document.body.appendChild(overlay);

// Function to hide overlay (avec fade-out)
function hideOverlay() {
    overlay.style.opacity = '0';
    setTimeout(() => overlay.remove(), 300); // supprime du DOM après fade
}

// Hide after DOM ready
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(hideOverlay, 500); // ajuste le timing selon ton vrai temps de load
});

// Fallback: hide on full window load
window.addEventListener('load', hideOverlay);
</script>
