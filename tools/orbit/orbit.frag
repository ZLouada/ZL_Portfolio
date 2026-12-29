#version 330 core
uniform float t;
in vec3 pos;

in vec3 N;
in float edge;
out vec4 color;
float band(float x, float centre, float sharp) {
  float l = (x - centre) * sharp;
  return 1. / (1. + l * l);
}
void main() {
  vec3 n = normalize(N);
  float s = edge;
  vec3 R = reflect(vec3(0., 0., -1.), n);
  // Broad softboxes and two narrow strips reflected in the enamel.
  float sky = R.y + .24 * R.x;
  float lit = .53 + .44 * n.y - .24 * n.x + .12 * pos.z;
  vec3 base = mix(vec3(.002, .004, .107), vec3(.001, .086, 1.46),
                  smoothstep(.24, .8, lit));
  base += vec3(.12, .20, .45) * band(sky, .44, 6.);
  base += vec3(.93, .99, 1.) * band(sky, .60, 10.);
  base += vec3(.18, .27, .56) * band(R.x - .3 * R.y, .64, 10.);
  base += vec3(.1, .21, .54) * band(R.x - .3 * R.y, -.78, 13.);
  base += vec3(.12, .23, .68) * band(sky, -.77, 7.);
  base += vec3(.42, .67, 1.) * band(R.z + .4 * R.y, -.93, 15.);
  base *= (.25 + .8 * smoothstep(-.5, .64, s));
  base += vec3(.21, .32, .61) * band(s, .74, 13.);
  base *= smoothstep(-1.42, .95, pos.z) * .86 + .21;
  base += vec3(.26, .4, .73) * band(sky, -.71, 23.) * smoothstep(-.4, .64, s);
  base *= .33 + .72 * smoothstep(.4, 1.35, length(pos.xy) + pos.z * .48);
  color = vec4(base, 1.);
}
