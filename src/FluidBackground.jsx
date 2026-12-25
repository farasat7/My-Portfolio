import { useEffect, useRef } from 'react'

const vertexShader = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`

const fragmentShader = `
  precision highp float;
  varying vec2 v_uv;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform float u_active;
  uniform vec2 u_mouse;
  uniform vec2 u_lag;
  uniform vec2 u_trail[8];

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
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
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amplitude * noise(p);
      p = p * 2.03 + vec2(17.7, 9.2);
      amplitude *= 0.5;
    }
    return value;
  }

  float segmentDistance(vec2 p, vec2 a, vec2 b) {
    vec2 aspect = vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);
    p *= aspect;
    a *= aspect;
    b *= aspect;
    vec2 pa = p - a;
    vec2 ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.0001), 0.0, 1.0);
    return length(pa - ba * h);
  }

  void main() {
    vec2 uv = v_uv;
    float t = u_time * 0.035;
    vec2 aspectUv = uv * vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);

    // Slow, layered domain warping gives the colour field an ink-in-water motion.
    vec2 q = vec2(
      fbm(uv * 3.2 + vec2(t * 0.8, -t * 0.55)),
      fbm(uv * 3.2 + vec2(5.2, 1.3) + vec2(-t * 0.48, t * 0.7))
    );
    vec2 r = vec2(
      fbm(uv * 4.1 + q * 2.25 + vec2(t * 0.45, t * 0.28)),
      fbm(uv * 4.1 + q * 2.25 + vec2(8.3, 2.8) - t * 0.36)
    );
    vec2 warp = vec2(q.y - r.x, q.x - r.y) * 0.17;
    float smoke = fbm((uv + warp) * 5.3 + vec2(t * 0.65, -t * 0.42));
    float detail = fbm((uv + warp * 1.65) * 10.2 - vec2(t * 0.8, t * 0.5));

    float pathDistance = segmentDistance(uv, u_mouse, u_lag);
    float wake = exp(-pathDistance * 5.8);
    float cursorField = exp(-length((uv - u_mouse) * vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0)) * 3.9);
    vec2 aspect = vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);
    float trailField = 0.0;
    // Explicit indices keep uniform-array access compatible with WebGL 1 devices.
    trailField = max(trailField, exp(-length((uv - u_trail[0]) * aspect) * 5.2) * 1.00);
    trailField = max(trailField, exp(-length((uv - u_trail[1]) * aspect) * 5.2) * 0.875);
    trailField = max(trailField, exp(-length((uv - u_trail[2]) * aspect) * 5.2) * 0.750);
    trailField = max(trailField, exp(-length((uv - u_trail[3]) * aspect) * 5.2) * 0.625);
    trailField = max(trailField, exp(-length((uv - u_trail[4]) * aspect) * 5.2) * 0.500);
    trailField = max(trailField, exp(-length((uv - u_trail[5]) * aspect) * 5.2) * 0.375);
    trailField = max(trailField, exp(-length((uv - u_trail[6]) * aspect) * 5.2) * 0.250);
    trailField = max(trailField, exp(-length((uv - u_trail[7]) * aspect) * 5.2) * 0.125);

    float envelope = clamp(wake * 0.78 + cursorField * 0.36 + trailField * 0.22, 0.0, 1.0);
    float billow = smoothstep(0.24, 0.78, smoke + envelope * 0.56 + (detail - 0.5) * 0.22);
    float wisps = smoothstep(0.35, 0.82, detail + envelope * 0.36);
    float density = billow * (0.34 + wisps * 0.66) * envelope;

    // Portfolio palette: lavender, blue, teal and a restrained lime highlight.
    vec3 lavender = vec3(0.58, 0.47, 0.91);
    vec3 blue = vec3(0.25, 0.39, 0.76);
    vec3 teal = vec3(0.25, 0.66, 0.59);
    vec3 mint = vec3(0.57, 0.77, 0.37);
    vec3 peach = vec3(0.77, 0.48, 0.39);

    vec3 colour = mix(lavender, blue, smoothstep(0.18, 0.82, q.x));
    colour = mix(colour, teal, smoothstep(0.38, 0.92, r.y) * 0.62);
    colour = mix(colour, mint, smoothstep(0.58, 0.98, detail) * 0.42);
    colour = mix(colour, peach, smoothstep(0.72, 0.98, q.y) * 0.20);

    float edgeLight = smoothstep(0.36, 0.92, detail) * billow;
    colour += vec3(0.08, 0.10, 0.08) * edgeLight;
    float alpha = density * 0.42 * u_active;
    gl_FragColor = vec4(colour, alpha);
  }
