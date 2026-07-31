"use client";

import { useRef, useEffect } from "react";

/**
 * WebGL Ambient Canvas Mesh Shader
 * Deep purple, warm gold, and soft lavender fluid mesh
 * Renders a full-viewport ambient background for the hero section
 */
export default function HeroShaderCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: false });
    if (!gl) {
      // Fallback to 2D canvas if WebGL2 not available
      init2DFallback(canvas);
      return;
    }

    let animId: number;
    let startTime = Date.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    // --- Vertex Shader ---
    const vertSrc = `#version 300 es
      in vec2 a_position;
      void main() {
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    // --- Fragment Shader: Fluid Mesh Ambient ---
    const fragSrc = `#version 300 es
      precision highp float;
      uniform vec2 u_resolution;
      uniform float u_time;
      out vec4 fragColor;

      // Simplex-ish noise via hash
      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        vec2 shift = vec2(100.0);
        mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
        for (int i = 0; i < 5; i++) {
          v += a * noise(p);
          p = rot * p * 2.0 + shift;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / u_resolution;
        float t = u_time * 0.15;

        // Domain warping for fluid effect
        vec2 q = vec2(fbm(uv * 2.0 + t), fbm(uv * 2.0 + vec2(1.0) + t * 0.7));
        vec2 r = vec2(fbm(uv * 3.0 + 4.0 * q + vec2(1.7, 9.2) + t * 0.5),
                       fbm(uv * 3.0 + 4.0 * q + vec2(8.3, 2.8) + t * 0.3));
        float f = fbm(uv * 3.0 + 4.0 * r);

        // Color palette: obsidian, deep violet, gold, lavender
        vec3 obsidian = vec3(0.043, 0.035, 0.078);   // #0B0914
        vec3 violet   = vec3(0.188, 0.137, 0.322);   // #302352
        vec3 gold     = vec3(0.902, 0.769, 0.529);   // #E6C587
        vec3 lavender = vec3(0.910, 0.894, 0.941);   // #E8E4F0
        vec3 indigo   = vec3(0.055, 0.047, 0.110);   // #0E0C1C

        vec3 col = mix(obsidian, indigo, clamp(f * f * 2.0, 0.0, 1.0));
        col = mix(col, violet * 0.8, clamp(length(q) * 0.6, 0.0, 1.0));
        col = mix(col, gold * 0.3, clamp(length(r.x) * 0.5, 0.0, 1.0) * smoothstep(0.3, 0.8, f));
        col = mix(col, lavender * 0.15, clamp(length(q.y) * 0.3, 0.0, 1.0) * smoothstep(0.5, 1.0, f));

        // Subtle vignette
        float vig = 1.0 - 0.4 * length((uv - 0.5) * vec2(1.2, 1.0));
        col *= vig;

        // Gold shimmer line overlay
        float line = sin(uv.x * 30.0 + t * 3.0 + fbm(uv * 5.0) * 4.0) * 0.5 + 0.5;
        col += gold * 0.015 * smoothstep(0.95, 1.0, line);

        fragColor = vec4(col, 0.92);
      }
    `;

    // Compile shaders
    function compileShader(type: number, src: string): WebGLShader {
      const shader = gl!.createShader(type)!;
      gl!.shaderSource(shader, src);
      gl!.compileShader(shader);
      if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
        console.error("Shader compile error:", gl!.getShaderInfoLog(shader));
        gl!.deleteShader(shader);
        return null as unknown as WebGLShader;
      }
      return shader;
    }

    const vert = compileShader(gl.VERTEX_SHADER, vertSrc);
    const frag = compileShader(gl.FRAGMENT_SHADER, fragSrc);

    const program = gl.createProgram()!;
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("Program link error:", gl.getProgramInfoLog(program));
      return;
    }
    gl.useProgram(program);

    // Full-screen quad
    const quad = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);
    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    // Uniforms
    const uResLoc = gl.getUniformLocation(program, "u_resolution");
    const uTimeLoc = gl.getUniformLocation(program, "u_time");

    const render = () => {
      const elapsed = (Date.now() - startTime) / 1000;
      gl!.uniform2f(uResLoc, canvas!.width, canvas!.height);
      gl!.uniform1f(uTimeLoc, elapsed);
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      gl.deleteBuffer(buf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.85 }}
      aria-hidden="true"
    />
  );
}

/** 2D Canvas fallback for browsers without WebGL2 */
function init2DFallback(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let animId: number;
  let time = 0;

  const resize = () => {
    canvas.width = canvas.offsetWidth * window.devicePixelRatio;
    canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
  };
  resize();
  window.addEventListener("resize", resize);

  const draw = () => {
    time += 0.003;
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#0B0914";
    ctx.fillRect(0, 0, w, h);

    const blobs = [
      { cx: 0.3, cy: 0.4, r: 0.35, color: [48, 35, 82, 0.25], speed: 1.0 },
      { cx: 0.7, cy: 0.3, r: 0.3, color: [230, 197, 135, 0.08], speed: 0.7 },
      { cx: 0.5, cy: 0.7, r: 0.4, color: [232, 228, 240, 0.06], speed: 1.3 },
    ];
    for (const blob of blobs) {
      const x = w * (blob.cx + Math.sin(time * blob.speed) * 0.05);
      const y = h * (blob.cy + Math.cos(time * blob.speed * 0.8) * 0.05);
      const radius = Math.min(w, h) * blob.r;
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(0, `rgba(${blob.color.join(",")})`);
      gradient.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
    }
    animId = requestAnimationFrame(draw);
  };
  draw();
}
