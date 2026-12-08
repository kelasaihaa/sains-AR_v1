/**
 * Enjin 3D Bersepadu 6 Topik Sains Kejuruteraan (DBS10072) — Edisi Penerbitan Realistik PBR
 * Mengawal pembinaan model 3D bertekstur studio, fizik masa nyata, papan kanta/graf kaca fros,
 * dan animasi sifar-rebuild GPU (object3D) bagi kedua-dua Mod Kamera AR & Mod Simulasi 3D.
 */
(function () {
  const TOPICS = {
    1: {
      id: 1,
      markerId: 1,
      shortMs: "Topik 1: Mikrometer",
      shortEn: "Topic 1: Micrometer",
      titleMs: "Tolok Skru Mikrometer (Kejituan 0.01 mm)",
      titleEn: "Micrometer Screw Gauge (0.01 mm)",
      descMs: "Putar bidal untuk mengapit rod ujian, perhatikan bahagian mikrometer & baca Skala Utama + Skala Bidal pada kanta zum.",
      descEn: "Rotate the thimble to clamp the test rod, inspect labeled parts & read Main + Thimble scales on the zoom gauge.",
      actionMs: "🔩 Putar Bidal & Apit",
      actionEn: "🔩 Turn Thimble & Clamp",
      activeMs: "🔓 Buka Rahang (Asal)",
      activeEn: "🔓 Open Spindle (Reset)",
      presets: [
        { labelMs: "Contoh Buku: 4.78 mm", labelEn: "Book Ex: 4.78 mm", val: 4.78, zeroErr: 0.00 },
        { labelMs: "Ralat Sifar −0.02 (3.56)", labelEn: "Zero Err −0.02 (3.56)", val: 3.56, zeroErr: -0.02 }
      ],
      slider: { min: 0.5, max: 10.0, step: 0.01, val: 4.78, lblMs: "Bukaan / Tebal Objek (mm):", lblEn: "Specimen Thickness (mm):" },
      formulaNoteMs: "Bacaan Sebenar = (Skala Utama + Skala Bidal) − Ralat Sifar",
      formulaNoteEn: "Actual Reading = (Main Scale + Thimble Scale) − Zero Error"
    },
    2: {
      id: 2,
      markerId: 2,
      shortMs: "Topik 2: Brek SUVAT",
      shortEn: "Topic 2: SUVAT Braking",
      titleMs: "Gerakan Linear: Jarak Membrek Kereta (Contoh 2.2)",
      titleEn: "Linear Motion: Car Braking Distance (Example 2.2)",
      descMs: "Kereta memecut masuk dan membrek seragam (a = −5.0 m/s²) sehingga berhenti sepenuhnya (v = 0).",
      descEn: "Car decelerates uniformly (a = −5.0 m/s²) until coming to a complete halt (v = 0).",
      actionMs: "🛑 Mula Memecut & Brek",
      actionEn: "🛑 Start & Apply Brakes",
      activeMs: "🔄 Ulang Semula Trek",
      activeEn: "🔄 Reset Track",
      presets: [
        { labelMs: "Contoh 2.2 (25 m/s)", labelEn: "Ex 2.2 (25 m/s)", val: 25, decel: 5.0 },
        { labelMs: "Laju Tinggi (35 m/s)", labelEn: "High Speed (35 m/s)", val: 35, decel: 5.0 }
      ],
      slider: { min: 10, max: 35, step: 1, val: 25, lblMs: "Halaju Awal u (m/s):", lblEn: "Initial Velocity u (m/s):" },
      formulaNoteMs: "v² = u² + 2as ⇒ s = u² / (2|a|). Halaju berganda = jarak brek 4× ganda!",
      formulaNoteEn: "v² = u² + 2as ⇒ s = u² / (2|a|). Doubling speed quadruples braking distance!"
    },
    3: {
      id: 3,
      markerId: 3,
      shortMs: "Topik 3: Lif Newton",
      shortEn: "Topic 3: Newton Lift",
      titleMs: "Lif & Daya Tindak Balas Normal R (Contoh 3.2)",
      titleEn: "Elevator & Normal Reaction Force R (Example 3.2)",
      descMs: "Bandingkan bacaan penimbang digital (R) dengan berat sebenar (W = mg) semasa lif memecut naik atau turun.",
      descEn: "Compare digital scale reading (R) against true weight (W = mg) as the elevator accelerates up or down.",
      actionMs: "⬆️ Pecut Lif Mengikut a",
      actionEn: "⬆️ Accelerate Elevator",
      activeMs: "⏸️ Hentikan Lif (Pegun)",
      activeEn: "⏸️ Stop Elevator (Rest)",
      presets: [
        { labelMs: "Naik +2.0 (Contoh 3.2)", labelEn: "Up +2.0 (Ex 3.2)", val: 2.0, mass: 60 },
        { labelMs: "Turun −2.0 m/s²", labelEn: "Down −2.0 m/s²", val: -2.0, mass: 60 }
      ],
      slider: { min: -4.0, max: 4.0, step: 0.5, val: 2.0, lblMs: "Pecutan Lif a (m/s²):", lblEn: "Lift Accel a (m/s²):" },
      formulaNoteMs: "Naik memecut: R = m(g + a) > W  |  Turun memecut: R = m(g − a) < W",
      formulaNoteEn: "Accelerating up: R = m(g + a) > W  |  Accelerating down: R = m(g − a) < W"
    },
    4: {
      id: 4,
      markerId: 4,
      shortMs: "Topik 4: Roller Coaster",
      shortEn: "Topic 4: Roller Coaster",
      titleMs: "Keabadian Tenaga: Roller Coaster (Contoh 4.4)",
      titleEn: "Energy Conservation: Roller Coaster (Example 4.4)",
      descMs: "Perhatikan pertukaran langsung antara Tenaga Keupayaan Graviti (Ep) dan Tenaga Kinetik (Ek) sepanjang trek.",
      descEn: "Observe real-time conversion between Gravitational Potential Energy (Ep) and Kinetic Energy (Ek).",
      actionMs: "🎢 Lancarkan Gerabak",
      actionEn: "🎢 Launch Coaster Cart",
      activeMs: "⏸️ Jeda / Ulang Trek",
      activeEn: "⏸️ Pause / Reset Cart",
      presets: [
        { labelMs: "Contoh 4.4 (h=20 m)", labelEn: "Ex 4.4 (h=20 m)", val: 20, friction: 0.0 },
        { labelMs: "Dengan Geseran 18%", labelEn: "With 18% Friction", val: 20, friction: 0.18 }
      ],
      slider: { min: 10, max: 30, step: 1, val: 20, lblMs: "Ketinggian Puncak h (m):", lblEn: "Peak Height h (m):" },
      formulaNoteMs: "mgh = ½mv² ⇒ v_maks = √(2gh). Contoh buku 4.4: h = 20 m → v_maks = 19.81 m/s.",
      formulaNoteEn: "mgh = ½mv² ⇒ v_max = √(2gh). Book Example 4.4: h = 20 m → v_max = 19.81 m/s."
    },
    5: {
      id: 5,
      markerId: 5,
      shortMs: "Topik 5: Jek Hidraulik",
      shortEn: "Topic 5: Hydraulic Jack",
      titleMs: "Prinsip Pascal: Jek Hidraulik Bengkel (Contoh 5.4 & 5.5)",
      titleEn: "Pascal's Principle: Hydraulic Jack (Examples 5.4 & 5.5)",
      descMs: "Tekan omboh kecil A₁ untuk memindahkan tekanan seragam melalui minyak dan mengangkat beban kereta F₂.",
      descEn: "Press small piston A₁ to transmit uniform fluid pressure and lift heavy car load F₂.",
      actionMs: "⬇️ Tekan Omboh Kecil (d₁)",
      activeMs: "⬆️ Lepaskan Omboh (Asal)",
      actionEn: "⬇️ Press Small Piston (d₁)",
      activeEn: "⬆️ Release Piston (Reset)",
      presets: [
        { labelMs: "Contoh 5.4 (F₁=600N)", labelEn: "Ex 5.4 (F₁=600N)", val: 600, A1: 0.02, A2: 0.50, gain: 25, d1: 25 },
        { labelMs: "Contoh 5.5 (D=2:10cm)", labelEn: "Ex 5.5 (D=2:10cm)", val: 80, A1: 0.000314, A2: 0.00785, gain: 25, d1: 25 }
      ],
      slider: { min: 100, max: 1000, step: 20, val: 600, lblMs: "Daya Input F₁ (N):", lblEn: "Input Force F₁ (N):" },
      formulaNoteMs: "P₁ = P₂ ⇒ F₁/A₁ = F₂/A₂  |  A₁ × d₁ = A₂ × d₂",
      formulaNoteEn: "P₁ = P₂ ⇒ F₁/A₁ = F₂/A₂  |  A₁ × d₁ = A₂ × d₂"
    },
    6: {
      id: 6,
      markerId: 6,
      shortMs: "Topik 6: Haba & Suhu",
      shortEn: "Topic 6: Heat & Temp",
      titleMs: "Kalorimetri: Pemindahan Haba & Keseimbangan Terma (Contoh 6.3)",
      titleEn: "Calorimetry: Heat Transfer & Thermal Equilibrium (Example 6.3)",
      descMs: "Rendam blok kuprum panas (150 °C, 0.5 kg) ke dalam 1.0 kg air sejuk (25 °C) dan saksikan pemindahan haba hingga suhu seimbang.",
      descEn: "Submerge a hot copper block (150 °C, 0.5 kg) into 1.0 kg of cool water (25 °C) and watch heat transfer to equilibrium.",
      actionMs: "🔥 Rendam Blok Panas",
      actionEn: "🔥 Submerge Hot Block",
      activeMs: "🔄 Angkat & Panaskan Semula",
      activeEn: "🔄 Lift & Reheat Block",
      presets: [
        { labelMs: "Kuprum 150 °C (Contoh 6.3)", labelEn: "Copper 150 °C (Ex 6.3)", val: 150, cMetal: 390 },
        { labelMs: "Ujian: Kuprum 300 °C", labelEn: "Test: Copper 300 °C", val: 300, cMetal: 390 }
      ],
      slider: { min: 50, max: 350, step: 10, val: 150, lblMs: "Suhu Awal Blok T_b (°C):", lblEn: "Block Temp T_b (°C):" },
      formulaNoteMs: "Q_hilang = Q_serap ⇒ m_b c_b (T_b − T_f) = m_w c_w (T_f − T_w)",
      formulaNoteEn: "Q_lost = Q_gained ⇒ m_b c_b (T_b − T_f) = m_w c_w (T_f − T_w)"
    }
  };

  window.PhysicsLab = {
    TOPICS: TOPICS,
    topicId: 5,
    lang: "ms",
    presetIdx: 0,
    sliderVal: 600,
    isActive: false,
    progress: 0,
    animTime: 0,
    containerEl: null,
    particles: [],
    _running: false,
    _studioEnvTex: null,
    _pipeReady: false,
    _quality: { shadows: true },

    loadTopic: function (id, containerEl) {
      id = Number(id);
      if (!TOPICS[id]) id = 5;
      this.topicId = id;
      if (containerEl) this.containerEl = containerEl;
      this.presetIdx = 0;
      this.isActive = false;
      this.progress = 0;
      this.animTime = 0;
      this.sliderVal = TOPICS[id].presets[0].val;
      this.particles = [];

      if (this.containerEl) {
        this._buildGeometry(id, this.containerEl);
      }
      this.updateAll();
      this.startLoop();
    },

    setLanguage: function (lang) {
      this.lang = lang;
      this.updateAll();
    },

    setPreset: function (idx) {
      const t = TOPICS[this.topicId];
      if (!t.presets[idx]) return;
      this.presetIdx = idx;
      this.sliderVal = t.presets[idx].val;
      this.isActive = false;
      this.progress = 0;
      this.animTime = 0;
      this.updateAll();
    },

    setSlider: function (val) {
      this.sliderVal = Number(val);
      this.updateAll();
    },

    toggleAction: function () {
      this.isActive = !this.isActive;
      if (!this.isActive && (this.topicId === 2 || this.topicId === 4)) {
        this.animTime = 0;
        this.progress = 0;
      }
      if (!this.isActive && this._t4) this._t4.sPos = 0;
      this.updateAll();
      return this.isActive;
    },

    reset: function () {
      this.presetIdx = 0;
      this.sliderVal = TOPICS[this.topicId].presets[0].val;
      this.isActive = false;
      this.progress = 0;
      this.animTime = 0;
      this.updateAll();
    },

    getTopicMeta: function () {
      return TOPICS[this.topicId];
    },

    computeState: function () {
      const id = this.topicId;
      const t = TOPICS[id];
      const pr = t.presets[this.presetIdx];
      const v = this.sliderVal;

      if (id === 1) {
        const zeroErr = pr.zeroErr || 0;
        const measured = v;
        const actual = measured - zeroErr;
        const mainMm = Math.floor(measured * 2 + 1e-6) / 2;
        const thimbleMm = +Math.max(0, measured - mainMm).toFixed(2);
        const thimbleDiv = Math.round(thimbleMm * 100) % 50;
        return {
          zeroErr, measured, actual, mainMm, thimbleMm, thimbleDiv,
          metrics: [
            { lblMs: "Skala Utama", lblEn: "Main Scale", val: `${mainMm.toFixed(1)} mm`, cls: "yellow" },
            { lblMs: "Skala Bidal", lblEn: "Thimble Scale", val: `${thimbleMm.toFixed(2)} mm`, cls: "" },
            { lblMs: "Ralat Sifar", lblEn: "Zero Error", val: `${zeroErr >= 0 ? "+" : ""}${zeroErr.toFixed(2)} mm`, cls: "" },
            { lblMs: "Bacaan Sebenar", lblEn: "Actual Reading", val: `${actual.toFixed(2)} mm`, cls: "green" }
          ],
          formulaHtml:
            `Skala Utama = <b>${mainMm.toFixed(1)} mm</b> | Skala Bidal (${thimbleDiv}×0.01) = <b>${thimbleMm.toFixed(2)} mm</b><br>` +
            `Bacaan = ${(mainMm + thimbleMm).toFixed(2)} − (${zeroErr.toFixed(2)}) = <b>${actual.toFixed(2)} mm</b>`
        };
      }

      if (id === 2) {
        const u = v;
        const a = pr.decel || 5.0;
        const stopTime = u / a;
        const dist = (u * u) / (2 * a);
        return {
          u, a, stopTime, dist,
          metrics: [
            { lblMs: "Halaju Awal (u)", lblEn: "Initial Vel (u)", val: `${u.toFixed(0)} m/s`, cls: "yellow" },
            { lblMs: "Nyahpecutan (a)", lblEn: "Decel (a)", val: `−${a.toFixed(1)} m/s²`, cls: "" },
            { lblMs: "Masa Berhenti (t)", lblEn: "Stop Time (t)", val: `${stopTime.toFixed(1)} s`, cls: "" },
            { lblMs: "Jarak Brek (s)", lblEn: "Braking Dist (s)", val: `${dist.toFixed(1)} m`, cls: "green" }
          ],
          formulaHtml:
            `v = u + at ⇒ 0 = ${u} − ${a}t ⇒ t = <b>${stopTime.toFixed(1)} s</b><br>` +
            `v² = u² + 2as ⇒ s = ${u}² / (2×${a}) = <b>${dist.toFixed(1)} m</b>`
        };
      }

      if (id === 3) {
        const a = this.isActive ? v : 0;
        const m = pr.mass || 60;
        const g = 9.81;
        const W = m * g;
        const R = m * (g + a);
        return {
          a, m, W, R,
          metrics: [
            { lblMs: "Jisim (m)", lblEn: "Mass (m)", val: `${m} kg`, cls: "" },
            { lblMs: "Berat (W = mg)", lblEn: "Weight (W)", val: `${W.toFixed(1)} N`, cls: "yellow" },
            { lblMs: "Pecutan Lif (a)", lblEn: "Lift Accel (a)", val: `${a >= 0 ? "+" : ""}${a.toFixed(1)} m/s²`, cls: "" },
            { lblMs: "Skala Normal (R)", lblEn: "Normal Scale (R)", val: `${R.toFixed(1)} N`, cls: "green" }
          ],
          formulaHtml:
            `W = ${m} × 9.81 = ${W.toFixed(1)} N<br>` +
            `R = m(g + a) = ${m}(9.81 ${a >= 0 ? "+" : ""}${a.toFixed(1)}) = <b>${R.toFixed(1)} N</b>`
        };
      }

      if (id === 4) {
        const h = v;
        const g = 9.81;
        const m = 500;
        const fric = pr.friction || 0;
        const EpMax = (m * g * h) / 1000;
        const vMax = Math.sqrt(2 * g * h * (1 - fric));
        return {
          h, m, EpMax, vMax, fric,
          metrics: [
            { lblMs: "Ketinggian (h)", lblEn: "Peak Height (h)", val: `${h.toFixed(0)} m`, cls: "yellow" },
            { lblMs: "Ep Maksimum", lblEn: "Max Ep (kJ)", val: `${EpMax.toFixed(1)} kJ`, cls: "" },
            { lblMs: "Geseran Trek", lblEn: "Track Loss", val: `${Math.round(fric * 100)}%`, cls: "" },
            { lblMs: "Halaju Lembah", lblEn: "Valley Speed", val: `${vMax.toFixed(2)} m/s`, cls: "green" }
          ],
          formulaHtml:
            `Ep_maks = mgh = ${m}×9.81×${h} = ${EpMax.toFixed(1)} kJ<br>` +
            `v_maks = √(2gh${fric > 0 ? "×0.82" : ""}) = <b>${vMax.toFixed(2)} m/s</b>`
        };
      }

      if (id === 5) {
        const gain = pr.gain || 25;
        const A1 = pr.A1 || 0.02;
        const d1 = pr.d1 || 25;
        const f1 = v;
        const pressure = f1 / A1;
        const f2 = f1 * gain;
        const d2 = d1 / gain;
        return {
          f1, f2, pressure, gain, d1, d2, A1, A2: pr.A2 || 0.50,
          metrics: [
            { lblMs: "Daya Input (F₁)", lblEn: "Input Force (F₁)", val: `${f1.toFixed(0)} N`, cls: "yellow" },
            { lblMs: "Tekanan (P₁=P₂)", lblEn: "Pressure (P₁=P₂)", val: `${Math.round(pressure).toLocaleString()} Pa`, cls: "" },
            { lblMs: "Daya Output (F₂)", lblEn: "Output Force (F₂)", val: `${f2.toLocaleString()} N (${gain}×)`, cls: "green" },
            { lblMs: "Anjakan (d₁→d₂)", lblEn: "Stroke (d₁→d₂)", val: `${d1}cm → ${d2.toFixed(1)}cm`, cls: "" }
          ],
          formulaHtml:
            `P = F₁ / A₁ = <b>${Math.round(pressure).toLocaleString()} Pa</b><br>` +
            `F₂ = F₁ × ${gain} = <b>${f2.toLocaleString()} N</b>`
        };
      }

      // Topic 6: Heat Transfer & Calorimetry
      const Tb = v;
      const mb = 0.5, cb = pr.cMetal || 390;
      const mw = 1.0, cw = 4200, Tw = 25.0;
      const Tf = (mb * cb * Tb + mw * cw * Tw) / (mb * cb + mw * cw);
      const Q = mw * cw * (Tf - Tw);
      const metalMs = cb === 450 ? "Besi" : (cb === 385 ? "Kuprum" : "Kuprum");
      const metalEn = cb === 450 ? "Iron" : (cb === 385 ? "Copper" : "Copper");
      return {
        Tb, Tw, Tf, Q, mb, cb, mw, cw, metalMs, metalEn,
        metrics: [
          { lblMs: "Suhu Blok (T_b)", lblEn: "Block Temp (T_b)", val: `${Tb.toFixed(0)} °C`, cls: "yellow" },
          { lblMs: "Suhu Air Awal", lblEn: "Water Init (T_w)", val: `${Tw.toFixed(1)} °C`, cls: "" },
          { lblMs: "Tenaga Haba (Q)", lblEn: "Heat Energy (Q)", val: `${(Q / 1000).toFixed(2)} kJ`, cls: "" },
          { lblMs: "Suhu Seimbang (T_f)", lblEn: "Equilibrium (T_f)", val: `${Tf.toFixed(2)} °C`, cls: "green" }
        ],
        formulaHtml:
          `Q = m_w c_w ΔT = <b>${(Q / 1000).toFixed(2)} kJ</b><br>` +
          `Suhu Keseimbangan T_f = <b>${Tf.toFixed(2)} °C</b>`
      };
    },

    updateAll: function () {
      const calc = this.computeState();
      const id = this.topicId;
      if (id === 1) this._redrawTopic1Board(calc);
      else if (id === 2) this._redrawTopic2Board(calc);
      else if (id === 3) this._redrawTopic3Board(calc);
      else if (id === 4) this._redrawTopic4Board(calc);
      else if (id === 5) this._redrawTopic5Board(calc);
      else if (id === 6) this._redrawTopic6Board(calc);

      if (typeof window.onPhysicsLabUpdate === "function") {
        window.onPhysicsLabUpdate(this.getTopicMeta(), calc, this);
      }
    },

    // ---- PEMBANTU BERSAMA STUDIO PBR ----
    _makeTex: function (canvas) {
      const tex = new THREE.CanvasTexture(canvas);
      if ("colorSpace" in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      tex.needsUpdate = true;
      return tex;
    },

    _makeLinearTex: function (canvas, repeatX, repeatY) {
      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      if (repeatX || repeatY) tex.repeat.set(repeatX || 1, repeatY || 1);
      tex.anisotropy = 4;
      tex.needsUpdate = true;
      return tex;
    },

    _getStudioEnv: function () {
      if (this._studioEnvTex) return this._studioEnvTex;
      const c = document.createElement("canvas");
      c.width = 512; c.height = 256;
      const ctx = c.getContext("2d");

      // Studio neutral: siling terang, ufuk lembut (elak garisan keras), lantai gelap
      const bg = ctx.createLinearGradient(0, 0, 0, 256);
      bg.addColorStop(0.00, "#dbe4ef");
      bg.addColorStop(0.26, "#f4f8fc");
      bg.addColorStop(0.44, "#8b98a8");
      bg.addColorStop(0.48, "#1b2230");
      bg.addColorStop(0.72, "#121821");
      bg.addColorStop(1.00, "#070b12");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 512, 256);

      // Softbox dengan tepi lembut (bukan segi empat keras)
      const softbox = (x, y, w, h, col) => {
        const g = ctx.createRadialGradient(x + w / 2, y + h / 2, 2, x + w / 2, y + h / 2, Math.max(w, h) * 0.78);
        g.addColorStop(0, col);
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = g;
        ctx.fillRect(x - w, y - h, w * 3, h * 3);
      };
      softbox(72, 40, 190, 70, "rgba(255,255,255,0.95)");
      softbox(330, 32, 160, 56, "rgba(255,255,255,0.78)");
      softbox(118, 96, 92, 40, "rgba(186,230,253,0.70)");
      softbox(392, 96, 82, 34, "rgba(254,243,199,0.66)");

      const envTex = new THREE.CanvasTexture(c);
      envTex.mapping = THREE.EquirectangularReflectionMapping;
      if ("colorSpace" in envTex && THREE.SRGBColorSpace) envTex.colorSpace = THREE.SRGBColorSpace;
      envTex.needsUpdate = true;
      this._studioEnvTex = envTex;
      return envTex;
    },

    // Peranti mudah alih: skrin kecil + GPU terhad -> kurangkan kos render
    _isCoarsePointer: function () {
      try {
        return !!(window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
      } catch (e) {
        return false;
      }
    },

    // ---- SALURAN RENDER: tone mapping + shadow map (dipanggil sekali sahaja) ----
    _initRenderPipeline: function () {
      if (this._pipeReady) return;
      const sceneEl = document.querySelector("a-scene");
      if (!sceneEl) return;
      const apply = () => {
        if (this._pipeReady) return;
        const r = sceneEl.renderer;
        if (!r) return;
        this._pipeReady = true;
        if (THREE.ACESFilmicToneMapping !== undefined) {
          r.toneMapping = THREE.ACESFilmicToneMapping;
          r.toneMappingExposure = 0.98;
        }
        // Hadkan pixel ratio: telefon DPR 3 memakan GPU 9x lebih daripada perlu.
        // Halaman AR dikendalikan oleh AR.js (cover-crop) — jangan ganggu saiznya.
        const coarse = this._isCoarsePointer();
        const isArScene = sceneEl.hasAttribute && sceneEl.hasAttribute("arjs");
        if (r.setPixelRatio && !isArScene) {
          r.setPixelRatio(Math.min(window.devicePixelRatio || 1, coarse ? 1.75 : 2));
        }
        if (r.shadowMap) {
          r.shadowMap.enabled = true;
          r.shadowMap.type = THREE.PCFSoftShadowMap;
        }
        if (this._quality && this._quality.shadows === false && r.shadowMap) {
          r.shadowMap.enabled = false;
        }
        // Paksa semula kompilasi supaya bahan menerima bayang
        sceneEl.object3D.traverse((o) => {
          if (!o.isMesh || !o.material) return;
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          mats.forEach((m) => { m.needsUpdate = true; });
        });
      };
      if (sceneEl.hasLoaded) apply();
      else sceneEl.addEventListener("loaded", apply);
    },

    _addStudioLights: function (group) {
      // Cahaya persekitaran lembut (siling sejuk, lantai gelap)
      const hemi = new THREE.HemisphereLight(0xdbe7f5, 0x0a1220, 0.32);
      group.add(hemi);

      // Cahaya utama hangat + bayang lembut
      const key = new THREE.DirectionalLight(0xfff3e3, 2.0);
      key.position.set(-3.0, 2.9, 0.9);
      key.castShadow = true;
      const shadowRes = this._isCoarsePointer() ? 512 : 1024;
      key.shadow.mapSize.set(shadowRes, shadowRes);
      key.shadow.camera.near = 0.5;
      key.shadow.camera.far = 12.0;
      key.shadow.camera.left = -3.4;
      key.shadow.camera.right = 3.4;
      key.shadow.camera.top = 3.6;
      key.shadow.camera.bottom = -2.0;
      key.shadow.camera.updateProjectionMatrix();
      key.shadow.bias = -0.0004;
      key.shadow.normalBias = 0.012;
      this._keyLight = key;
      group.add(key);

      // Cahaya isian sejuk dari kanan hadapan
      const fill = new THREE.DirectionalLight(0xcfe2f5, 0.55);
      fill.position.set(2.6, 1.5, 1.7);
      group.add(fill);

      // Cahaya rim dari belakang untuk pisahkan objek daripada latar
      const rim = new THREE.DirectionalLight(0x9fd4ff, 1.0);
      rim.position.set(0.2, 2.4, -3.2);
      group.add(rim);
    },

    // ---- BAYANG SENTUH (contact shadow) — murah, tapi paling kuat memberi "lekat" ----
    _makeContactShadow: function (w, d) {
      const c = document.createElement("canvas");
      c.width = 256; c.height = 256;
      const ctx = c.getContext("2d");
      const g = ctx.createRadialGradient(128, 128, 8, 128, 128, 126);
      g.addColorStop(0.00, "rgba(0,0,0,0.55)");
      g.addColorStop(0.42, "rgba(0,0,0,0.26)");
      g.addColorStop(0.75, "rgba(0,0,0,0.08)");
      g.addColorStop(1.00, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 256, 256);
      const tex = new THREE.CanvasTexture(c);
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(w, d),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0.9 })
      );
      mesh.rotation.x = -Math.PI / 2;
      mesh.renderOrder = 2;
      return mesh;
    },

    // ---- PENUTUP: tetapkan cast/receive shadow + bayang sentuh ----
    _finalizeScene: function (group, opts) {
      const o = opts || {};
      group.traverse((obj) => {
        if (!obj.isMesh) return;
        const mat = obj.material;
        const flat = obj.geometry && (obj.geometry.type === "PlaneGeometry" || obj.geometry.type === "CircleGeometry");
        const seeThrough = !!mat && mat.transparent === true && (mat.opacity === undefined || mat.opacity < 0.92);
        obj.castShadow = !flat && !seeThrough;
        obj.receiveShadow = !flat;
        if (mat) {
          const mats = Array.isArray(mat) ? mat : [mat];
          mats.forEach((m) => {
            if (m.map && "anisotropy" in m.map) m.map.anisotropy = 8;
            m.needsUpdate = true;
          });
        }
      });

      if (o.contactShadow !== false) {
        const cs = this._makeContactShadow(o.shadowW || 2.08, o.shadowD || 0.92);
        cs.position.y = (o.shadowY === undefined) ? 0.074 : o.shadowY;
        group.add(cs);
      }
    },

    _makeKnurlTex: function (rx, ry) {
      const kc = document.createElement("canvas");
      kc.width = 256; kc.height = 256;
      const kctx = kc.getContext("2d");
      kctx.fillStyle = "#505050";
      kctx.fillRect(0, 0, 256, 256);
      kctx.strokeStyle = "#f8fafc";
      kctx.lineWidth = 4;
      for (let k = -256; k <= 512; k += 16) {
        kctx.beginPath(); kctx.moveTo(k, 0); kctx.lineTo(k + 256, 256); kctx.stroke();
        kctx.beginPath(); kctx.moveTo(k, 256); kctx.lineTo(k + 256, 0); kctx.stroke();
      }
      return this._makeLinearTex(kc, rx || 2, ry || 1);
    },

    _makeBasePlinth: function (group, w, d) {
      const env = this._getStudioEnv();
      const base = new THREE.Mesh(
        new THREE.BoxGeometry(w || 2.38, 0.068, d || 0.96),
        new THREE.MeshStandardMaterial({ color: 0x10151f, metalness: 0.5, roughness: 0.52, envMap: env, envMapIntensity: 0.85 })
      );
      base.position.set(0, 0.04, 0);
      group.add(base);
      return base;
    },

    _makePartTag: function (group, text, xTag, yTag, xPin, yPin, colorHex, widthScale) {
      const s = widthScale || 1;
      const c = document.createElement("canvas");
      c.width = 512; c.height = 132;
      const ctx = c.getContext("2d");
      ctx.clearRect(0, 0, 512, 132);

      // Kapsul gelap neutral — teks putih, bukan teks berwarna (lebih mudah dibaca)
      ctx.fillStyle = "rgba(6, 17, 32, 0.94)";
      ctx.beginPath();
      ctx.roundRect(6, 10, 500, 112, 26);
      ctx.fill();
      ctx.strokeStyle = "rgba(148, 163, 184, 0.55)";
      ctx.lineWidth = 3;
      ctx.stroke();

      // Bar aksen nipis di kiri sahaja
      ctx.fillStyle = colorHex;
      ctx.beginPath();
      ctx.roundRect(6, 10, 14, 112, [26, 0, 0, 26]);
      ctx.fill();

      let size = 46;
      const setFont = () => { ctx.font = `600 ${size}px 'Segoe UI', system-ui, sans-serif`; };
      setFont();
      while (ctx.measureText(text).width > 420 && size > 24) { size -= 2; setFont(); }
      ctx.fillStyle = "#f8fafc";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(text, 44, 68);

      const badge = new THREE.Mesh(
        new THREE.PlaneGeometry(0.44 * s, 0.113),
        new THREE.MeshBasicMaterial({ map: this._makeTex(c), transparent: true, side: THREE.DoubleSide, depthWrite: false })
      );
      badge.position.set(xTag, yTag, 0.10);
      group.add(badge);

      const p1 = new THREE.Vector3(xTag, yTag + (yPin > yTag ? 0.052 : -0.052), 0.075);
      const p2 = new THREE.Vector3(xPin, yPin, 0.02);
      const lineGeo = new THREE.BufferGeometry().setFromPoints([p1, p2]);
      group.add(new THREE.Line(lineGeo, new THREE.LineBasicMaterial({
        color: new THREE.Color(colorHex), transparent: true, opacity: 0.8
      })));

      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(0.011, 10, 8),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(colorHex) })
      );
      dot.position.copy(p2);
      group.add(dot);
    },

    _makeGlassBoard: function (group, w, h, x, y, z, cw, ch) {
      const cvs = document.createElement("canvas");
      cvs.width = cw || 1024; cvs.height = ch || 360;
      const tex = this._makeTex(cvs);
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide })
      );
      mesh.position.set(x, y, z);
      group.add(mesh);
      return { cvs, tex, mesh };
    },

    _drawBoardShell: function (ctx, W, H, titleText, badgeText, badgeBg, badgeFg) {
      ctx.clearRect(0, 0, W, H);

      // Panel gelap neutral dengan sempadan nipis 1px — bukan rangka neon
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "rgba(10, 23, 42, 0.96)");
      bg.addColorStop(1, "rgba(5, 12, 24, 0.96)");
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.roundRect(4, 4, W - 8, H - 8, 22);
      ctx.fill();
      ctx.strokeStyle = "rgba(148, 163, 184, 0.38)";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Bar aksen kecil di kiri tajuk
      ctx.fillStyle = "rgba(250, 190, 36, 0.9)";
      ctx.beginPath();
      ctx.roundRect(28, 25, 4, 30, 2);
      ctx.fill();

      ctx.fillStyle = "#e8eef6";
      ctx.font = "600 25px 'Segoe UI', system-ui, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(titleText, 44, 41);

      if (badgeText) {
        const bw = Math.max(190, Math.min(290, 26 + badgeText.length * 11));
        ctx.fillStyle = badgeBg || "#0b3b2e";
        ctx.beginPath();
        ctx.roundRect(W - 34 - bw, 22, bw, 36, 18);
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.16)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = badgeFg || "#6ee7b7";
        ctx.font = "700 17px 'Segoe UI', system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(badgeText, W - 34 - bw / 2, 41);
      }

      // Garis pemisah halus antara tajuk dan kandungan
      ctx.strokeStyle = "rgba(148, 163, 184, 0.20)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(28, 64);
      ctx.lineTo(W - 28, 64);
      ctx.stroke();
    },

    _makeBoltedBench: function (group, w, d) {
      const env = this._getStudioEnv();
      const g = new THREE.Group();
      const plate = new THREE.Mesh(
        new THREE.BoxGeometry(w, 0.06, d),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.55, roughness: 0.45, envMap: env, envMapIntensity: 0.9 })
      );
      plate.position.y = 0.04;
      const trim = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.03, 0.025, d + 0.03),
        new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.85, roughness: 0.25, envMap: env, envMapIntensity: 1.3 })
      );
      trim.position.y = 0.015;
      g.add(plate, trim);

      const boltMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.94, roughness: 0.15, envMap: env });
      const bx = w / 2 - 0.09, bz = d / 2 - 0.09;
      [[-bx, -bz], [bx, -bz], [-bx, bz], [bx, bz]].forEach(([x, z]) => {
        const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.02, 6), boltMat);
        bolt.position.set(x, 0.078, z);
        g.add(bolt);
      });
      group.add(g);
      return g;
    },

    _makeDialGauge: function (radius, title, unitLbl, maxVal) {
      const env = this._getStudioEnv();
      const g = new THREE.Group();
      const brassMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.22, envMap: env, envMapIntensity: 1.4 });
      const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.94, roughness: 0.15, envMap: env, envMapIntensity: 1.5 });

      const body = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, 0.055, 32), brassMat);
      body.rotation.x = Math.PI / 2;
      const bezel = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.012, 12, 32), chromeMat);
      bezel.position.z = 0.028;

      const fc = document.createElement("canvas");
      fc.width = 256; fc.height = 256;
      const ctx = fc.getContext("2d");
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath(); ctx.arc(128, 128, 122, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 4; ctx.stroke();

      for (let i = 0; i <= 10; i++) {
        const ang = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
        const r1 = 92, r2 = (i % 2 === 0) ? 74 : 82;
        ctx.strokeStyle = (i >= 8) ? "#dc2626" : "#0f172a";
        ctx.lineWidth = (i % 2 === 0) ? 4 : 2;
        ctx.beginPath();
        ctx.moveTo(128 + Math.cos(ang) * r1, 128 + Math.sin(ang) * r1);
        ctx.lineTo(128 + Math.cos(ang) * r2, 128 + Math.sin(ang) * r2);
        ctx.stroke();
        if (i % 2 === 0) {
          ctx.fillStyle = "#0f172a"; ctx.font = "bold 20px Segoe UI, sans-serif";
          ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillText(String(Math.round((i / 10) * maxVal)), 128 + Math.cos(ang) * 56, 128 + Math.sin(ang) * 56);
        }
      }
      ctx.fillStyle = "#3B82F6"; ctx.font = "bold 19px Segoe UI, sans-serif"; ctx.textAlign = "center";
      ctx.fillText(title, 128, 168);
      ctx.fillStyle = "#334155"; ctx.font = "bold 17px monospace";
      ctx.fillText(unitLbl, 128, 194);

      const face = new THREE.Mesh(
        new THREE.CircleGeometry(radius * 0.94, 32),
        new THREE.MeshBasicMaterial({ map: this._makeTex(fc) })
      );
      face.position.z = 0.030;

      const needlePivot = new THREE.Group();
      needlePivot.position.z = 0.034;
      const needle = new THREE.Mesh(
        new THREE.BoxGeometry(radius * 0.72, 0.014, 0.006),
        new THREE.MeshBasicMaterial({ color: 0xdc2626 })
      );
      needle.position.x = radius * 0.28;
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.012, 16), brassMat);
      cap.rotation.x = Math.PI / 2;
      needlePivot.add(needle, cap);

      const glass = new THREE.Mesh(
        new THREE.CircleGeometry(radius * 0.96, 32),
        new THREE.MeshStandardMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.20, roughness: 0.05, metalness: 0.2, envMap: env })
      );
      glass.position.z = 0.038;

      g.add(body, bezel, face, needlePivot, glass);
      return {
        group: g,
        setFraction: function (frac) {
          const f = Math.max(0, Math.min(1, frac));
          // 0 -> -135 deg (+3pi/4 in canvas Y-down => +135 deg around Z), 1 -> -135 deg
          needlePivot.rotation.z = (Math.PI * 0.75) - f * (Math.PI * 1.5);
        }
      };
    },

    _makeDigitalLcd: function (w, h, labelTop, accentHex) {
      const env = this._getStudioEnv();
      const g = new THREE.Group();
      const shell = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.04, h + 0.04, 0.08),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.75, roughness: 0.30, envMap: env })
      );
      const cvs = document.createElement("canvas");
      cvs.width = 320; cvs.height = 160;
      const tex = this._makeTex(cvs);
      const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ map: tex })
      );
      screen.position.z = 0.042;
      g.add(shell, screen);

      const update = (valStr, subStr) => {
        const ctx = cvs.getContext("2d");
        ctx.fillStyle = "#021814";
        ctx.fillRect(0, 0, 320, 160);
        ctx.strokeStyle = accentHex || "#10b981";
        ctx.lineWidth = 6;
        ctx.strokeRect(4, 4, 312, 152);
        ctx.fillStyle = "#94a3b8";
        ctx.font = "bold 22px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(labelTop, 160, 34);
        ctx.fillStyle = accentHex || "#34D399";
        ctx.font = "bold 54px monospace";
        ctx.fillText(valStr, 160, 96);
        if (subStr) {
          ctx.fillStyle = "#FABE24";
          ctx.font = "bold 20px Segoe UI, sans-serif";
          ctx.fillText(subStr, 160, 138);
        }
        tex.needsUpdate = true;
      };
      return { group: g, update };
    },

    _createSedanMesh: function (colorHex, scaleFactor) {
      const env = this._getStudioEnv();
      const s = scaleFactor || 1;
      const car = new THREE.Group();
      car.scale.set(s, s, s);

      // Profil coupe sukan realistik (ExtrudeGeometry terchamfer + spoiler belakang)
      const sh = new THREE.Shape();
      sh.moveTo(-0.42, 0.065);
      sh.lineTo(0.42, 0.065);
      sh.lineTo(0.44, 0.125);
      sh.lineTo(0.32, 0.18);
      sh.lineTo(0.14, 0.21);
      sh.lineTo(0.02, 0.315);
      sh.lineTo(-0.20, 0.315);
      sh.lineTo(-0.35, 0.205);
      sh.lineTo(-0.44, 0.205);
      sh.lineTo(-0.45, 0.13);
      sh.lineTo(-0.42, 0.065);

      const bodyGeo = new THREE.ExtrudeGeometry(sh, {
        depth: 0.34, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.018, bevelSegments: 3
      });
      bodyGeo.translate(0, 0, -0.17);
      const bodyMat = new THREE.MeshStandardMaterial({
        color: colorHex, metalness: 0.72, roughness: 0.20, envMap: env, envMapIntensity: 1.5
      });
      car.add(new THREE.Mesh(bodyGeo, bodyMat));

      const glassShape = new THREE.Shape();
      glassShape.moveTo(-0.32, 0.205);
      glassShape.lineTo(0.11, 0.205);
      glassShape.lineTo(0.01, 0.302);
      glassShape.lineTo(-0.19, 0.302);
      glassShape.closePath();
      const glassGeo = new THREE.ExtrudeGeometry(glassShape, { depth: 0.352, bevelEnabled: false });
      glassGeo.translate(0, 0, -0.176);
      const glassMat = new THREE.MeshStandardMaterial({
        color: 0x09111f, metalness: 0.94, roughness: 0.06, envMap: env, envMapIntensity: 1.7
      });
      car.add(new THREE.Mesh(glassGeo, glassMat));

      const spoiler = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.018, 0.32), new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.6 }));
      spoiler.position.set(-0.41, 0.235, 0);
      car.add(spoiler);

      const headMat = new THREE.MeshStandardMaterial({ color: 0xfef9c3, emissive: 0xfef08a, emissiveIntensity: 0.85 });
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.04, 0.28), headMat);
      hl.position.set(0.44, 0.125, 0);
      car.add(hl);

      const brakeMat = new THREE.MeshStandardMaterial({ color: 0x7f1d1d, emissive: 0xef4444, emissiveIntensity: 0.25 });
      const bl = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.044, 0.30), brakeMat);
      bl.position.set(-0.45, 0.16, 0);
      car.add(bl);

      // 4 Roda + Cakera Brek Bercahaya Oren Bila Memberhenti
      const tireMat = new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.15, roughness: 0.85 });
      const rimMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.94, roughness: 0.15, envMap: env, envMapIntensity: 1.5 });
      const rotorMat = new THREE.MeshStandardMaterial({ color: 0x64748b, emissive: 0xea580c, emissiveIntensity: 0.0, metalness: 0.8, roughness: 0.25 });
      const wheels = [];
      [[-0.25, 0.185], [-0.25, -0.185], [0.24, 0.185], [0.24, -0.185]].forEach(([wx, wz]) => {
        const wg = new THREE.Group();
        wg.position.set(wx, 0.078, wz);
        const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.078, 0.056, 28), tireMat);
        tire.rotation.x = Math.PI / 2;
        const rotor = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.046, 20), rotorMat);
        rotor.rotation.x = Math.PI / 2;
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.007, 8, 20), rimMat);
        rim.position.z = wz > 0 ? 0.025 : -0.025;
        const sp1 = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.012, 0.058), rimMat);
        const sp2 = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.082, 0.058), rimMat);
        wg.add(tire, rotor, rim, sp1, sp2);
        car.add(wg);
        wheels.push(wg);
      });

      return { group: car, wheels, brakeMat, rotorMat };
    },

    _makeArrow3D: function (colorHex, emissiveHex) {
      const env = this._getStudioEnv();
      const g = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({
        color: colorHex, emissive: emissiveHex, emissiveIntensity: 0.35, metalness: 0.45, roughness: 0.3, envMap: env
      });
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.0, 20), mat);
      shaft.position.y = 0.5;
      g.add(shaft);
      const head = new THREE.Mesh(new THREE.ConeGeometry(0.058, 0.13, 20), mat);
      head.position.y = 1.06;
      g.add(head);
      return g;
    },

    // =========================================================================
    // TOPIK 1: TOLOK SKRU MIKROMETER REALISTIK PBR
    // =========================================================================
    _buildTopic1Scene: function (hostEl) {
      const rootGroup = new THREE.Group();
      const envTex = this._getStudioEnv();
      this._addStudioLights(rootGroup);
      const Y0 = 0.86;
      const ANVIL_FACE_X = -0.59;

      const hmCvs = document.createElement("canvas");
      hmCvs.width = 128; hmCvs.height = 128;
      const hctx = hmCvs.getContext("2d");
      hctx.fillStyle = "#808080";
      hctx.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 420; i++) {
        const hx = (i * 53) % 128, hy = (i * 97) % 128;
        const rad = 2 + (i % 4);
        const shade = 95 + ((i * 29) % 70);
        hctx.fillStyle = `rgb(${shade},${shade},${shade})`;
        hctx.beginPath(); hctx.arc(hx, hy, rad, 0, Math.PI * 2); hctx.fill();
      }
      const hammerBump = this._makeLinearTex(hmCvs, 3, 3);
      const knurlBump = this._makeKnurlTex(2, 1);

      const chromeMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.94, roughness: 0.14, envMap: envTex, envMapIntensity: 1.55 });
      const satinSteelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.84, roughness: 0.28, envMap: envTex, envMapIntensity: 1.35 });
      const carbideMat = new THREE.MeshStandardMaterial({ color: 0x3f3f46, metalness: 0.90, roughness: 0.12, envMap: envTex, envMapIntensity: 1.3 });
      const enamelMat = new THREE.MeshStandardMaterial({ color: 0x2b3444, metalness: 0.62, roughness: 0.34, bumpMap: hammerBump, bumpScale: 0.006, envMap: envTex, envMapIntensity: 1.25 });
      const pocketMat = new THREE.MeshStandardMaterial({ color: 0x1a2130, metalness: 0.55, roughness: 0.45, bumpMap: hammerBump, bumpScale: 0.008, envMap: envTex, envMapIntensity: 1.0 });
      const heatShieldMat = new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.15, roughness: 0.78, envMap: envTex, envMapIntensity: 0.6 });

      this._makeBasePlinth(rootGroup, 2.38, 0.90);

      const micGroup = new THREE.Group();
      micGroup.rotation.y = -0.14;
      micGroup.rotation.x = 0.05;
      rootGroup.add(micGroup);

      const standPost = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.09, 0.24, 24), carbideMat);
      standPost.position.set(-0.41, 0.17, 0);
      micGroup.add(standPost);
      const standJaw = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.10, 0.19), satinSteelMat);
      standJaw.position.set(-0.41, 0.29, 0);
      micGroup.add(standJaw);

      const makeUShape = (rIn, rOut, topY) => {
        const s = new THREE.Shape();
        s.moveTo(-0.41 - rOut, topY);
        s.lineTo(-0.41 - rIn, topY);
        s.lineTo(-0.41 - rIn, Y0 - 0.09);
        s.absarc(-0.41, Y0 - 0.09, rIn, Math.PI, 2 * Math.PI, false);
        s.lineTo(-0.41 + rIn, topY);
        s.lineTo(-0.41 + rOut, topY);
        s.lineTo(-0.41 + rOut, Y0 - 0.09);
        s.absarc(-0.41, Y0 - 0.09, rOut, 0, Math.PI, true);
        s.lineTo(-0.41 - rOut, topY);
        return s;
      };

      const webGeo = new THREE.ExtrudeGeometry(makeUShape(0.28, 0.44, Y0 + 0.07), { depth: 0.055, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2, curveSegments: 32 });
      webGeo.translate(0, 0, -0.0275);
      micGroup.add(new THREE.Mesh(webGeo, pocketMat));

      const rimOutGeo = new THREE.ExtrudeGeometry(makeUShape(0.39, 0.455, Y0 + 0.07), { depth: 0.115, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 3, curveSegments: 32 });
      rimOutGeo.translate(0, 0, -0.0575);
      micGroup.add(new THREE.Mesh(rimOutGeo, enamelMat));

      const rimInGeo = new THREE.ExtrudeGeometry(makeUShape(0.265, 0.315, Y0 + 0.07), { depth: 0.115, bevelEnabled: true, bevelThickness: 0.010, bevelSize: 0.010, bevelSegments: 3, curveSegments: 32 });
      rimInGeo.translate(0, 0, -0.0575);
      micGroup.add(new THREE.Mesh(rimInGeo, enamelMat));

      const shieldGeo = new THREE.ExtrudeGeometry(makeUShape(0.32, 0.39, Y0 - 0.15), { depth: 0.125, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.006, bevelSegments: 2, curveSegments: 28 });
      shieldGeo.translate(0, 0, -0.0625);
      micGroup.add(new THREE.Mesh(shieldGeo, heatShieldMat));

      const plateCvs = document.createElement("canvas");
      plateCvs.width = 256; plateCvs.height = 76;
      const pctx = plateCvs.getContext("2d");
      pctx.fillStyle = "#0f172a"; pctx.fillRect(0, 0, 256, 76);
      pctx.strokeStyle = "#94a3b8"; pctx.lineWidth = 3; pctx.strokeRect(4, 4, 248, 68);
      pctx.fillStyle = "#f8fafc"; pctx.font = "bold 24px Segoe UI, sans-serif"; pctx.textAlign = "center";
      pctx.fillText("0 - 25 mm", 128, 32);
      pctx.fillStyle = "#FABE24"; pctx.font = "bold 20px monospace"; pctx.fillText("0.01 mm", 128, 58);
      const plateMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.29, 0.085), new THREE.MeshBasicMaterial({ map: this._makeTex(plateCvs) }));
      plateMesh.position.set(-0.41, 0.42, 0.072);
      micGroup.add(plateMesh);

      const leftBoss = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.095, 0.16, 28), enamelMat);
      leftBoss.rotation.z = -Math.PI / 2; leftBoss.position.set(-0.77, Y0, 0);
      micGroup.add(leftBoss);

      const rightBoss = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.105, 0.16, 28), enamelMat);
      rightBoss.rotation.z = -Math.PI / 2; rightBoss.position.set(-0.04, Y0, 0);
      micGroup.add(rightBoss);

      const anvilBody = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.11, 28), chromeMat);
      anvilBody.rotation.z = -Math.PI / 2; anvilBody.position.set(ANVIL_FACE_X - 0.075, Y0, 0);
      micGroup.add(anvilBody);

      const anvilTip = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.048, 0.024, 28), carbideMat);
      anvilTip.rotation.z = -Math.PI / 2; anvilTip.position.set(ANVIL_FACE_X - 0.012, Y0, 0);
      micGroup.add(anvilTip);

      const lathePts = [
        new THREE.Vector2(0.001, -0.50), new THREE.Vector2(0.056, -0.50), new THREE.Vector2(0.068, -0.44),
        new THREE.Vector2(0.068, 0.44), new THREE.Vector2(0.056, 0.50), new THREE.Vector2(0.001, 0.50)
      ];
      const specMesh = new THREE.Mesh(
        new THREE.LatheGeometry(lathePts, 32),
        new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.88, roughness: 0.18, envMap: envTex, envMapIntensity: 1.5 })
      );
      specMesh.rotation.z = -Math.PI / 2;
      specMesh.position.set(ANVIL_FACE_X + 0.08, Y0, 0);
      micGroup.add(specMesh);

      const clampRing = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.007, 12, 28), new THREE.MeshBasicMaterial({ color: 0x4ade80 }));
      clampRing.rotation.y = Math.PI / 2;
      clampRing.position.set(ANVIL_FACE_X + 0.16, Y0, 0);
      clampRing.visible = false;
      micGroup.add(clampRing);

      const lockCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.045, 28), chromeMat);
      lockCollar.rotation.z = -Math.PI / 2; lockCollar.position.set(0.05, Y0, 0);
      micGroup.add(lockCollar);
      const lockLever = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.11, 0.022), chromeMat);
      lockLever.position.set(0.05, Y0 + 0.10, 0.03); lockLever.rotation.z = -0.35;
      micGroup.add(lockLever);

      // Laras satin krom — skala utama LINEAR sepanjang paksi (0–25 mm)
      const sleeveCvs = document.createElement("canvas");
      sleeveCvs.width = 256; sleeveCvs.height = 1024;
      const sctx = sleeveCvs.getContext("2d");
      const gradS = sctx.createLinearGradient(0, 0, 256, 0);
      gradS.addColorStop(0, "#7d8898"); gradS.addColorStop(0.45, "#e6ecf3");
      gradS.addColorStop(0.55, "#eef3f8"); gradS.addColorStop(1, "#7d8898");
      sctx.fillStyle = gradS; sctx.fillRect(0, 0, 256, 1024);

      sctx.strokeStyle = "rgba(15,23,42,0.5)"; sctx.lineWidth = 4;
      sctx.beginPath(); sctx.moveTo(92, 18); sctx.lineTo(92, 1006); sctx.stroke();

      sctx.textAlign = "left"; sctx.textBaseline = "middle";
      for (let k = 0; k <= 50; k++) {
        const mm = k * 0.5;
        const y = 1006 - (mm / 25) * 988;
        const isFive = k % 10 === 0;
        const isWhole = k % 2 === 0;
        sctx.strokeStyle = isFive ? "#0f172a" : (isWhole ? "#334155" : "#7a8798");
        sctx.lineWidth = isFive ? 5 : (isWhole ? 3 : 2);
        sctx.beginPath();
        sctx.moveTo(92, y);
        sctx.lineTo(92 + (isFive ? 52 : (isWhole ? 32 : 20)), y);
        sctx.stroke();
        if (isFive) {
          sctx.fillStyle = "#0f172a";
          sctx.font = "bold 44px monospace";
          sctx.fillText(String(mm), 158, y);
        }
      }
      sctx.save();
      sctx.translate(226, 512); sctx.rotate(-Math.PI / 2);
      sctx.fillStyle = "#0f172a"; sctx.font = "bold 28px monospace"; sctx.textAlign = "center";
      sctx.fillText("mm", 0, 0);
      sctx.restore();

      const sleeveOuter = new THREE.Group();
      sleeveOuter.position.set(0.38, Y0, 0); sleeveOuter.rotation.z = -Math.PI / 2;
      const sleeveMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.108, 0.108, 0.64, 36),
        new THREE.MeshStandardMaterial({ map: this._makeTex(sleeveCvs), metalness: 0.72, roughness: 0.24, envMap: envTex, envMapIntensity: 1.35 })
      );
      sleeveMesh.rotation.y = Math.PI;
      sleeveOuter.add(sleeveMesh);
      micGroup.add(sleeveOuter);

      const thimbleGroup = new THREE.Group();
      thimbleGroup.position.set(0.29, Y0, 0);
      const spindleMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.70, 28), chromeMat);
      spindleMesh.rotation.z = -Math.PI / 2; spindleMesh.position.set(-0.35, 0, 0);
      thimbleGroup.add(spindleMesh);
      const spindleTip = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.022, 28), carbideMat);
      spindleTip.rotation.z = -Math.PI / 2; spindleTip.position.set(-0.709, 0, 0);
      thimbleGroup.add(spindleTip);

      const thimbleRot = new THREE.Group();
      const thCvs = document.createElement("canvas");
      thCvs.width = 512; thCvs.height = 256;
      const tctx = thCvs.getContext("2d");
      tctx.fillStyle = "#eef2f6"; tctx.fillRect(0, 0, 512, 256);
      for (let d = 0; d < 50; d++) {
        const xPos = (d / 50) * 512;
        const isMajor = (d % 5 === 0);
        tctx.strokeStyle = isMajor ? "#0f172a" : "#64748b";
        tctx.lineWidth = isMajor ? 4 : 2;
        tctx.beginPath(); tctx.moveTo(xPos, 256); tctx.lineTo(xPos, isMajor ? 132 : 190); tctx.stroke();
        if (isMajor) {
          tctx.save(); tctx.translate(xPos, 100); tctx.rotate(-Math.PI / 2);
          tctx.fillStyle = "#0f172a"; tctx.font = "bold 26px monospace";
          tctx.textAlign = "center"; tctx.textBaseline = "middle";
          tctx.fillText(String(d), 0, 0); tctx.restore();
        }
      }

      const coneOuter = new THREE.Group();
      coneOuter.rotation.z = -Math.PI / 2; coneOuter.position.set(0.11, 0, 0);
      const coneMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.152, 0.110, 0.22, 40),
        new THREE.MeshStandardMaterial({ map: this._makeTex(thCvs), metalness: 0.68, roughness: 0.24, envMap: envTex, envMapIntensity: 1.35 })
      );
      coneMesh.rotation.y = Math.PI;
      coneOuter.add(coneMesh);
      thimbleRot.add(coneOuter);

      const seamRing = new THREE.Mesh(new THREE.TorusGeometry(0.152, 0.005, 10, 36), carbideMat);
      seamRing.rotation.y = Math.PI / 2; seamRing.position.set(0.22, 0, 0);
      thimbleRot.add(seamRing);

      const gripMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.155, 0.155, 0.31, 40),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.88, roughness: 0.34, bumpMap: knurlBump, bumpScale: 0.012, envMap: envTex, envMapIntensity: 1.4 })
      );
      gripMesh.rotation.z = -Math.PI / 2; gripMesh.position.set(0.375, 0, 0);
      thimbleRot.add(gripMesh);

      const gripBevel = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.155, 0.04, 36), chromeMat);
      gripBevel.rotation.z = -Math.PI / 2; gripBevel.position.set(0.55, 0, 0);
      thimbleRot.add(gripBevel);

      const ratchetBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.088, 0.088, 0.14, 32),
        new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.90, roughness: 0.28, bumpMap: knurlBump, bumpScale: 0.008, envMap: envTex, envMapIntensity: 1.45 })
      );
      ratchetBody.rotation.z = -Math.PI / 2; ratchetBody.position.set(0.64, 0, 0);
      thimbleRot.add(ratchetBody);

      const ratchetCap = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.088, 0.03, 28), chromeMat);
      ratchetCap.rotation.z = -Math.PI / 2; ratchetCap.position.set(0.725, 0, 0);
      thimbleRot.add(ratchetCap);

      thimbleGroup.add(thimbleRot);
      micGroup.add(thimbleGroup);

      this._makePartTag(micGroup, "Andas", -0.84, 1.22, -0.64, Y0 + 0.05, "#FABE24");
      this._makePartTag(micGroup, "Rod Loyang", -0.46, 1.32, -0.50, Y0 + 0.07, "#fbbf24");
      this._makePartTag(micGroup, "Spindal", -0.05, 1.22, -0.15, Y0 + 0.05, "#e2e8f0");
      this._makePartTag(micGroup, "Laras (mm)", 0.36, 0.45, 0.36, Y0 - 0.11, "#FABE24");
      this._makePartTag(micGroup, "Bidal (0.01)", 0.70, 1.24, 0.62, Y0 + 0.15, "#34D399");
      this._makePartTag(micGroup, "Racet", 0.99, 0.54, 0.92, Y0 - 0.09, "#cbd5e1");

      const board = this._makeGlassBoard(rootGroup, 2.22, 0.82, 0.05, 1.84, 0.04, 1024, 380);
      this._finalizeScene(rootGroup);
      hostEl.object3D.add(rootGroup);

      this._t1 = { anvilFaceX: ANVIL_FACE_X, specMesh, clampRing, thimbleGroup, thimbleRot, board };
    },

    _redrawTopic1Board: function (calc) {
      if (!this._t1 || !this._t1.board) return;
      const { cvs, tex } = this._t1.board;
      const ctx = cvs.getContext("2d");
      const W = cvs.width, H = cvs.height;
      const en = this.lang === "en";

      this._drawBoardShell(
        ctx, W, H,
        en ? "LIVE SCALE MAGNIFIER (SLEEVE + THIMBLE)" : "KANTA ZUM SKALA LANGSUNG (LARAS + BIDAL)",
        this.isActive ? (en ? "CLAMPED (LOCKED)" : "TERAPIT SEMPURNA") : (en ? "JAW READY" : "SEDIA MENGAPIT"),
        this.isActive ? "#065f46" : "#78350f",
        this.isActive ? "#6ee7b7" : "#fde68a"
      );

      const slX = 42, slY = 88, slW = 540, slH = 195;
      ctx.fillStyle = "#e2e8f0";
      ctx.beginPath(); ctx.roundRect(slX, slY, slW, slH, 10); ctx.fill();
      ctx.strokeStyle = "#475569"; ctx.lineWidth = 3; ctx.stroke();

      const pxPerMm = 44, zeroX = slX + 44, datumY = slY + slH / 2;
      const thimbleEdgeX = zeroX + calc.measured * pxPerMm;

      ctx.save();
      ctx.beginPath(); ctx.rect(slX, slY, Math.max(20, thimbleEdgeX - slX), slH); ctx.clip();
      ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(zeroX - 18, datumY); ctx.lineTo(thimbleEdgeX, datumY); ctx.stroke();

      for (let mm = 0; mm <= 10; mm++) {
        const tx = zeroX + mm * pxPerMm;
        ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(tx, datumY); ctx.lineTo(tx, datumY - 48); ctx.stroke();
        ctx.fillStyle = (mm === Math.floor(calc.mainMm)) ? "#b45309" : "#0f172a";
        ctx.font = "bold 24px Segoe UI, sans-serif"; ctx.textAlign = "center";
        ctx.fillText(String(mm), tx, datumY - 64);

        if (mm < 10) {
          const hx = tx + pxPerMm * 0.5;
          const isLastHalf = (calc.mainMm - Math.floor(calc.mainMm) === 0.5) && (mm === Math.floor(calc.mainMm));
          ctx.strokeStyle = isLastHalf ? "#dc2626" : "#3B82F6";
          ctx.lineWidth = isLastHalf ? 4.5 : 3;
          ctx.beginPath(); ctx.moveTo(hx, datumY); ctx.lineTo(hx, datumY + 42); ctx.stroke();
          if (isLastHalf || mm === 0) {
            ctx.fillStyle = isLastHalf ? "#dc2626" : "#3B82F6";
            ctx.font = "bold 18px Segoe UI, sans-serif";
            ctx.fillText(`${mm}.5`, hx, datumY + 62);
          }
        }
      }
      ctx.restore();

      const thLeft = Math.min(slX + slW - 22, Math.max(zeroX + 18, thimbleEdgeX));
      const thRight = 975;
      ctx.fillStyle = "#cbd5e1";
      ctx.beginPath();
      ctx.moveTo(thLeft, slY - 12); ctx.lineTo(thLeft + 135, slY - 26);
      ctx.lineTo(thLeft + 135, slY + slH + 26); ctx.lineTo(thLeft, slY + slH + 12);
      ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#334155"; ctx.lineWidth = 3; ctx.stroke();

      ctx.fillStyle = "#1e293b";
      ctx.beginPath(); ctx.roundRect(thLeft + 135, slY - 26, Math.max(40, thRight - (thLeft + 135)), slH + 52, [0, 14, 14, 0]); ctx.fill();
      ctx.strokeStyle = "#475569"; ctx.stroke();

      ctx.save();
      ctx.beginPath(); ctx.rect(thLeft, slY - 18, 134, slH + 36); ctx.clip();
      const pxPerDiv = 22, curDiv = Math.round(calc.thimbleMm * 100);
      for (let off = -5; off <= 5; off++) {
        const dVal = ((curDiv + off) % 50 + 50) % 50;
        const dy = datumY - off * pxPerDiv;
        const isAligned = (off === 0);
        ctx.strokeStyle = isAligned ? "#dc2626" : "#0f172a";
        ctx.lineWidth = isAligned ? 4.5 : (dVal % 5 === 0 ? 3 : 2);
        ctx.beginPath(); ctx.moveTo(thLeft, dy); ctx.lineTo(thLeft + (dVal % 5 === 0 || isAligned ? 54 : 34), dy); ctx.stroke();
        if (dVal % 5 === 0 || isAligned) {
          ctx.fillStyle = isAligned ? "#dc2626" : "#0f172a";
          ctx.font = isAligned ? "bold 28px monospace" : "bold 21px Segoe UI, sans-serif";
          ctx.textAlign = "left"; ctx.textBaseline = "middle";
          ctx.fillText(String(dVal), thLeft + 62, dy);
        }
      }
      ctx.restore();

      ctx.fillStyle = "#dc2626"; ctx.font = "bold 20px Segoe UI, sans-serif"; ctx.textAlign = "left";
      ctx.fillText("◀ DATUM", thLeft + 148, datumY - 12);
      ctx.fillStyle = "#34D399"; ctx.font = "bold 24px monospace";
      ctx.fillText(`${calc.thimbleDiv} × 0.01 = ${calc.thimbleMm.toFixed(2)}`, thLeft + 148, datumY + 22);

      ctx.fillStyle = "#0f172a";
      ctx.beginPath(); ctx.roundRect(30, 314, W - 60, 52, 14); ctx.fill();
      ctx.strokeStyle = "#16223A"; ctx.lineWidth = 2; ctx.stroke();
      const errNote = calc.zeroErr !== 0 ? `  − (${calc.zeroErr >= 0 ? "+" : ""}${calc.zeroErr.toFixed(2)} ralat)` : "";
      ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = "bold 25px Segoe UI, sans-serif"; ctx.fillStyle = "#FABE24";
      ctx.fillText(
        en ? `Main ${calc.mainMm.toFixed(1)} mm + Thimble ${calc.thimbleMm.toFixed(2)} mm${errNote} = ${calc.actual.toFixed(2)} mm`
           : `Skala Utama ${calc.mainMm.toFixed(1)} mm + Bidal ${calc.thimbleMm.toFixed(2)} mm${errNote} = ${calc.actual.toFixed(2)} mm`,
        W / 2, 340
      );
      tex.needsUpdate = true;
    },

    // =========================================================================
    // TOPIK 2: KINEMATIK UJIAN BREK DINAMIK & CAKERA BREK REALISTIK PBR
    // =========================================================================
    _buildTopic2Scene: function (hostEl) {
      const rootGroup = new THREE.Group();
      const env = this._getStudioEnv();
      this._addStudioLights(rootGroup);

      // ===== SKALA: kenderaan & lorong pada 1:23; paksi jarak dimampatkan =====
      const S2 = 1 / 23;
      const TRACK_X0 = -1.10, TRACK_LEN = 2.15, TRACK_W = 0.36, ROAD_Y = 0.42;
      const S_MAX = (35 * 35) / (2 * 5.0);   // 122.5 m — jarak maksimum trek

      const chromeMat = new THREE.MeshStandardMaterial({ color: 0xdde5ee, metalness: 0.94, roughness: 0.15, envMap: env, envMapIntensity: 1.5 });
      const steelMat = new THREE.MeshStandardMaterial({ color: 0x2b3444, metalness: 0.78, roughness: 0.34, envMap: env });
      const darkMat = new THREE.MeshStandardMaterial({ color: 0x141a24, metalness: 0.55, roughness: 0.55, envMap: env });

      this._makeBoltedBench(rootGroup, 2.48, 1.02);

      // ---- Jalur ujian asfalt (papak gelap) ----
      const deckH = ROAD_Y - 0.07;
      const deck = new THREE.Mesh(new THREE.BoxGeometry(TRACK_LEN + 0.10, deckH, TRACK_W + 0.12), steelMat);
      deck.position.set((TRACK_X0 + TRACK_X0 + TRACK_LEN) / 2, 0.07 + deckH / 2, 0);
      const deckTrim = new THREE.Mesh(
        new THREE.BoxGeometry(TRACK_LEN + 0.12, 0.014, TRACK_W + 0.14),
        new THREE.MeshStandardMaterial({ color: 0x3b4a5e, metalness: 0.65, roughness: 0.38, envMap: env })
      );
      deckTrim.position.set((TRACK_X0 + TRACK_X0 + TRACK_LEN) / 2, ROAD_Y - 0.009, 0);
      rootGroup.add(deck, deckTrim);

      // Tekstur permukaan: tanda lorong + pembaris meter
      const rdCvs = document.createElement("canvas");
      rdCvs.width = 2048; rdCvs.height = 320;
      const rctx = rdCvs.getContext("2d");
      rctx.fillStyle = "#333944"; rctx.fillRect(0, 0, 2048, 320);
      for (let i = 0; i < 2600; i++) {
        const rx = (i * 73) % 2048, ry = (i * 151) % 320;
        const sh = 44 + (i % 22);
        rctx.fillStyle = `rgb(${sh},${sh + 3},${sh + 7})`;
        rctx.fillRect(rx, ry, 2, 2);
      }
      // garisan tepi
      rctx.fillStyle = "rgba(226,232,240,0.85)";
      rctx.fillRect(0, 12, 2048, 7);
      rctx.fillRect(0, 301, 2048, 7);
      // garisan tengah putus-putus
      rctx.fillStyle = "rgba(226,232,240,0.55)";
      for (let dx = 26; dx < 2048; dx += 96) rctx.fillRect(dx, 156, 54, 6);
      // penanda meter
      rctx.textAlign = "center";
      for (let mm = 0; mm <= 125; mm += 25) {
        const px = (mm / S_MAX) * 2048;
        rctx.fillStyle = "#FABE24";
        rctx.fillRect(px - 2, 246, 4, 48);
        rctx.fillStyle = "#FABE24";
        rctx.font = "bold 34px monospace";
        rctx.fillText(`${mm}m`, px, 232);
      }

      const roadTop = new THREE.Mesh(
        new THREE.PlaneGeometry(TRACK_LEN, TRACK_W),
        new THREE.MeshStandardMaterial({ map: this._makeTex(rdCvs), roughness: 0.78, metalness: 0.1 })
      );
      roadTop.rotation.x = -Math.PI / 2;
      roadTop.position.set(TRACK_X0 + TRACK_LEN / 2, ROAD_Y + 0.004, 0);
      rootGroup.add(roadTop);

      // ---- Kesan tayar (skid) ----
      const skidGroup = new THREE.Group();
      const skidDarkMat = new THREE.MeshBasicMaterial({ color: 0x07090d, transparent: true, opacity: 0.7 });
      [-0.042, 0.042].forEach((sz) => {
        const sl = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.022), skidDarkMat);
        sl.rotation.x = -Math.PI / 2;
        sl.position.set(0, 0.001, sz);
        skidGroup.add(sl);
      });
      skidGroup.position.set(TRACK_X0, ROAD_Y, 0);
      skidGroup.scale.x = 0.01;
      rootGroup.add(skidGroup);

      // ---- Gerbang pengukur masa jenis rasuk rendah (bukan tiang tinggi) ----
      const makeBeamGate = (colHex, emHex) => {
        const gg = new THREE.Group();
        [-TRACK_W / 2 - 0.03, TRACK_W / 2 + 0.03].forEach((pz) => {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.13, 0.022), steelMat);
          post.position.set(0, 0.065, pz);
          const foot = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.012, 0.05), steelMat);
          foot.position.set(0, 0.006, pz);
          gg.add(post, foot);
        });
        const beam = new THREE.Mesh(
          new THREE.BoxGeometry(0.012, 0.012, TRACK_W),
          new THREE.MeshBasicMaterial({ color: colHex })
        );
        beam.position.set(0, 0.115, 0);
        const led = new THREE.Mesh(
          new THREE.BoxGeometry(0.016, 0.016, 0.03),
          new THREE.MeshStandardMaterial({ color: colHex, emissive: emHex, emissiveIntensity: 1.0 })
        );
        led.position.set(0, 0.128, 0);
        gg.add(beam, led);
        return gg;
      };
      const startGate = makeBeamGate(0xFABE24, 0xd99a00);
      startGate.position.set(TRACK_X0, ROAD_Y, 0);
      rootGroup.add(startGate);

      const stopGate = makeBeamGate(0x34D399, 0x10b981);
      stopGate.position.set(TRACK_X0 + TRACK_LEN * 0.5, ROAD_Y, 0);
      rootGroup.add(stopGate);

      // ---- Meter halaju kecil di tepi trek ----
      const speedo = this._makeDialGauge(0.085, "HALAJU", "m/s", 40);
      speedo.group.position.set(TRACK_X0 + 0.10, ROAD_Y + 0.10, TRACK_W / 2 + 0.16);
      speedo.setFraction(25 / 40);
      const speedoPost = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.10, 12), steelMat);
      speedoPost.position.set(TRACK_X0 + 0.10, ROAD_Y + 0.05, TRACK_W / 2 + 0.16);
      rootGroup.add(speedo.group, speedoPost);

      // ---- Rasuk dimensi jarak brek ----
      const dimBeam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.008, 0.008, 1.0, 10),
        new THREE.MeshBasicMaterial({ color: 0xFABE24 })
      );
      dimBeam.rotation.z = Math.PI / 2;
      dimBeam.position.set(TRACK_X0 + 0.3, ROAD_Y + 0.055, TRACK_W / 2 + 0.10);
      rootGroup.add(dimBeam);

      // ---- Kereta ujian pada skala 1:23 (4.5 m -> 0.20 m) ----
      const carObj = this._createSedanMesh(0xb91c1c, 0.225);
      carObj.group.position.set(TRACK_X0, ROAD_Y, 0);
      rootGroup.add(carObj.group);

      this._makePartTag(rootGroup, "Mula brek (u)", TRACK_X0, 0.78, TRACK_X0, ROAD_Y + 0.10, "#FABE24");
      this._makePartTag(rootGroup, "Jarak brek (s)", 0.10, 0.62, 0.10, ROAD_Y + 0.04, "#F59E0B");

      const board = this._makeGlassBoard(rootGroup, 2.24, 0.80, 0, 1.28, 0.03, 1024, 365);
      this._finalizeScene(rootGroup);
      hostEl.object3D.add(rootGroup);

      this._t2 = { carObj, skidGroup, stopGate, dimBeam, speedo, board, trackX0: TRACK_X0, trackLen: TRACK_LEN, sMax: S_MAX };
    },

    _redrawTopic2Board: function (calc) {
      if (!this._t2 || !this._t2.board) return;
      const { cvs, tex } = this._t2.board;
      const ctx = cvs.getContext("2d");
      const W = cvs.width, H = cvs.height;
      const en = this.lang === "en";

      this._drawBoardShell(
        ctx, W, H,
        en ? "BRAKING KINEMATICS: v–t GRAPH & STOPPING DISTANCE" : "KINEMATIK BREK: GRAF v–t & JARAK BERHENTI (s)",
        this.isActive ? (en ? "BRAKE DISCS ENGAGED" : "CAKERA BREK MENCENGKAM") : (en ? "READY AT u" : "SEDIA PADA HALAJU u"),
        this.isActive ? "#7f1d1d" : "#16223A",
        this.isActive ? "#fca5a5" : "#93C5FD"
      );

      const gx = 78, gy = 82, gw = 430, gh = 186;
      ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
      ctx.beginPath(); ctx.roundRect(gx - 38, gy - 8, gw + 64, gh + 40, 12); ctx.fill();

      const yZero = gy + gh - 18, yTop = gy + 16 + (1 - calc.u / 35) * 102;
      const xZero = gx + 12, xEnd = gx + 60 + (calc.stopTime / 7) * (gw - 90);

      ctx.fillStyle = "rgba(250, 190, 36, 0.28)";
      ctx.beginPath(); ctx.moveTo(xZero, yZero); ctx.lineTo(xZero, yTop); ctx.lineTo(xEnd, yZero); ctx.closePath(); ctx.fill();

      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(xZero, gy); ctx.lineTo(xZero, yZero); ctx.lineTo(gx + gw, yZero); ctx.stroke();

      ctx.strokeStyle = "#F59E0B"; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(xZero, yTop); ctx.lineTo(xEnd, yZero); ctx.stroke();

      ctx.fillStyle = "#FABE24"; ctx.font = "bold 20px monospace"; ctx.textAlign = "right";
      ctx.fillText(`${calc.u}`, xZero - 8, yTop + 6);
      ctx.fillStyle = "#cbd5e1"; ctx.font = "bold 17px Segoe UI, sans-serif";
      ctx.fillText("v(m/s)", xZero - 6, gy + 12);
      ctx.textAlign = "center";
      ctx.fillText(`t = ${calc.stopTime.toFixed(1)} s`, xEnd, yZero + 20);
      ctx.fillStyle = "#FABE24"; ctx.font = "bold 21px Segoe UI, sans-serif";
      ctx.fillText(`Luas = s = ${calc.dist.toFixed(1)} m`, (xZero + xEnd) / 2 + 28, (yZero + yTop) / 2 + 10);

      ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
      ctx.beginPath(); ctx.roundRect(560, 74, 430, 212, 14); ctx.fill();
      ctx.strokeStyle = "#10b981"; ctx.lineWidth = 2.5; ctx.stroke();

      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 18px Segoe UI, sans-serif"; ctx.textAlign = "left";
      ctx.fillText(en ? "BRAKING DATA (EXAMPLE 2.2):" : "DATA UJIAN BREK (CONTOH 2.2):", 584, 106);
      ctx.fillStyle = "#f8fafc"; ctx.font = "bold 21px monospace";
      ctx.fillText(`u = ${calc.u.toFixed(0)} m/s   |   v = 0 m/s`, 584, 142);
      ctx.fillText(`a = −${calc.a.toFixed(1)} m/s² |   t = ${calc.stopTime.toFixed(1)} s`, 584, 174);

      ctx.fillStyle = "#064e3b";
      ctx.beginPath(); ctx.roundRect(582, 198, 386, 68, 12); ctx.fill();
      ctx.fillStyle = "#34D399"; ctx.font = "bold 24px monospace"; ctx.textAlign = "center";
      ctx.fillText(`s = u² / 2|a| = ${calc.dist.toFixed(1)} m`, 775, 233);

      ctx.fillStyle = "#FABE24"; ctx.font = "bold 20px Segoe UI, sans-serif";
      ctx.fillText(
        en ? "High initial velocity needs longer braking distance to stop!" : "Halaju awal tinggi perlukan jarak membrek lebih jauh untuk berhenti!",
        W / 2, 326
      );
      tex.needsUpdate = true;
    },

    // =========================================================================
    // TOPIK 3: LIF UJI DAYA NORMAL & BEBAN KALIBRASI 60 KG REALISTIK PBR
    // =========================================================================
    _buildTopic3Scene: function (hostEl) {
      const rootGroup = new THREE.Group();
      const env = this._getStudioEnv();
      this._addStudioLights(rootGroup);

      // ===== SKALA REALISTIK: 1 unit model = 3.0 m sebenar =====
      // Kabin lif 1.74 x 2.16 x 1.44 m -> 0.58 x 0.72 x 0.48 unit
      const S3 = 1 / 3.0;
      const CW = 1.74 * S3, CH = 2.16 * S3, CD = 1.44 * S3;

      const steelMat = new THREE.MeshStandardMaterial({ color: 0x2b3444, metalness: 0.75, roughness: 0.36, envMap: env, envMapIntensity: 1.2 });
      const panelMat = new THREE.MeshStandardMaterial({ color: 0x3a465a, metalness: 0.55, roughness: 0.46, envMap: env, envMapIntensity: 1.0 });
      const chromeMat = new THREE.MeshStandardMaterial({ color: 0xdde5ee, metalness: 0.94, roughness: 0.15, envMap: env, envMapIntensity: 1.5 });
      const brassMat = new THREE.MeshStandardMaterial({ color: 0xb98a48, metalness: 0.85, roughness: 0.24, envMap: env, envMapIntensity: 1.35 });
      const darkMat = new THREE.MeshStandardMaterial({ color: 0x1a2029, metalness: 0.6, roughness: 0.52, envMap: env });

      this._makeBoltedBench(rootGroup, 1.86, 1.04);

      // ===== TAPAK ACI + PENAMPAN HIDRAULIK =====
      const pit = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.032, 0.64), darkMat);
      pit.position.set(0, 0.088, 0);
      rootGroup.add(pit);
      [-0.20, 0.20].forEach((bx) => {
        const bufBase = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.05, 0.028, 16), brassMat);
        bufBase.position.set(bx, 0.118, 0);
        const bufRod = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.05, 12), chromeMat);
        bufRod.position.set(bx, 0.157, 0);
        rootGroup.add(bufBase, bufRod);
      });

      // ===== TIANG H-BEAM + REL PANDUAN + PENDAKAP =====
      const colH = 1.40;
      const colY = 0.075 + colH / 2;
      const railX = CW / 2 + 0.03;
      [-0.60, 0.60].forEach((px) => {
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.07, colH, 0.09), steelMat);
        col.position.set(px, colY, 0);
        rootGroup.add(col);

        const sgn = px < 0 ? -1 : 1;
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.022, colH - 0.05, 0.022), chromeMat);
        rail.position.set(sgn * railX, colY, 0);
        rootGroup.add(rail);

        [0.22, 0.76, 1.30].forEach((by) => {
          const brk = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(px - sgn * railX), 0.022, 0.028), darkMat);
          brk.position.set((px + sgn * railX) / 2, by, 0);
          rootGroup.add(brk);
        });
      });

      const headerY = 1.52;
      const header = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.07, 0.16), steelMat);
      header.position.set(0, headerY, 0);
      rootGroup.add(header);

      // ===== TAKAL TARIKAN + MOTOR =====
      const sheaveY = 1.45;
      const sheave = new THREE.Group();
      sheave.position.set(0, sheaveY, 0);
      const sheaveWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.04, 28), chromeMat);
      sheaveWheel.rotation.x = Math.PI / 2;
      const sheaveHub = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.05, 14), brassMat);
      sheaveHub.rotation.x = Math.PI / 2;
      const sheaveMark = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.145, 0.043), brassMat);
      sheave.add(sheaveWheel, sheaveHub, sheaveMark);
      rootGroup.add(sheave);

      const motor = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.11, 0.11), darkMat);
      motor.position.set(0.42, 1.50, 0);
      const motorShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.10, 12), chromeMat);
      motorShaft.rotation.z = Math.PI / 2;
      motorShaft.position.set(0.33, 1.50, 0);
      rootGroup.add(motor, motorShaft);

      // ===== KABEL KABIN + PEMBERAT IMBANG =====
      const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 1, 8), chromeMat);
      rootGroup.add(cable);
      const cwCable = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 1, 8), chromeMat);
      rootGroup.add(cwCable);
      const cwRail = new THREE.Mesh(new THREE.BoxGeometry(0.018, 1.18, 0.018), chromeMat);
      cwRail.position.set(0.46, 0.74, -0.12);
      rootGroup.add(cwRail);
      const counterweight = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.24, 0.08), darkMat);
      rootGroup.add(counterweight);

      // ===== KABIN LIF (potongan terbuka di hadapan) =====
      const baseY = 0.44;
      const cabin = new THREE.Group();
      cabin.position.set(0, baseY, 0);

      const floor = new THREE.Mesh(new THREE.BoxGeometry(CW, 0.03, CD), steelMat);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(CW, 0.03, CD), steelMat);
      roof.position.y = CH;
      const backWall = new THREE.Mesh(new THREE.BoxGeometry(CW, CH, 0.015), panelMat);
      backWall.position.set(0, CH / 2, -CD / 2);
      const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.015, CH, CD), panelMat);
      leftWall.position.set(-CW / 2, CH / 2, 0);
      const rightWall = leftWall.clone();
      rightWall.position.x = CW / 2;
      const roofLed = new THREE.Mesh(new THREE.BoxGeometry(CW * 0.7, 0.006, CD * 0.55), new THREE.MeshBasicMaterial({ color: 0xe8f2ff }));
      roofLed.position.y = CH - 0.018;
      cabin.add(floor, roof, backWall, leftWall, rightWall, roofLed);

      [-CW / 2 + 0.014, CW / 2 - 0.014].forEach((px) => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.024, CH, 0.024), steelMat);
        post.position.set(px, CH / 2, CD / 2 - 0.012);
        cabin.add(post);
      });
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(CW, 0.024, 0.024), steelMat);
      lintel.position.set(0, CH - 0.012, CD / 2 - 0.012);
      cabin.add(lintel);

      // Kasut rel panduan
      [-CW / 2 - 0.008, CW / 2 + 0.008].forEach((sx) => {
        const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.07, 0.045), darkMat);
        shoe.position.set(sx, 0.09, 0);
        cabin.add(shoe);
      });

      // Penimbang lantai digital
      const scaleDeck = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.018, 0.22), chromeMat);
      scaleDeck.position.set(0, 0.024, 0.01);
      cabin.add(scaleDeck);

      // Beban kalibrasi 60 kg
      const massBlock = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.28, 0.17), new THREE.MeshStandardMaterial({ color: 0x55637a, metalness: 0.7, roughness: 0.4, envMap: env, envMapIntensity: 1.1 }));
      massBlock.position.set(0, 0.17, 0.01);
      cabin.add(massBlock);

      const mCvs = document.createElement("canvas");
      mCvs.width = 160; mCvs.height = 64;
      const mctx = mCvs.getContext("2d");
      mctx.fillStyle = "#0b1119"; mctx.fillRect(0, 0, 160, 64);
      mctx.strokeStyle = "#FABE24"; mctx.lineWidth = 4; mctx.strokeRect(3, 3, 154, 58);
      mctx.fillStyle = "#FABE24"; mctx.font = "bold 30px monospace"; mctx.textAlign = "center"; mctx.textBaseline = "middle";
      mctx.fillText("60 kg", 80, 32);
      const massBadge = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.052), new THREE.MeshBasicMaterial({ map: this._makeTex(mCvs) }));
      massBadge.position.set(0, 0.185, 0.096);
      cabin.add(massBadge);

      // Anak panah R (naik) & W (turun) pada beban
      const arrowR = this._makeArrow3D(0x4ade80, 0x16a34a);
      arrowR.position.set(-0.21, 0.05, 0.02);
      arrowR.scale.set(1, 0.32, 1);
      const arrowW = this._makeArrow3D(0xf87171, 0xdc2626);
      arrowW.position.set(0.21, 0.45, 0.02);
      arrowW.rotation.z = Math.PI;
      arrowW.scale.set(1, 0.34, 1);
      cabin.add(arrowR, arrowW);

      // Konsol LCD bacaan R pada tiang kiri (di luar bukaan pintu)
      const scaleLcd = this._makeDigitalLcd(0.20, 0.075, "R (N)", "#34D399");
      scaleLcd.group.position.set(-0.335, 0.62, CD / 2 + 0.02);
      scaleLcd.update("588.6 N", "a = 0.0 m/s²");
      cabin.add(scaleLcd.group);

      // Lampu kabin supaya dalaman kelihatan
      const cabinLight = new THREE.PointLight(0xffe9c4, 8.0, 1.2, 2);
      cabinLight.position.set(0, CH - 0.08, 0.04);
      cabin.add(cabinLight);

      rootGroup.add(cabin);

      this._makePartTag(rootGroup, "Daya Normal (R)", -0.92, 1.14, -0.24, 0.92, "#34D399");
      this._makePartTag(rootGroup, "Beban 60 kg (W)", 0.92, 1.14, 0.26, 0.72, "#f87171");

      const board = this._makeGlassBoard(rootGroup, 2.22, 0.76, 0, 2.02, 0.04, 1024, 350);
      this._finalizeScene(rootGroup);
      hostEl.object3D.add(rootGroup);

      this._t3 = {
        cabin, cable, cwCable, counterweight, sheave, scaleLcd, arrowR, arrowW, board,
        baseY, cabinH: CH, sheaveY
      };
    },

    _redrawTopic3Board: function (calc) {
      if (!this._t3 || !this._t3.board) return;
      if (this._t3.scaleLcd) {
        this._t3.scaleLcd.update(`${calc.R.toFixed(1)} N`, `a = ${calc.a >= 0 ? "+" : ""}${calc.a.toFixed(1)} m/s²`);
      }
      const { cvs, tex } = this._t3.board;
      const ctx = cvs.getContext("2d");
      const W = cvs.width, H = cvs.height;
      const en = this.lang === "en";

      let stMs = "PEGUN (a = 0)", stEn = "AT REST (a = 0)", stBg = "#16223A", stFg = "#93c5fd";
      if (calc.a > 0) { stMs = "MEMECUT NAIK"; stEn = "ACCEL UPWARD"; stBg = "#065f46"; stFg = "#6ee7b7"; }
      else if (calc.a < 0) { stMs = "MEMECUT TURUN"; stEn = "ACCEL DOWNWARD"; stBg = "#7c2d12"; stFg = "#fdba74"; }

      this._drawBoardShell(
        ctx, W, H,
        en ? "ELEVATOR FLOOR SCALE & NORMAL FORCE (R)" : "PENIMBANG LANTAI DIGITAL & DAYA NORMAL (R)",
        en ? stEn : stMs, stBg, stFg
      );

      ctx.fillStyle = "#042f2e";
      ctx.beginPath(); ctx.roundRect(38, 84, 420, 175, 14); ctx.fill();
      ctx.strokeStyle = "#10b981"; ctx.lineWidth = 3; ctx.stroke();

      ctx.fillStyle = "#6ee7b7"; ctx.font = "bold 20px Segoe UI, sans-serif"; ctx.textAlign = "left";
      ctx.fillText(en ? "SCALE READING (R):" : "BACAAN PENIMBANG (R):", 62, 118);
      ctx.fillStyle = "#34D399"; ctx.font = "bold 60px monospace"; ctx.textAlign = "center";
      ctx.fillText(`${calc.R.toFixed(1)} N`, 248, 178);
      const feel = calc.R > calc.W + 1 ? (en ? "Feels HEAVIER (R > W)" : "Terasa Lebih Berat (R > W)")
                 : calc.R < calc.W - 1 ? (en ? "Feels LIGHTER (R < W)" : "Terasa Lebih Ringan (R < W)")
                 : (en ? "Normal Weight (R = W)" : "Berat Sebenar (R = W)");
      ctx.fillStyle = "#FABE24"; ctx.font = "bold 20px Segoe UI, sans-serif";
      ctx.fillText(feel, 248, 232);

      ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
      ctx.beginPath(); ctx.roundRect(485, 84, 500, 175, 14); ctx.fill();
      ctx.strokeStyle = "#334155"; ctx.lineWidth = 2; ctx.stroke();

      const drawBar = (yBar, lbl, valN, col) => {
        ctx.fillStyle = "#cbd5e1"; ctx.font = "bold 19px Segoe UI, sans-serif"; ctx.textAlign = "left";
        ctx.fillText(lbl, 508, yBar);
        ctx.fillStyle = "#1e293b"; ctx.fillRect(508, yBar + 12, 340, 26);
        const bw = Math.min(340, (valN / 900) * 340);
        ctx.fillStyle = col; ctx.fillRect(508, yBar + 12, bw, 26);
        ctx.fillStyle = col; ctx.font = "bold 21px monospace"; ctx.textAlign = "left";
        ctx.fillText(`${valN.toFixed(1)} N`, 862, yBar + 31);
      };
      drawBar(114, `Berat Sebenar W = mg:`, calc.W, "#f87171");
      drawBar(192, `Daya Normal R = m(g+a):`, calc.R, "#34D399");

      ctx.fillStyle = "#FABE24"; ctx.font = "bold 23px monospace"; ctx.textAlign = "center";
      ctx.fillText(
        `R = ${calc.m} × (9.81 ${calc.a >= 0 ? "+" : ""}${calc.a.toFixed(1)}) = ${calc.R.toFixed(1)} N`,
        W / 2, 308
      );
      tex.needsUpdate = true;
    },

    // =========================================================================
    // TOPIK 4: LANDASAN TENAGA KEABADIAN KELULI BERKEMBAR REALISTIK PBR
    // =========================================================================
    _buildTopic4Scene: function (hostEl) {
      const rootGroup = new THREE.Group();
      const env = this._getStudioEnv();
      this._addStudioLights(rootGroup);

      // ===== SKALA REALISTIK: 1 unit model = 23 m sebenar =====
      // Geometri trek dibina bagi h = 30 m, kemudian diskalakan-Y ikut h sebenar.
      const S4 = 1 / 23;
      const GAUGE = 1.2 * S4;
      const railR = 0.16 * S4;
      const spineR = 0.34 * S4;
      const BENCH_Y = 0.075;

      const railMat = new THREE.MeshStandardMaterial({ color: 0x1f5f8b, metalness: 0.82, roughness: 0.28, envMap: env, envMapIntensity: 1.4 });
      const spineMat = new THREE.MeshStandardMaterial({ color: 0x93a2b4, metalness: 0.9, roughness: 0.22, envMap: env, envMapIntensity: 1.4 });
      const steelMat = new THREE.MeshStandardMaterial({ color: 0x2b3444, metalness: 0.75, roughness: 0.38, envMap: env, envMapIntensity: 1.1 });
      const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.94, roughness: 0.14, envMap: env, envMapIntensity: 1.5 });
      const darkMat = new THREE.MeshStandardMaterial({ color: 0x1a2029, metalness: 0.6, roughness: 0.5, envMap: env });

      this._makeBoltedBench(rootGroup, 2.42, 0.92);

      // ---- Kumpulan trek: asal pada permukaan bangku, diskalakan-Y ikut h ----
      const trackRoot = new THREE.Group();
      trackRoot.position.y = BENCH_Y;
      rootGroup.add(trackRoot);

      const yBaseL = 0.02;                 // lembah = 0 m
      const yPeakL = 30 / 23;              // puncak = 30 m pada skala 1:23
      const curvePts = [
        new THREE.Vector3(-1.06, yPeakL, 0),
        new THREE.Vector3(-0.80, 28 / 23, 0),
        new THREE.Vector3(-0.46, 16 / 23, 0),
        new THREE.Vector3(-0.04, yBaseL, 0),
        new THREE.Vector3(0.38, 14 / 23, 0),
        new THREE.Vector3(0.66, 20 / 23, 0),
        new THREE.Vector3(1.00, 1 / 23, 0)
      ];
      const curve = new THREE.CatmullRomCurve3(curvePts);

      // Spina utama + dua rel pada tolok sebenar
      trackRoot.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 96, spineR, 10, false), spineMat));
      [-GAUGE / 2, GAUGE / 2].forEach((rz) => {
        const railCurve = new THREE.CatmullRomCurve3(curvePts.map(pt => new THREE.Vector3(pt.x, pt.y + spineR * 0.9, rz)));
        trackRoot.add(new THREE.Mesh(new THREE.TubeGeometry(railCurve, 96, railR, 8, false), railMat));
      });

      // Pengikat silang
      for (let i = 0; i <= 34; i++) {
        const pt = curve.getPointAt(i / 34);
        const tie = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.006, GAUGE + 0.014), steelMat);
        tie.position.set(pt.x, pt.y + 0.012, 0);
        trackRoot.add(tie);
      }

      // Tiang sokongan tiub keluli (kaki kekal di atas bangku)
      for (let i = 0; i <= 16; i++) {
        const pt = curve.getPointAt(i / 16);
        const ph = pt.y - 0.008;
        if (ph < 0.03) continue;
        const pylon = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, ph, 10), steelMat);
        pylon.position.set(pt.x, ph / 2, 0);
        const foot = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.012, 0.05), steelMat);
        foot.position.set(pt.x, 0.006, 0);
        trackRoot.add(pylon, foot);
      }

      // Penampan brek magnet di hujung trek
      const endStop = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.10, GAUGE + 0.05), new THREE.MeshStandardMaterial({ color: 0xb91c1c, metalness: 0.45, roughness: 0.5 }));
      endStop.position.set(1.02, 0.15, 0);
      trackRoot.add(endStop);

      // Gerbang fotoget di lembah
      const gate = new THREE.Group();
      const gateArc = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.006, 8, 20, Math.PI), chromeMat);
      gateArc.rotation.y = Math.PI / 2;
      const gateL = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.10, 8), chromeMat);
      gateL.position.set(0, 0.05, -0.055);
      const gateR = gateL.clone();
      gateR.position.z = 0.055;
      gate.add(gateArc, gateL, gateR);
      gate.position.set(-0.04, yBaseL + 0.02, 0);
      trackRoot.add(gate);

      // ---- Pembaris ketinggian 0–30 m (tetap) + garis penanda puncak (bergerak) ----
      const rCvs = document.createElement("canvas");
      rCvs.width = 128; rCvs.height = 512;
      const rctx = rCvs.getContext("2d");
      rctx.fillStyle = "#0f172a"; rctx.fillRect(0, 0, 128, 512);
      rctx.strokeStyle = "rgba(148,163,184,0.55)"; rctx.lineWidth = 4;
      rctx.strokeRect(2, 2, 124, 508);
      rctx.font = "bold 30px monospace"; rctx.textBaseline = "middle"; rctx.textAlign = "right";
      ["30", "20", "10", "0"].forEach((t, idx) => {
        const y = 44 + idx * 142;
        rctx.strokeStyle = "#fabe24"; rctx.lineWidth = 4;
        rctx.beginPath(); rctx.moveTo(8, y); rctx.lineTo(34, y); rctx.stroke();
        rctx.fillStyle = "#e2e8f0";
        rctx.fillText(t, 112, y);
      });
      rctx.fillStyle = "#94a3b8"; rctx.font = "bold 24px monospace"; rctx.textAlign = "center";
      rctx.save(); rctx.translate(24, 300); rctx.rotate(-Math.PI / 2);
      rctx.fillText("m", 0, 0); rctx.restore();

      // Sprite sentiasa menghadap kamera — teks tidak pernah terbalik/cermin
      const heightRuler = new THREE.Sprite(new THREE.SpriteMaterial({ map: this._makeTex(rCvs), transparent: true }));
      heightRuler.scale.set(0.095, yPeakL, 1);
      heightRuler.position.set(-1.16, yPeakL / 2, 0.10);
      rootGroup.add(heightRuler);

      const peakLine = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, 0.0035, 0.0035),
        new THREE.MeshBasicMaterial({ color: 0xfabe24 })
      );
      peakLine.position.set(-1.06, BENCH_Y + yPeakL, 0.10);
      rootGroup.add(peakLine);

      // ---- Gerabak (di luar trackRoot supaya tidak gepeng) ----
      const cart = new THREE.Group();
      const carMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, metalness: 0.55, roughness: 0.32, envMap: env, envMapIntensity: 1.3 });
      const carBody = new THREE.Mesh(new THREE.BoxGeometry(0.157, 0.045, 0.096), carMat);
      carBody.position.y = 0.032;
      const carCabin = new THREE.Mesh(new THREE.BoxGeometry(0.090, 0.042, 0.088), new THREE.MeshStandardMaterial({ color: 0x14202e, metalness: 0.5, roughness: 0.2, envMap: env, envMapIntensity: 1.6 }));
      carCabin.position.set(-0.012, 0.075, 0);
      const carNose = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.030, 0.086), carMat);
      carNose.position.set(0.062, 0.022, 0);
      cart.add(carBody, carCabin, carNose);

      [-0.052, 0.052].forEach((wx) => {
        [-GAUGE / 2, GAUGE / 2].forEach((wz) => {
          const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.007, 12), darkMat);
          wh.rotation.x = Math.PI / 2;
          wh.position.set(wx, 0.012, wz);
          cart.add(wh);
        });
      });
      cart.scale.set(1.25, 1.25, 1.25);
      cart.position.set(-1.06, BENCH_Y + yPeakL, 0);
      rootGroup.add(cart);

      // ---- Konsol tiub tenaga Ep / Ek ----
      const consoleBase = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.045, 0.13), darkMat);
      consoleBase.position.set(-0.72, 0.093, 0.38);
      rootGroup.add(consoleBase);
      const makeEnergyTube = (xPos, colHex, emHex) => {
        const shell = new THREE.Mesh(
          new THREE.CylinderGeometry(0.030, 0.030, 0.34, 18, 1, true),
          new THREE.MeshStandardMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.22, envMap: env })
        );
        shell.position.set(xPos, 0.28, 0.38);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.033, 0.033, 0.014, 18), chromeMat);
        cap.position.set(xPos, 0.458, 0.38);
        const fill = new THREE.Mesh(
          new THREE.CylinderGeometry(0.022, 0.022, 1.0, 14),
          new THREE.MeshStandardMaterial({ color: colHex, emissive: emHex, emissiveIntensity: 0.5 })
        );
        fill.position.set(xPos, 0.29, 0.38);
        fill.scale.y = 0.30;
        rootGroup.add(shell, cap, fill);
        return fill;
      };
      const barEp = makeEnergyTube(-0.78, 0xfabe24, 0xd99a00);
      const barEk = makeEnergyTube(-0.66, 0x10b981, 0x049969);

      this._makePartTag(rootGroup, "Lembah (v maks)", 0.30, 0.62, -0.02, 0.14, "#3b82f6");

      const board = this._makeGlassBoard(rootGroup, 2.24, 0.78, 0, 1.88, 0.03, 1024, 355);
      this._finalizeScene(rootGroup);
      hostEl.object3D.add(rootGroup);

      this._t4 = { trackRoot, curve, cart, barEp, barEk, board, peakLine, yBaseL, yPeakL, sPos: 0 };
    },

    _redrawTopic4Board: function (calc) {
      if (!this._t4 || !this._t4.board) return;
      const { cvs, tex } = this._t4.board;
      const ctx = cvs.getContext("2d");
      const W = cvs.width, H = cvs.height;
      const en = this.lang === "en";

      this._drawBoardShell(
        ctx, W, H,
        en ? "ENERGY CONSERVATION: GRAVITATIONAL Ep ⇄ KINETIC Ek" : "KEABADIAN TENAGA: Ep GRAVITI ⇄ Ek KINETIK",
        calc.fric > 0 ? (en ? "18% FRICTION LOSS" : "GESERAN 18%") : (en ? "IDEAL TRACK" : "TANPA GESERAN"),
        calc.fric > 0 ? "#7c2d12" : "#065f46",
        calc.fric > 0 ? "#fdba74" : "#6ee7b7"
      );

      ctx.fillStyle = "rgba(15, 23, 42, 0.90)";
      ctx.beginPath(); ctx.roundRect(36, 80, 445, 185, 14); ctx.fill();
      ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = "#fbbf24"; ctx.font = "bold 22px Segoe UI, sans-serif"; ctx.textAlign = "center";
      ctx.fillText(en ? `AT PEAK (h = ${calc.h} m)` : `DI PUNCAK (h = ${calc.h} m)`, 258, 114);
      ctx.fillStyle = "#f8fafc"; ctx.font = "bold 35px monospace";
      ctx.fillText(`Ep = ${calc.EpMax.toFixed(1)} kJ`, 258, 170);
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 19px monospace";
      ctx.fillText(`mgh = 500 × 9.81 × ${calc.h}`, 258, 220);

      ctx.fillStyle = "rgba(15, 23, 42, 0.90)";
      ctx.beginPath(); ctx.roundRect(540, 80, 445, 185, 14); ctx.fill();
      ctx.strokeStyle = "#10b981"; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = "#34D399"; ctx.font = "bold 22px Segoe UI, sans-serif";
      ctx.fillText(en ? "AT VALLEY (h = 0 m)" : "DI LEMBAH (h = 0 m)", 762, 114);
      ctx.fillStyle = "#34D399"; ctx.font = "bold 35px monospace";
      ctx.fillText(`v = ${calc.vMax.toFixed(2)} m/s`, 762, 170);
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 19px monospace";
      ctx.fillText(`v_maks = √(2gh${calc.fric > 0 ? " × 0.82" : ""})`, 762, 220);

      ctx.fillStyle = "#FABE24"; ctx.font = "bold 28px Segoe UI, sans-serif";
      ctx.fillText("⇄", 510, 170);

      ctx.fillStyle = "#FABE24"; ctx.font = "bold 22px monospace";
      ctx.fillText(`mgh = ½mv²   ⇒   Ep Maks (${calc.EpMax.toFixed(1)} kJ) ➔ Ek Maks`, W / 2, 312);
      tex.needsUpdate = true;
    },

    // =========================================================================
    // TOPIK 5: MESIN HIDRAULIK TIE-ROD & TOLOK TEKANAN BOURDON REALISTIK PBR
    // =========================================================================
    _buildTopic5Scene: function (hostEl) {
      const rootGroup = new THREE.Group();
      const env = this._getStudioEnv();
      this._addStudioLights(rootGroup);

      const chromeMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.94, roughness: 0.14, envMap: env, envMapIntensity: 1.55 });
      const steelMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.78, roughness: 0.30, envMap: env, envMapIntensity: 1.3 });
      const brassMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.20, envMap: env, envMapIntensity: 1.4 });
      const rubberMat = new THREE.MeshStandardMaterial({ color: 0x090d16, metalness: 0.1, roughness: 0.8 });
      const glassMat = new THREE.MeshStandardMaterial({ color: 0xbae6fd, metalness: 0.12, roughness: 0.08, transparent: true, opacity: 0.22, depthWrite: false, envMap: env, side: THREE.DoubleSide });
      const oilMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, emissive: 0x0369a1, emissiveIntensity: 0.25, metalness: 0.2, roughness: 0.18, transparent: true, opacity: 0.78, envMap: env });

      this._makeBoltedBench(rootGroup, 2.42, 1.10);

      // Paip Tekanan Tinggi + Blok Manifold T Tengah + Nat Heksagon Loyang
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 1.24, 24), oilMat);
      pipe.rotation.z = Math.PI / 2; pipe.position.set(-0.05, 0.13, 0);
      rootGroup.add(pipe);
      [-0.36, 0.14].forEach((fx) => {
        const nut = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.07, 6), brassMat);
        nut.rotation.z = Math.PI / 2; nut.position.set(fx, 0.13, 0);
        rootGroup.add(nut);
      });

      // Tolok Tekanan Bourdon Sebenar di Tengah Manifold!
      const teeBlock = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.14), brassMat);
      teeBlock.position.set(-0.11, 0.13, 0);
      const gaugeStem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.22, 16), brassMat);
      gaugeStem.position.set(-0.11, 0.28, 0);
      const pressureGauge = this._makeDialGauge(0.16, "TEKANAN", "kPa", 300);
      pressureGauge.group.position.set(-0.11, 0.50, 0.04);
      rootGroup.add(teeBlock, gaugeStem, pressureGauge.group);

      // Silinder Hidraulik Tie-Rod Industri (4 Batang Tie-Rod Krom + Pembaris Anjakan)
      const buildTieRodCylinder = (cx, rad, h) => {
        const cyl = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, h, 32, 1, true), glassMat);
        cyl.position.set(cx, 0.14 + h / 2, 0);
        const capBot = new THREE.Mesh(new THREE.BoxGeometry(rad * 2 + 0.12, 0.05, rad * 2 + 0.12), steelMat);
        capBot.position.set(cx, 0.11, 0);
        const capTop = new THREE.Mesh(new THREE.BoxGeometry(rad * 2 + 0.12, 0.04, rad * 2 + 0.12), steelMat);
        capTop.position.set(cx, 0.14 + h, 0);
        // Lubang tengah pada capTop dengan gelang pengedap
        const gland = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.45, rad * 0.45, 0.06, 24), brassMat);
        gland.position.set(cx, 0.15 + h, 0);
        rootGroup.add(cyl, capBot, capTop, gland);

        const off = rad + 0.025;
        [[-off, -off], [off, -off], [-off, off], [off, off]].forEach(([tx, tz]) => {
          const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, h + 0.08, 12), chromeMat);
          rod.position.set(cx + tx, 0.14 + h / 2, tz);
          const nut = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.025, 6), brassMat);
          nut.position.set(cx + tx, 0.17 + h, tz);
          rootGroup.add(rod, nut);
        });
      };
      buildTieRodCylinder(-0.60, 0.095, 0.62);
      buildTieRodCylinder(0.52, 0.375, 0.72);

      const oilL = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.078, 1.0, 24), oilMat);
      oilL.position.set(-0.60, 0.38, 0); oilL.scale.y = 0.46;
      const oilR = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 1.0, 28), oilMat);
      oilR.position.set(0.52, 0.35, 0); oilR.scale.y = 0.40;
      rootGroup.add(oilL, oilR);

      // Kumpulan Omboh Kecil A1 + Tuil Pam Bengkel
      const pSmall = new THREE.Group();
      pSmall.position.set(-0.60, 0.63, 0);
      const discS = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.03, 24), chromeMat);
      const oRingS = new THREE.Mesh(new THREE.TorusGeometry(0.073, 0.006, 8, 24), rubberMat);
      oRingS.rotation.x = Math.PI / 2;
      const rodS = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.18, 16), chromeMat);
      rodS.position.y = 0.10;
      const padS = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.025, 20), brassMat);
      padS.position.y = 0.28;
      const leverArm = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.028, 0.03), steelMat);
      leverArm.position.set(-0.14, 0.30, 0); leverArm.rotation.z = 0.15;
      const arrowF1 = this._makeArrow3D(0xfde047, 0xeab308);
      arrowF1.rotation.z = Math.PI; arrowF1.scale.set(1, 0.32, 1); arrowF1.position.y = 0.70;
      pSmall.add(discS, oRingS, rodS, padS, leverArm, arrowF1);
      rootGroup.add(pSmall);

      // Kumpulan Omboh Besar A2 + Platform Keluli + Kereta Coupe
      const pLarge = new THREE.Group();
      pLarge.position.set(0.52, 0.58, 0);
      const discL = new THREE.Mesh(new THREE.CylinderGeometry(0.355, 0.355, 0.05, 32), chromeMat);
      const oRingL = new THREE.Mesh(new THREE.TorusGeometry(0.356, 0.012, 10, 32), rubberMat);
      oRingL.rotation.x = Math.PI / 2;
      const rodL = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.40, 24), chromeMat);
      rodL.position.y = 0.20;
      const deck = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.05, 0.50), steelMat);
      deck.position.y = 0.42;
      const deckTrim = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.018, 0.52), new THREE.MeshStandardMaterial({ color: 0x10b981, metalness: 0.5 }));
      deckTrim.position.y = 0.40;
      const carObj = this._createSedanMesh(0xb91c1c, 0.80);
      carObj.group.position.set(0, 0.4475, 0);
      const arrowF2 = this._makeArrow3D(0x4ade80, 0x16a34a);
      arrowF2.scale.set(1, 0.34, 1); arrowF2.position.set(0, 0.98, 0);
      pLarge.add(discL, oRingL, rodL, deck, deckTrim, carObj.group, arrowF2);
      rootGroup.add(pLarge);

      const particleMat = new THREE.MeshBasicMaterial({ color: 0xfde047 });
      const particleGeo = new THREE.SphereGeometry(0.028, 12, 10);
      for (let i = 0; i < 10; i++) {
        const m = new THREE.Mesh(particleGeo, particleMat);
        rootGroup.add(m);
        this.particles.push({ mesh: m, phase: i / 10 });
      }

      this._makePartTag(rootGroup, "Omboh Kecil A₁", -0.82, 1.36, -0.65, 1.12, "#FABE24");
      this._makePartTag(rootGroup, "Tolok Tekanan", -0.11, 0.90, -0.11, 0.66, "#FABE24");
      this._makePartTag(rootGroup, "Omboh Besar A₂", 0.96, 1.38, 0.85, 0.95, "#34D399");

      const board = this._makeGlassBoard(rootGroup, 2.24, 0.76, 0, 1.98, 0.04, 1024, 350);
      this._finalizeScene(rootGroup);
      hostEl.object3D.add(rootGroup);

      this._t5 = { oilL, oilR, pSmall, pLarge, pressureGauge, board };
    },

    _redrawTopic5Board: function (calc) {
      if (!this._t5 || !this._t5.board) return;
      if (this._t5.pressureGauge) {
        this._t5.pressureGauge.setFraction(Math.min(1, calc.pressure / 300000));
      }
      const { cvs, tex } = this._t5.board;
      const ctx = cvs.getContext("2d");
      const W = cvs.width, H = cvs.height;
      const en = this.lang === "en";

      this._drawBoardShell(
        ctx, W, H,
        en ? "PASCAL'S PRINCIPLE: HYDRAULIC FORCE MULTIPLIER" : "PRINSIP PASCAL: GANDAAN DAYA HIDRAULIK",
        this.isActive ? (en ? "PISTON PRESSED" : "OMBOH DITEKAN") : (en ? "READY TO PRESS" : "SEDIA DITEKAN"),
        this.isActive ? "#065f46" : "#16223A",
        this.isActive ? "#6ee7b7" : "#93C5FD"
      );

      ctx.fillStyle = "rgba(15, 23, 42, 0.90)";
      ctx.beginPath(); ctx.roundRect(36, 80, 300, 175, 14); ctx.fill();
      ctx.strokeStyle = "#FABE24"; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = "#FABE24"; ctx.font = "bold 20px Segoe UI, sans-serif"; ctx.textAlign = "center";
      ctx.fillText(en ? "INPUT (SMALL A₁)" : "INPUT (OMBOH KECIL A₁)", 186, 114);
      ctx.fillStyle = "#ffffff"; ctx.font = "bold 36px monospace";
      ctx.fillText(`F₁ = ${calc.f1.toFixed(0)} N`, 186, 168);
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 19px monospace";
      ctx.fillText(`Anjakan d₁ = ${calc.d1} cm`, 186, 218);

      ctx.fillStyle = "rgba(15, 23, 42, 0.90)";
      ctx.beginPath(); ctx.roundRect(362, 80, 300, 175, 14); ctx.fill();
      ctx.strokeStyle = "#FABE24"; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = "#FABE24"; ctx.font = "bold 20px Segoe UI, sans-serif";
      ctx.fillText(en ? "UNIFORM PRESSURE" : "TEKANAN SERAGAM", 512, 114);
      ctx.fillStyle = "#ffffff"; ctx.font = "bold 31px monospace";
      ctx.fillText(`${Math.round(calc.pressure).toLocaleString()} Pa`, 512, 168);
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 19px monospace";
      ctx.fillText(`P₁ = P₂ = F₁ / A₁`, 512, 218);

      ctx.fillStyle = "rgba(15, 23, 42, 0.90)";
      ctx.beginPath(); ctx.roundRect(688, 80, 300, 175, 14); ctx.fill();
      ctx.strokeStyle = "#34D399"; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = "#34D399"; ctx.font = "bold 20px Segoe UI, sans-serif";
      ctx.fillText(en ? `OUTPUT (LARGE A₂)` : `OUTPUT (BESAR A₂)`, 838, 114);
      ctx.fillStyle = "#34D399"; ctx.font = "bold 34px monospace";
      ctx.fillText(`${calc.f2.toLocaleString()} N`, 838, 168);
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 19px monospace";
      ctx.fillText(`${calc.gain}× Gandaan | d₂ = ${calc.d2.toFixed(1)} cm`, 838, 218);

      ctx.fillStyle = "#FABE24"; ctx.font = "bold 23px monospace";
      ctx.fillText(`F₁ / A₁ = F₂ / A₂   ⇒   ${calc.f1.toFixed(0)} N × ${calc.gain} = ${calc.f2.toLocaleString()} N`, W / 2, 306);
      tex.needsUpdate = true;
    },

    // =========================================================================
    // TOPIK 6: KALORIMETER KUPRUM KERATAN & TERMOKOPEL DIGITAL REALISTIK PBR
    // =========================================================================
    _buildTopic6Scene: function (hostEl) {
      const rootGroup = new THREE.Group();
      const env = this._getStudioEnv();
      this._addStudioLights(rootGroup);

      const chromeMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.94, roughness: 0.14, envMap: env, envMapIntensity: 1.5 });
      const standMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.72, roughness: 0.35, envMap: env });
      const copperMat = new THREE.MeshStandardMaterial({ color: 0xb45309, metalness: 0.88, roughness: 0.22, envMap: env, envMapIntensity: 1.45, side: THREE.DoubleSide });
      const foamMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.90, metalness: 0.05, side: THREE.DoubleSide });

      this._makeBoltedBench(rootGroup, 2.34, 1.10);

      // Kaki Retort Keluli + Pengapit Skru Loyang
      const retortRod = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.030, 1.44, 20), chromeMat);
      retortRod.position.set(-0.84, 0.78, -0.14);
      const retortArm = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.020, 0.72, 16), chromeMat);
      retortArm.rotation.z = Math.PI / 2; retortArm.position.set(-0.50, 1.44, -0.14);
      const bossClamp = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.10, 0.11), standMat);
      bossClamp.position.set(-0.84, 1.44, -0.14);
      rootGroup.add(retortRod, retortArm, bossClamp);

      // Jaket Luar Kalorimeter Kuprum Keratan 230° + Lapisan Penebat Haba Putih!
      const calX = -0.16;
      const jacket = new THREE.Mesh(
        new THREE.CylinderGeometry(0.49, 0.49, 0.82, 36, 1, true, Math.PI * 0.42, Math.PI * 1.16),
        copperMat
      );
      jacket.position.set(calX, 0.48, 0);
      const foamWall = new THREE.Mesh(
        new THREE.CylinderGeometry(0.46, 0.46, 0.80, 36, 1, true, Math.PI * 0.42, Math.PI * 1.16),
        foamMat
      );
      foamWall.position.set(calX, 0.48, 0);
      const jacketBase = new THREE.Mesh(new THREE.CylinderGeometry(0.50, 0.52, 0.06, 36), copperMat);
      jacketBase.position.set(calX, 0.09, 0);
      rootGroup.add(jacket, foamWall, jacketBase);

      // Bikar Dalam Borosilikat Bersenggat ml + Air Biru Jelas (0.8 kg)
      const beaker = new THREE.Mesh(
        new THREE.CylinderGeometry(0.41, 0.41, 0.82, 36, 1, true),
        new THREE.MeshStandardMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.26, depthWrite: false, roughness: 0.08, metalness: 0.18, envMap: env, side: THREE.DoubleSide })
      );
      beaker.position.set(calX, 0.51, 0);
      beaker.renderOrder = 3;
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.415, 0.016, 12, 36), chromeMat);
      rim.rotation.x = Math.PI / 2; rim.position.set(calX, 0.92, 0);
      const water = new THREE.Mesh(
        new THREE.CylinderGeometry(0.39, 0.39, 0.56, 32),
        new THREE.MeshStandardMaterial({ color: 0x0284c7, transparent: true, opacity: 0.68, depthWrite: false, roughness: 0.12, metalness: 0.18, envMap: env })
      );
      water.position.set(calX, 0.38, 0);
      water.renderOrder = 2;
      rootGroup.add(beaker, rim, water);

      // Silinder Jisim Ujian Logam Terlarik (LatheGeometry + Gelang Penggantung)
      const blkGrp = new THREE.Group();
      blkGrp.position.set(calX, 1.16, 0);
      const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.36, 12), chromeMat);
      wire.position.y = 0.24;
      const eyeHook = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.008, 8, 20), chromeMat);
      eyeHook.position.y = 0.12;
      const blkMat = new THREE.MeshStandardMaterial({
        color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.85, metalness: 0.72, roughness: 0.24, envMap: env, envMapIntensity: 1.4
      });
      const blkMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.22, 28), blkMat);
      blkGrp.add(wire, eyeHook, blkMesh);
      rootGroup.add(blkGrp);

      // Termometer Merkuri Kaca + Konsol Termokopel Digital Makmal
      const thGroup = new THREE.Group();
      thGroup.position.set(0.48, 0.10, 0);
      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.040, 0.040, 0.88, 24),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.55, roughness: 0.1, envMap: env })
      );
      stem.position.y = 0.52;
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.072, 24, 20), new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xb91c1c, emissiveIntensity: 0.45, envMap: env }));
      bulb.position.y = 0.07;
      const merc = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.020, 1.0, 16), new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.65 }));
      merc.position.y = 0.24; merc.scale.y = 0.28;
      thGroup.add(stem, bulb, merc);
      rootGroup.add(thGroup);

      // Konsol Termokopel Digital di Sebelah Kanan Kalorimeter
      const tempLcd = this._makeDigitalLcd(0.46, 0.22, "TERMOKOPEL AIR", "#FABE24");
      tempLcd.group.position.set(0.78, 0.28, 0.12);
      tempLcd.group.rotation.y = -0.18;
      tempLcd.update("25.0 °C", "Sedia ukur");
      rootGroup.add(tempLcd.group);

      // Wayar Kuar Termokopel keluli melengkung dari konsol masuk ke air
      const probeCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.60, 0.34, 0.10),
        new THREE.Vector3(0.32, 0.96, 0.04),
        new THREE.Vector3(0.06, 0.94, 0.0),
        new THREE.Vector3(0.06, 0.45, 0.0)
      ]);
      rootGroup.add(new THREE.Mesh(new THREE.TubeGeometry(probeCurve, 28, 0.011, 8, false), chromeMat));

      const hMat = new THREE.MeshBasicMaterial({ color: 0xfb923c });
      const hGeo = new THREE.SphereGeometry(0.026, 12, 10);
      for (let i = 0; i < 10; i++) {
        const m = new THREE.Mesh(hGeo, hMat);
        m.visible = false;
        rootGroup.add(m);
        this.particles.push({ mesh: m, angle: (i / 10) * Math.PI * 2, phase: (i % 5) / 5 });
      }

      this._makePartTag(rootGroup, "Blok 0.5 kg", -0.78, 1.15, -0.31, 1.14, "#fca5a5");
      this._makePartTag(rootGroup, "Kalorimeter Kuprum", -0.82, 0.48, -0.58, 0.44, "#fbbf24");
      this._makePartTag(rootGroup, "Termokopel", 0.78, 0.66, 0.72, 0.42, "#FABE24");

      const board = this._makeGlassBoard(rootGroup, 2.24, 0.78, 0, 1.88, 0.04, 1024, 355);
      this._finalizeScene(rootGroup);
      hostEl.object3D.add(rootGroup);

      this._t6 = { blkGrp, blkMat, merc, tempLcd, board };
    },

    _redrawTopic6Board: function (calc) {
      if (!this._t6 || !this._t6.board) return;
      if (this._t6.tempLcd) {
        const showT = this.isActive ? calc.Tf : calc.Tw;
        this._t6.tempLcd.update(`${showT.toFixed(1)} °C`, this.isActive ? "Seimbang (T_f)" : "Suhu Awal Air");
      }
      const { cvs, tex } = this._t6.board;
      const ctx = cvs.getContext("2d");
      const W = cvs.width, H = cvs.height;
      const en = this.lang === "en";

      this._drawBoardShell(
        ctx, W, H,
        en ? "CALORIMETRY: THERMAL EQUILIBRIUM CURVE" : "KALORIMETRI: LENGKUNG KESEIMBANGAN TERMA",
        this.isActive ? (en ? "EQUILIBRIUM REACHED" : "SUHU SEIMBANG") : (en ? "READY TO SUBMERGE" : "SEDIA DIRENDAM"),
        this.isActive ? "#065f46" : "#7c2d12",
        this.isActive ? "#6ee7b7" : "#fdba74"
      );

      const gx = 78, gy = 84, gw = 430, gh = 178;
      ctx.fillStyle = "rgba(15, 23, 42, 0.90)";
      ctx.beginPath(); ctx.roundRect(gx - 38, gy - 8, gw + 58, gh + 36, 12); ctx.fill();

      const yTop = gy + 16, yBot = gy + gh - 16;
      const yEq = yBot - ((calc.Tf - 20) / 350) * (yBot - yTop);
      const yBlk = yBot - ((calc.Tb - 20) / 350) * (yBot - yTop);
      const yWat = yBot - ((calc.Tw - 20) / 350) * (yBot - yTop);

      ctx.strokeStyle = "#64748b"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(gx, gy + 8); ctx.lineTo(gx, yBot); ctx.lineTo(gx + gw, yBot); ctx.stroke();

      ctx.setLineDash([6, 6]); ctx.strokeStyle = "#34D399";
      ctx.beginPath(); ctx.moveTo(gx, yEq); ctx.lineTo(gx + gw - 10, yEq); ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(gx + 6, yBlk); ctx.quadraticCurveTo(gx + 140, yEq - 14, gx + gw - 14, yEq); ctx.stroke();

      ctx.strokeStyle = "#FABE24"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(gx + 6, yWat); ctx.quadraticCurveTo(gx + 140, yEq + 8, gx + gw - 14, yEq); ctx.stroke();

      ctx.fillStyle = "#fca5a5"; ctx.font = "bold 18px monospace"; ctx.textAlign = "left";
      ctx.fillText(`Blok: ${calc.Tb}°C ↘`, gx + 14, Math.max(gy + 22, yBlk - 6));
      ctx.fillStyle = "#FABE24";
      ctx.fillText(`Air: ${calc.Tw}°C ↗`, gx + 14, yWat - 10);
      ctx.fillStyle = "#34D399"; ctx.textAlign = "right";
      ctx.fillText(`T_f = ${calc.Tf.toFixed(2)} °C`, gx + gw - 16, yEq - 10);

      ctx.fillStyle = "rgba(15, 23, 42, 0.90)";
      ctx.beginPath(); ctx.roundRect(545, 76, 444, 204, 14); ctx.fill();
      ctx.strokeStyle = "#F59E0B"; ctx.lineWidth = 2.5; ctx.stroke();

      const mName = en ? calc.metalEn : calc.metalMs;
      ctx.fillStyle = "#FABE24"; ctx.font = "bold 20px Segoe UI, sans-serif"; ctx.textAlign = "left";
      ctx.fillText(`${mName} (${calc.mb.toFixed(1)} kg) → Air (${calc.mw.toFixed(1)} kg)`, 570, 112);
      ctx.fillStyle = "#FABE24"; ctx.font = "bold 23px monospace";
      ctx.fillText(`Q = m_w c_w ΔT = ${(calc.Q / 1000).toFixed(2)} kJ`, 570, 158);
      ctx.fillStyle = "#34D399"; ctx.font = "bold 25px monospace";
      ctx.fillText(`Suhu Seimbang T_f = ${calc.Tf.toFixed(2)} °C`, 570, 214);
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 17px monospace";
      ctx.fillText("Q_hilang (Blok) = Q_serap (Air)", 570, 254);

      ctx.fillStyle = "#FABE24"; ctx.font = "bold 21px Segoe UI, sans-serif"; ctx.textAlign = "center";
      ctx.fillText(
        en ? "Heat flows from hot block to cool water until T_f matches!" : "Haba berpindah dari blok panas ke air sehingga suhu sekata!",
        W / 2, 316
      );
      tex.needsUpdate = true;
    },

    // =========================================================================
    // PEMBINA UTAMA & GELUNG ANIMASI 60FPS SIFAR-REBUILD GPU
    // =========================================================================
    _buildGeometry: function (id, root) {
      this._t1 = this._t2 = this._t3 = this._t4 = this._t5 = this._t6 = null;
      this.particles = [];
      this._initRenderPipeline();

      root.innerHTML = `
        <a-entity light="type: ambient; color: #ffffff; intensity: 0.10"></a-entity>
        <a-entity id="phys-three-root"></a-entity>
      `;

      const host = root.querySelector("#phys-three-root");
      if (!host || !window.THREE) return;

      if (id === 1) this._buildTopic1Scene(host);
      else if (id === 2) this._buildTopic2Scene(host);
      else if (id === 3) this._buildTopic3Scene(host);
      else if (id === 4) this._buildTopic4Scene(host);
      else if (id === 5) this._buildTopic5Scene(host);
      else if (id === 6) this._buildTopic6Scene(host);
    },

    startLoop: function () {
      if (this._running) return;
      this._running = true;
      let last = performance.now();

      const tick = (now) => {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        const target = this.isActive ? 1 : 0;
        const diff = target - this.progress;
        if (Math.abs(diff) > 0.001) {
          this.progress += diff * Math.min(1, dt * 3.8);
        } else {
          this.progress = target;
        }
        if (this.isActive) this.animTime += dt;

        const id = this.topicId;
        const p = this.progress;

        if (id === 1 && this._t1) {
          const mm = this.sliderVal;
          const specWidth = 0.06 + (mm / 10) * 0.24;
          const rightFaceX = this._t1.anvilFaceX + specWidth;
          const jawGap = (1 - p) * 0.085;
          this._t1.specMesh.scale.y = specWidth;
          this._t1.specMesh.position.x = this._t1.anvilFaceX + specWidth / 2;
          this._t1.thimbleGroup.position.x = rightFaceX + jawGap + 0.72;
          this._t1.thimbleRot.rotation.x = (mm / 0.5) * Math.PI * 2 + Math.PI + (1 - p) * 1.4;
          this._t1.clampRing.position.x = rightFaceX;
          this._t1.clampRing.visible = p > 0.90;
        } else if (id === 2 && this._t2) {
          const t2 = this._t2;
          // Jarak brek sebenar s = u²/(2|a|) — bukan linear dengan u
          const sNow = (this.sliderVal * this.sliderVal) / (2 * 5.0);
          const frac = Math.min(1, sNow / t2.sMax);
          const stopX = t2.trackX0 + frac * t2.trackLen;
          t2.stopGate.position.x = stopX;

          const startX = t2.trackX0;
          const travel = startX + p * (stopX - startX);
          t2.carObj.group.position.x = travel;
          const distTravelled = Math.max(0.01, travel - startX);
          t2.skidGroup.scale.x = distTravelled;
          t2.dimBeam.scale.y = Math.max(0.05, stopX - startX);
          t2.dimBeam.position.x = (startX + stopX) / 2;

          t2.carObj.brakeMat.emissiveIntensity = this.isActive ? 1.0 : 0.25;
          t2.carObj.rotorMat.emissiveIntensity = (this.isActive && p > 0.05 && p < 0.96) ? 1.1 : 0.0;
          t2.carObj.wheels.forEach(wh => { wh.rotation.z = -travel * 22.0; });
          const curVel = this.isActive ? this.sliderVal * Math.max(0, 1 - p) : this.sliderVal;
          t2.speedo.setFraction(curVel / 40);
        } else if (id === 3 && this._t3) {
          const t3 = this._t3;
          const accel = this.isActive ? this.sliderVal : 0;
          const dirn = accel === 0 ? 0 : Math.sign(accel);
          const travel = dirn * Math.abs(Math.sin(this.animTime * 1.6)) * 0.13;
          const cabinY = t3.baseY + travel;
          t3.cabin.position.y = cabinY;

          const roofY = cabinY + t3.cabinH;
          const cableLen = Math.max(0.02, t3.sheaveY - roofY);
          t3.cable.scale.y = cableLen;
          t3.cable.position.y = roofY + cableLen / 2;
          t3.sheave.rotation.z = -(cabinY - t3.baseY) / 0.075;

          const cwY = 0.96 - travel;
          t3.counterweight.position.set(0.46, cwY, -0.12);
          const cwTop = cwY + 0.12;
          const cwLen = Math.max(0.02, t3.sheaveY - cwTop);
          t3.cwCable.scale.y = cwLen;
          t3.cwCable.position.set(0.46, cwTop + cwLen / 2, -0.12);

          const mag = Math.min(1, Math.abs(accel) / 4);
          t3.arrowR.scale.y = 0.30 + mag * 0.24;
        } else if (id === 4 && this._t4) {
          const t4 = this._t4;
          // Puncak trek diskalakan ikut h sebenar (geometri dibina untuk 30 m)
          const hScale = Math.max(0.33, Math.min(1.06, this.sliderVal / 30));
          t4.trackRoot.scale.y = hScale;
          t4.peakLine.position.y = 0.075 + t4.yPeakL * hScale;
          if (t4.board && t4.board.mesh) {
            t4.board.mesh.position.y = Math.max(1.12, 0.075 + t4.yPeakL * hScale + 0.50);
          }

          const hSpan = t4.yPeakL - t4.yBaseL;
          if (this.isActive) {
            const pr = TOPICS[4].presets[this.presetIdx] || {};
            const fric = pr.friction || 0;
            const cur = t4.curve.getPointAt(t4.sPos);
            const hNow = Math.max(0, Math.min(1, (cur.y - t4.yBaseL) / hSpan));
            // v = √(2g(h_puncak − h)) — laju di lembah, hampir berhenti di puncak
            const vRel = Math.max(0.12, Math.sqrt(1 - hNow * 0.98)) * (1 - fric * 0.45);
            const hFactor = Math.sqrt(Math.max(0.25, this.sliderVal / 20));
            t4.sPos = (t4.sPos + dt * 0.30 * vRel * hFactor) % 1;
          }
          const sPos = this.isActive ? t4.sPos : 0;
          const pt = t4.curve.getPointAt(sPos);
          const tan = t4.curve.getTangentAt(sPos);
          t4.cart.position.set(pt.x, 0.075 + (pt.y + 0.016) * hScale + 0.004, 0);
          t4.cart.rotation.z = Math.atan2(tan.y * hScale, tan.x);

          const hNorm = Math.max(0.05, Math.min(1, (pt.y - t4.yBaseL) / hSpan));
          const kNorm = Math.max(0.05, 1 - hNorm * 0.95);
          t4.barEp.scale.y = hNorm * 0.30;
          t4.barEp.position.y = 0.14 + (hNorm * 0.30) / 2;
          t4.barEk.scale.y = kNorm * 0.30;
          t4.barEk.position.y = 0.14 + (kNorm * 0.30) / 2;
        } else if (id === 5 && this._t5) {
          const oilLH = 0.46 - 0.24 * p;
          const oilRH = 0.40 + 0.22 * p;
          this._t5.oilL.scale.y = oilLH; this._t5.oilL.position.y = 0.15 + oilLH / 2;
          this._t5.pSmall.position.y = 0.15 + oilLH + 0.025;
          this._t5.oilR.scale.y = oilRH; this._t5.oilR.position.y = 0.15 + oilRH / 2;
          this._t5.pLarge.position.y = 0.15 + oilRH + 0.03;

          const spd = this.isActive ? 0.55 : 0.18;
          this.particles.forEach((pt) => {
            pt.phase = (pt.phase + dt * spd) % 1;
            const t = pt.phase;
            let x = 0, y = 0.14, z = 0;
            if (t < 0.25) { x = -0.60; y = (0.15 + oilLH) - (t / 0.25) * (oilLH - 0.04); z = 0.04; }
            else if (t < 0.75) { const k = (t - 0.25) / 0.50; x = -0.65 + k * 1.20; y = 0.13; z = 0.05 * Math.sin(k * Math.PI); }
            else { x = 0.52; y = 0.13 + ((t - 0.75) / 0.25) * (oilRH - 0.04); z = 0.04; }
            pt.mesh.position.set(x, y, z);
          });
        } else if (id === 6 && this._t6) {
          this._t6.blkGrp.position.y = 1.16 - p * 0.80;
          const mh = 0.26 + p * 0.48;
          this._t6.merc.scale.y = mh;
          this._t6.merc.position.y = 0.09 + mh / 2;
          this._t6.blkMat.color.setRGB(0.94 - p * 0.48, 0.26 + p * 0.24, 0.26 + p * 0.30);
          this._t6.blkMat.emissiveIntensity = 0.85 * (1 - p);

          this.particles.forEach((pt) => {
            pt.phase = (pt.phase + dt * (this.isActive ? 0.7 : 0.15)) % 1;
            const r = 0.15 + pt.phase * 0.23 * (0.2 + p);
            const x = -0.16 + Math.cos(pt.angle) * r;
            const z = Math.sin(pt.angle) * r;
            const y = 0.38 + Math.sin(pt.phase * Math.PI) * 0.20;
            pt.mesh.visible = p > 0.2;
            pt.mesh.position.set(x, y, z);
          });
        }

        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  };
})();
