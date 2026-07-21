<h1>iLoveScan — QR Code Generator</h1>

<p>
  <strong>iLoveScan</strong> is a browser-based QR code generator that lets you create beautiful, scannable QR codes with custom styles, colors, logos, and instant PNG, SVG, and PDF export — fully client-side, no backend required.
</p>

<h2>Features</h2>
<ul>
  <li>Standalone <code>qr-generator.html</code> page, no build step.</li>
  <li>Powered by <code>qr-code-styling</code> v1.6.0 for styled QR codes.</li>
  <li>Uses <code>jsPDF</code> v2.5.1 for A4 PDF export in the browser.</li>
  <li>Custom URL input with template presets (e.g. different card layouts).</li>
  <li>Multiple QR dot styles (square, dot, rounded, classy, etc.).</li>
  <li>Color controls for dots, background, and corner eyes.</li>
  <li>Corner eye (finder) style options for squares and dots.</li>
  <li>Logo upload with size and margin sliders.</li>
  <li>Advanced settings for size, margin (quiet zone), and ECC level.</li>
  <li>Scannability indicator and ECC warning when using logos.</li>
  <li>Download as PNG, SVG, or PDF with a centered QR and title.</li>
  <li>Settings saved in <code>localStorage</code> with reset to defaults.</li>
</ul>

<h2>Tech Stack</h2>
<ul>
  <li>Plain HTML + JavaScript only.</li>
  <li><code>qr-code-styling</code> v1.6.0 (CDN).</li>
  <li><code>jsPDF</code> v2.5.1 (CDN).</li>
  <li>No backend, no frameworks, no build tools.</li>
</ul>

<h2>Getting Started</h2>
<ol>
  <li>Clone this repository.</li>
  <li>Open <code>qr-generator.html</code> in your browser.</li>
  <li>Choose a template or enter your custom URL.</li>
  <li>Adjust style, colors, corners, and logo as needed.</li>
  <li>Click PNG, SVG, or PDF to export your QR code.</li>
</ol>

<h2>Key Sections</h2>
<ul>
  <li><strong>Card URL</strong> — select a preset or enter a custom URL.</li>
  <li><strong>Dot Style</strong> — switch between different QR dot patterns.</li>
  <li><strong>Colors</strong> — set foreground, background, and eye colors.</li>
  <li><strong>Corner Eye Design</strong> — customize square and dot styles.</li>
  <li><strong>Logo</strong> — upload a logo with size and margin controls.</li>
  <li><strong>Advanced</strong> — size, margin, and ECC (L/M/Q/H, H by default).</li>
  <li><strong>Download</strong> — export QR as PNG, SVG, or A4 PDF.</li>
  <li><strong>Save / Reset</strong> — persist settings via <code>localStorage</code>.</li>
</ul>

<h2>Why iLoveScan?</h2>
<p>
  iLoveScan focuses on a smooth, single-file workflow: drop it into any project, open in a browser, and you instantly get a full-featured QR code designer with no extra setup.
</p>

<h2>License</h2>
<p>
  This project is open source. See the repository for licensing details.
</p>
