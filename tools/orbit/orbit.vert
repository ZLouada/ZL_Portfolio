#version 330 core
uniform float t;
out vec3 N;

out vec3 pos;
out float edge;
const float pi = 3.14159265;
mat2 rot(float a) { return mat2(cos(a), sin(a), -sin(a), cos(a)); }
// Three half twists advance around a rippled ring. Opposite ribs
// exchange places at the seam to form closed continuous loops.
vec3 curve(float u, float v, float d) {
  float a = u * 1.5 + t + .28 * sin(3. * u + 2. * t);
  vec2 section = rot(a) * vec2((.77 + d) * cos(v), .465 * sin(v));
  float r = 1.145 + section.x + .15 * cos(3. * u + 2. * t);
  vec3 P =
      vec3(r * cos(u), r * sin(u), section.y + .6 * cos(3. * u + 2. * t + .6));
  P.xz *= rot(.53 + .16 * sin(t));
  P.yz *= rot(.25 + .24 * cos(t));
  P.xy *= rot(-.63);
  return P;
}
void main() {
  float u = float(gl_VertexID / 2) / 640. * 2. * pi;
  float v = float(gl_InstanceID % 80) / 80. * 2. * pi;
  // A second layer seals the grooves between the raised edges.
  bool inside = gl_InstanceID >= 80;
  float s = 2. * float(gl_VertexID % 2) - 1.;
  vec3 p = curve(u, v, 0.);
  vec3 Y = normalize(curve(u, v + .001, 0.) - curve(u, v - .001, 0.));
  vec3 X = normalize(curve(u + .001, v, 0.) - curve(u - .001, v, 0.));
  N = normalize(cross(X, Y));
  pos = curve(u, v + s * .0394, inside ? -.05 : .09 * s);
  edge = inside ? -2. : s;
  gl_Position = vec4(pos.x / 2.27, -pos.y / 2.27, -pos.z * .3, 1.);
}