`

function compileShader(gl, type, source) {
  const shader = gl.createShader(type)
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader) || 'Unknown shader compilation error'
    gl.deleteShader(shader)
    throw new Error(message)
  }
  return shader
}

function createProgram(gl) {
  const vertex = compileShader(gl, gl.VERTEX_SHADER, vertexShader)
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragmentShader)
  const program = gl.createProgram()
  gl.attachShader(program, vertex)
  gl.attachShader(program, fragment)
  gl.linkProgram(program)
  gl.deleteShader(vertex)
  gl.deleteShader(fragment)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const message = gl.getProgramInfoLog(program) || 'Unknown shader link error'
    gl.deleteProgram(program)
    throw new Error(message)
  }
  return program
}

export default function FluidBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches
    if (reducedMotion || coarsePointer) return undefined

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: false,
      powerPreference: 'low-power'
    })
    if (!gl) return undefined

    let program
    try {
      program = createProgram(gl)
    } catch (error) {
      console.warn('Fluid background could not initialise:', error)
      return undefined
    }

    const vertices = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1])
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW)
    gl.useProgram(program)

    const positionLocation = gl.getAttribLocation(program, 'a_position')
    gl.enableVertexAttribArray(positionLocation)
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0)

    const uniforms = {
      resolution: gl.getUniformLocation(program, 'u_resolution'),
      time: gl.getUniformLocation(program, 'u_time'),
      active: gl.getUniformLocation(program, 'u_active'),
      mouse: gl.getUniformLocation(program, 'u_mouse'),
      lag: gl.getUniformLocation(program, 'u_lag'),
      trail: gl.getUniformLocation(program, 'u_trail[0]')
    }

    const initial = { x: 0.5, y: 0.55 }
    const pointer = { ...initial }
    const smooth = { ...initial }
    const lag = { ...initial }
    const history = Array.from({ length: 8 }, () => ({ ...initial }))
    const trailUniform = new Float32Array(16)
    let activeTarget = 0
    let active = 0
    let historyClock = 0
    let lastPointerMove = 0
    let raf = 0
    let startTime = performance.now()
    let lastFrame = startTime
    const frameInterval = 1000 / 30
    let disposed = false

    const onPointerMove = (event) => {
      if (event.pointerType === 'touch') return
      pointer.x = Math.min(1, Math.max(0, event.clientX / window.innerWidth))
      pointer.y = 1 - Math.min(1, Math.max(0, event.clientY / window.innerHeight))
      lastPointerMove = performance.now()
      activeTarget = 1
      
    }
    const onPointerLeave = () => { activeTarget = 0 }
    const onWindowBlur = () => { activeTarget = 0 }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 0.82)
      const width = Math.max(1, Math.floor(window.innerWidth * dpr))
      const height = Math.max(1, Math.floor(window.innerHeight * dpr))
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
        gl.viewport(0, 0, width, height)
      }
      gl.uniform2f(uniforms.resolution, width, height)
    }

    const render = (now) => {
      if (disposed) return
      if (now - lastFrame < frameInterval) {
        raf = window.requestAnimationFrame(render)
        return
      }
      const dt = Math.min((now - lastFrame) / 1000, 0.05)
      lastFrame = now
      const elapsed = (now - startTime) / 1000

      // Two spring-followers create the deliberate cursor lag: a nearer flow
      // and a slower trailing current, rather than a glow glued to the pointer.
      const follow = 1 - Math.pow(1 - 0.115, dt * 60)
      const followLag = 1 - Math.pow(1 - 0.033, dt * 60)
      smooth.x += (pointer.x - smooth.x) * follow
      smooth.y += (pointer.y - smooth.y) * follow
      lag.x += (pointer.x - lag.x) * followLag
      lag.y += (pointer.y - lag.y) * followLag
      // Hide fluid when the cursor becomes idle.
if (now - lastPointerMove > 300) {
  activeTarget = 0
}

// Smoothly appear and disappear.
const activeEase = activeTarget === 1 ? 0.88 : 0.70

active += (activeTarget - active) *
  (1 - Math.pow(activeEase, dt * 60))

      historyClock += dt
      if (historyClock > 0.085) {
        historyClock = 0
        history.pop()
        history.unshift({ x: smooth.x, y: smooth.y })
      }
      for (let i = 0; i < history.length; i++) {
        trailUniform[i * 2] = history[i].x
        trailUniform[i * 2 + 1] = history[i].y
      }

      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform1f(uniforms.time, elapsed)
      gl.uniform1f(uniforms.active, active)
      gl.uniform2f(uniforms.mouse, smooth.x, smooth.y)
      gl.uniform2f(uniforms.lag, lag.x, lag.y)
      gl.uniform2fv(uniforms.trail, trailUniform)
      gl.drawArrays(gl.TRIANGLES, 0, 6)
      raf = window.requestAnimationFrame(render)
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerleave', onPointerLeave, { passive: true })
    window.addEventListener('blur', onWindowBlur)
    raf = window.requestAnimationFrame(render)

    return () => {
      disposed = true
      window.cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('blur', onWindowBlur)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    }
  }, [])

  return <canvas ref={canvasRef} className="fluid-background" aria-hidden="true" />
}
