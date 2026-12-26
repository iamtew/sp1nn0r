(function () {
  // Gold dust on the landing and the app chrome. Pixi draws a page overlay.
  // The spinning block and every export read the Three.js canvas, so this
  // overlay never lands in a WebM, MP4, GIF, PNG, or the live frame.
  var GOLD = [0xf6e7b2, 0xe8c872, 0xd4af37, 0xfff6d8];

  function reducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function particleCount() {
    var area = Math.max(1, window.innerWidth * window.innerHeight);
    var n = Math.round(area / 18000);
    if (n < 28) n = 28;
    if (n > 90) n = 90;
    return n;
  }

  function makeSparkTexture(app) {
    try {
      var g = new PIXI.Graphics();
      g.star(16, 16, 4, 14, 5);
      g.fill({ color: 0xffffff, alpha: 1 });
      g.circle(16, 16, 2.2);
      g.fill({ color: 0xffffff, alpha: 1 });
      return app.renderer.generateTexture(g);
    } catch (err) {
      return PIXI.Texture.WHITE;
    }
  }

  function spawn(count, w, h, texture) {
    var bits = [];
    for (var i = 0; i < count; i++) {
      var star = i % 5 === 0;
      var sprite = new PIXI.Sprite(star ? texture : PIXI.Texture.WHITE);
      sprite.anchor.set(0.5);
      sprite.tint = GOLD[i % GOLD.length];
      sprite.blendMode = "add";
      var size = star ? 7 + (i % 5) : 1.4 + (i % 4) * 0.45;
      sprite.width = size;
      sprite.height = size;
      sprite.x = Math.random() * w;
      sprite.y = Math.random() * h;
      bits.push({
        sprite: sprite,
        star: star,
        size: size,
        vx: (Math.random() - 0.5) * 0.18,
        vy: -0.04 - Math.random() * 0.12,
        phase: Math.random() * Math.PI * 2,
        speed: 0.8 + Math.random() * 1.6,
        base: star ? 0.55 : 0.35
      });
    }
    return bits;
  }

  function clipFrameHole(canvas) {
    var frame = document.getElementById("frame");
    if (!frame) {
      canvas.style.clipPath = "";
      return;
    }
    var r = frame.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) {
      canvas.style.clipPath = "";
      return;
    }
    // evenodd hole: sparkle stays on chrome, not on the live preview.
    var x = r.left;
    var y = r.top;
    var x2 = r.right;
    var y2 = r.bottom;
    canvas.style.clipPath =
      "polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, " +
      x + "px " + y + "px, " +
      x + "px " + y2 + "px, " +
      x2 + "px " + y2 + "px, " +
      x2 + "px " + y + "px, " +
      x + "px " + y + "px)";
  }

  async function start() {
    if (!window.PIXI || !PIXI.Application) return;

    var canvas = document.createElement("canvas");
    canvas.id = "sparkle";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);

    var app = new PIXI.Application();
    try {
      await app.init({
        canvas: canvas,
        backgroundAlpha: 0,
        antialias: true,
        autoDensity: true,
        resolution: Math.min(window.devicePixelRatio || 1, 2),
        resizeTo: window
      });
    } catch (err) {
      // Sparkle is chrome. A failed Pixi init must not leave a dead canvas
      // or an unhandled rejection on the landing or the app.
      canvas.remove();
      return;
    }

    var texture = makeSparkTexture(app);
    var bits = [];

    function rebuild() {
      bits.forEach(function (bit) {
        bit.sprite.destroy();
      });
      bits = spawn(particleCount(), app.screen.width, app.screen.height, texture);
      bits.forEach(function (bit) {
        app.stage.addChild(bit.sprite);
      });
      clipFrameHole(canvas);
    }

    function paintStatic() {
      bits.forEach(function (bit) {
        bit.sprite.alpha = bit.base;
        bit.sprite.rotation = bit.star ? 0.4 : 0;
      });
      app.renderer.render(app.stage);
    }

    function tick() {
      var w = app.screen.width;
      var h = app.screen.height;
      var t = performance.now() / 1000;
      bits.forEach(function (bit) {
        bit.sprite.x += bit.vx;
        bit.sprite.y += bit.vy;
        if (bit.sprite.y < -12) bit.sprite.y = h + 12;
        if (bit.sprite.x < -12) bit.sprite.x = w + 12;
        if (bit.sprite.x > w + 12) bit.sprite.x = -12;
        var twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * bit.speed + bit.phase));
        bit.sprite.alpha = bit.base * twinkle;
        if (bit.star) bit.sprite.rotation += 0.004;
      });
      clipFrameHole(canvas);
    }

    function applyMotion() {
      // A second change event must not stack another tick on the ticker.
      app.ticker.remove(tick);
      if (reducedMotion()) {
        app.ticker.stop();
        paintStatic();
      } else {
        app.ticker.add(tick);
        app.ticker.start();
      }
    }

    rebuild();
    applyMotion();

    window.addEventListener("resize", function () {
      rebuild();
      if (reducedMotion()) paintStatic();
    });

    // Phone browser chrome can change the visual viewport without a window
    // resize. Keep the live-frame hole on the frame the Meat Bag sees.
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", function () {
        clipFrameHole(canvas);
      });
    }

    var frame = document.getElementById("frame");
    if (frame && window.ResizeObserver) {
      new ResizeObserver(function () {
        clipFrameHole(canvas);
      }).observe(frame);
    }

    var motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.addEventListener) {
      motionQuery.addEventListener("change", applyMotion);
    } else if (motionQuery.addListener) {
      motionQuery.addListener(applyMotion);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
