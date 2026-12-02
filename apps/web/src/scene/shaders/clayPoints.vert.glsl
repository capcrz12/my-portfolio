#define CLAY_ID gl_VertexID
#include <clay_morph>
uniform float uViewportHeight;
varying vec3 vColor;
varying vec3 vCenter;
varying float vRadius;

void main() {
  float size;
  vec3 center = clayCenter(size);
  vec4 mv = modelViewMatrix * vec4(center, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = max(1.0, size * projectionMatrix[1][1] * uViewportHeight / -mv.z);
  vColor = mix(color, clayToneColor, clayToneMix);
  vCenter = mv.xyz;
  vRadius = size;
}
