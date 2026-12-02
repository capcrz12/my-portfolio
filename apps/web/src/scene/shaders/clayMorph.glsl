// Uniforms y funciones de morphing compartidos por meshes y points.
// Con CLAY_ID se elige el índice de bolita (instancia o vértice).
#ifndef CLAY_ID
#define CLAY_ID gl_InstanceID
#endif
uniform sampler2D uShapes;
uniform int uFrom;
uniform int uTo;
uniform float uT;
uniform float uFall;
uniform float uTime;
uniform float uBreath;
uniform vec3 uPointer;
uniform float uPointerForce;
uniform float uPointerRadius;
uniform float uBeadSize;
uniform float uShapeScale[CLAY_SHAPES];
uniform float uSpringFreq;
uniform float uSpringDamp;
uniform float uScatter;
uniform vec3 uFlight;
uniform int uTexWidth;
uniform int uRows;
attribute float aSeed;
attribute float aScale;

// Color propio de la forma y cuánto pesa frente al color de la paleta de la bolita.
vec3 clayToneColor = vec3(1.0);
float clayToneMix = 0.0;

// xyz: posición; w: color RGB empaquetado como entero, o -1 si la forma usa la paleta.
vec4 clayShapeTexel(int shape, int i) {
  ivec2 c = ivec2(i % uTexWidth, i / uTexWidth + shape * uRows);
  return texelFetch(uShapes, c, 0);
}

vec3 clayUnpackColor(float w) {
  vec3 srgb = vec3(floor(w / 65536.0), mod(floor(w / 256.0), 256.0), mod(w, 256.0)) / 255.0;
  return pow(srgb, vec3(2.2));
}

float claySpring(float x) {
  if (x <= 0.0) return 0.0;
  if (x >= 1.0) return 1.0;
  return 1.0 - exp(-uSpringDamp * x) * cos(uSpringFreq * x);
}

float clayBounce(float x) {
  const float n1 = 7.5625;
  const float d1 = 2.75;
  if (x < 1.0 / d1) return n1 * x * x;
  if (x < 2.0 / d1) { x -= 1.5 / d1; return n1 * x * x + 0.75; }
  if (x < 2.5 / d1) { x -= 2.25 / d1; return n1 * x * x + 0.9375; }
  x -= 2.625 / d1;
  return n1 * x * x + 0.984375;
}

vec3 clayCenter(out float size) {
  vec4 ta = clayShapeTexel(uFrom, CLAY_ID);
  vec4 tb = clayShapeTexel(uTo, CLAY_ID);
  vec3 a = ta.xyz;
  vec3 b = tb.xyz;

  // Retraso por bolita: en parte aleatorio y en parte según la altura de destino (cascada de abajo arriba).
  float delay = mix(aSeed, clamp((b.y + 1.7) / 3.4, 0.0, 1.0), 0.55);
  float x = clamp((uT - delay * 0.4) / 0.6, 0.0, 1.0);
  vec3 p = mix(a, b, claySpring(x));

  float k = smoothstep(0.0, 1.0, x);
  float wa = step(0.0, ta.w) * (1.0 - k);
  float wb = step(0.0, tb.w) * k;
  clayToneMix = wa + wb;
  if (clayToneMix > 0.0) {
    clayToneColor = (clayUnpackColor(max(ta.w, 0.0)) * wa + clayUnpackColor(max(tb.w, 0.0)) * wb) / clayToneMix;
  }

  vec3 dir = normalize(vec3(sin(aSeed * 91.7), cos(aSeed * 53.3), sin(aSeed * 27.1)) + 1e-4);
  float arc = sin(3.14159265 * x);
  p += dir * arc * uScatter;

  float fx = clamp((uFall - aSeed * 0.6) / 0.4, 0.0, 1.0);
  p.y += (1.0 - clayBounce(fx)) * 5.0;

  p.y += sin(uTime * 0.9 + p.x * 1.3) * 0.025 * uBreath;
  p += dir * sin(uTime * 1.7 + aSeed * 40.0) * 0.008 * uBreath;

  vec2 d = p.xy - uPointer.xy;
  float dist = length(d);
  float influence = 1.0 - smoothstep(0.0, uPointerRadius, dist);
  if (dist > 1e-4) p.xy += (d / dist) * influence * uPointerForce;
  p.z += influence * abs(uPointerForce) * 0.6;

  float shapeScale = mix(uShapeScale[uFrom], uShapeScale[uTo], k);
  size = uBeadSize * aScale * shapeScale * (1.0 - 0.3 * arc);
  return p + uFlight;
}

vec3 clayPosition(vec3 local) {
  float size;
  vec3 center = clayCenter(size);
  return local * size + center;
}
