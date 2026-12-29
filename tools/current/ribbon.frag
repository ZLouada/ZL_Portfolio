#version 330 core
uniform float t;
in vec3 pos;
in vec3 X;
in vec3 N;
in vec3 uv;
out vec4 color;
// Soft studio lights reflected along the ridges.
float band(float x, float centre, float sharp) {
  float l = (x - centre) * sharp;
  return 1. / (1. + l * l);
}
void main() {
  vec3 n = normalize(N);
  vec3 tangent = normalize(X);
  float u = uv.x, v = uv.y, s = uv.z;
  vec3 R = reflect(vec3(0, 0, -1), n);
  float sky = R.y + .28 * R.x;
  float lf = .43 + .29 * n.y + .22 * n.z + .17 * cos(6. * u + 1.3 * v - t) +
             .18 * pos.z;
  vec3 base = mix(vec3(.001, .002, .19), vec3(.005, .105, 1.28),
                  smoothstep(.00, .8, lf));
  base += vec3(.18, .39, .64) * smoothstep(.66, 1.3, lf);
  base += vec3(.15, .36, .59) * band(sky, .36, 6.);
  base += vec3(.6, .72, .82) * band(sky, .47, 26.);
  base += vec3(.22, .37, .55) * band(R.x, .38, 14.);
  float light = band(s, .81, 12.);
  base *= .17 + .86 * smoothstep(-.6, .8, s);
  base += vec3(.56, .72, .95) * light;
  base += vec3(.18, .4, .82) * band(s, -.85, 11.);
  base += .35 * vec3(.58, .71, .93) * band(R.z + .12 * R.x, .05, 6.);
  base +=
      vec3(.64, .83, .91) * band(tangent.y + .05 * v, -.69 + .15 * sin(t), 21.);
  if (v < -1.)
    base = base * .68 + vec3(.042, .16, .48);
  color = vec4(base, 1.);
}
