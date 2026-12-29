// The page works from the static SVG. This adds the switches, clickable
// corners, and one turn on load: the cube starts at the logo's isometric
// angle, where two corners overlap, and turns until all eight show.
(function () {
  var svg = document.querySelector('.cube');
  var boxes = Array.from(document.querySelectorAll('.switches input'));
  var readout = document.querySelector('.readout');
  var corners = Array.from(svg.querySelectorAll('.corner'));
  var edges = Array.from(svg.querySelectorAll('.edges g'));
  var layer = svg.querySelector('.edges');
  var rad = Math.PI / 180;

  function project(v, yaw, pitch) {
    var x = v & 1 ? 1 : -1, y = v & 4 ? 1 : -1, z = v & 2 ? 1 : -1;
    var X = x * Math.cos(yaw) + z * Math.sin(yaw);
    var Z = z * Math.cos(yaw) - x * Math.sin(yaw);
    return {
      x: 300 + 150 * X,
      y: 300 - 150 * (y * Math.cos(pitch) + Z * Math.sin(pitch)),
      depth: Z * Math.cos(pitch) - y * Math.sin(pitch)
    };
  }

  function draw(yaw, pitch) {
    var p = corners.map(function (_, v) { return project(v, yaw * rad, pitch * rad); });
    function depth(e) { return p[e.dataset.a].depth + p[e.dataset.b].depth; }
    edges.sort(function (a, b) { return depth(b) - depth(a); });
    edges.forEach(function (e) {
      var a = p[e.dataset.a], b = p[e.dataset.b];
      e.querySelectorAll('line').forEach(function (l) {
        l.setAttribute('x1', a.x); l.setAttribute('y1', a.y);
        l.setAttribute('x2', b.x); l.setAttribute('y2', b.y);
      });
      layer.appendChild(e);
    });
    corners.forEach(function (c, v) {
      c.setAttribute('transform', 'translate(' + p[v].x + ' ' + p[v].y + ')');
    });
  }

  function update() {
    var on = boxes.filter(function (b) { return b.checked; }).map(function (b) { return +b.value; });
    var total = on.reduce(function (a, b) { return a + b; }, 0);
    corners.forEach(function (c, v) { c.classList.toggle('is-on', v === total); });
    readout.textContent = on.length > 1 ? on.join(' + ') + ' is corner ' + total
      : on.length ? 'Just ' + total + ' is corner ' + total : 'None of them is corner 0';
  }

  boxes.forEach(function (b) { b.addEventListener('change', update); });
  corners.forEach(function (c, v) {
    c.addEventListener('click', function () {
      boxes.forEach(function (b) { b.checked = !!(v & +b.value); });
      update();
    });
  });
  update();

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var start;
  requestAnimationFrame(function step(now) {
    start = start || now;
    var t = Math.min((now - start) / 1400, 1);
    var k = 1 - Math.pow(1 - t, 4);
    draw(45 - 17 * k, 35.264 - 11.264 * k);
    if (t < 1) requestAnimationFrame(step);
  });
})();
