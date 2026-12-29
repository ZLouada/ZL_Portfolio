#version 330 core
uniform float t;
out vec3 pos;
out vec3 N;
out vec3 X;
out vec3 uv;

// Sample each continuously twisting strip on a periodic surface.
vec3 curve(float u, float v) {
  float a = u * 5.1 + t + v * 1.22 + .96 * sin(u * 3. - t + v * 1.1);
  float b = u * 2.4 - t + v * 1.7;
  float y = .55 * sin(a) + .18 * cos(b) + .065 * cos(2.0 * a + t + .4);
  float f = u * 4.9 - t + 1.5 * v + .6;
  float z = cos(f) * .39 + v * .43;
  y += .22 * max(-1.05, v) * cos(f) + .185 * max(-1.1, v);
  return vec3(u * 2.8 + .38 * sin(b), y, z);
}
void main() {
  float u = float(gl_VertexID / 2) / 640. * 2.5 - 1.25;
  float v = float(gl_InstanceID) / 25.5 - 1.;
  float width = .048;
  // A second set of very fine filaments runs along the trailing edge.
  if (gl_InstanceID >= 52) {
    v = -1. - float(gl_InstanceID - 51) * .021;
    width = .005;
  }
  float s = 2. * float(gl_VertexID % 2) - 1.;
  vec3 a = curve(u, v);
  X = normalize(curve(u + .0005, v) - curve(u - .0005, v));
  vec3 Across = normalize(curve(u, v + .001) - curve(u, v - .001));
  N = normalize(cross(X, Across));
  float theta = .62 + .87 * sin(u * 5. + v * 1.8 - t);
  vec3 W = normalize(vec3(0., cos(theta), sin(theta)));
  W = normalize(W - X * dot(W, X));
  pos = a + width * W * s;
  uv = vec3(u, v, s);
  gl_Position = vec4(pos.x / 2.8, -pos.y / 1.265, -pos.z * .32, 1);
}
