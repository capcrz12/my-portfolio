uniform mat4 projectionMatrix;
uniform vec3 uLightDir;
uniform vec3 uUpDir;
uniform vec3 uSky;
uniform vec3 uGround;
uniform vec3 uLightColor;
varying vec3 vColor;
varying vec3 vCenter;
varying float vRadius;

void main() {
  vec2 uv = gl_PointCoord * 2.0 - 1.0;
  uv.y = -uv.y;
  float r2 = dot(uv, uv);
  if (r2 > 1.0) discard;
  vec3 n = vec3(uv, sqrt(1.0 - r2));

  float wrap = max((dot(n, uLightDir) + 0.35) / 1.35, 0.0);
  vec3 ambient = mix(uGround, uSky, dot(n, uUpDir) * 0.5 + 0.5);
  float cavity = mix(0.72, 1.0, n.z);
  float rim = pow(1.0 - n.z, 2.5);
  vec3 col = vColor * (ambient + uLightColor * wrap) * cavity + uSky * rim * 0.12;

#ifdef SPHERE_DEPTH
  vec4 clip = projectionMatrix * vec4(vCenter + n * vRadius, 1.0);
  gl_FragDepth = (clip.z / clip.w) * 0.5 + 0.5;
#endif

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
