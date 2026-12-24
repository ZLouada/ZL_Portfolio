import {
  TorusKnotGeometry,
  Scene,
  OrthographicCamera,
  WebGLRenderer,
  Mesh,
  ShaderMaterial,
  Group,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// Reflect long studio lights across the bevels, with deeper blue between layers.
const fragmentShader = `
varying vec3 n;
varying vec3 p;
void main(){
 vec3 normal = normalize(n);
 vec3 r = reflect(vec3(0.,0.,-1.),normal);
 float light = clamp(.53+.4*normal.y-.23*normal.x+.14*p.x+.08*p.y,0.,1.);
 vec3 color = mix(vec3(.002,.012,.20),vec3(.008,.15,1.),smoothstep(.05,.73,light));
 color += vec3(.09,.21,.0)*pow(light,5.);
 float stripe = pow(max(0.,1.-abs(r.x+.33*r.y-.18)),12.);
 float rim = pow(1.-max(0.,normal.z),3.);
 color += vec3(.19,.34,.65)*stripe + rim*vec3(.19,.36,.64);
 color += vec3(.7,.84,1.)*pow(max(0., dot(r,normalize(vec3(-.55,.8,.35)))),32.);
 color += vec3(.35,.52,1.)*pow(max(0., 1.-abs(r.y-.24*r.x-.48)),24.);
 gl_FragColor=vec4(color,1.);
}`;
// Long studio reflections and a fine rim on the cobalt enamel.
const lacquer = `
varying vec3 n;
varying vec3 p;
void main(){
 vec3 N=normalize(n);
 vec3 R=reflect(vec3(0.,0.,-1.),N);
 float sky=smoothstep(-.55,.84,R.y+.26*R.x);
 float edge=pow(1.-max(0.,N.z),2.25);
 float facing=clamp(.42*N.y-.24*N.x+.55*N.z+.4,0.,1.);
 vec3 color=mix(vec3(.001,.013,.16),vec3(.01,.12,1.),facing);
 color+=sky*vec3(.035,.14,.26);
 float line=R.y+.3*R.x-.52;
 color+=vec3(.66,.88,1.)*exp(-abs(line)*31.)*smoothstep(-.6,.15,R.z);
 color+=vec3(.34,.46,.85)*exp(-abs(line-.135)*44.);
 color+=vec3(.29,.55,.94)*pow(max(0.,dot(R,normalize(vec3(-1.,.3,.22)))),14.);
 color+=vec3(.17,.38,.66)*pow(max(0.,dot(R,normalize(vec3(1.,-.47,.65)))),16.);
 color+=edge*vec3(.37,.54,.78);
 color*=smoothstep(-12.9,-9.9,p.z)*.76+.24;
 gl_FragColor=vec4(color,1.);
}`;
export function mount(
  canvas: HTMLCanvasElement,
  state: { index: number; paused: boolean },
  knot: boolean,
) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  const scene = new Scene(),
    camera = new OrthographicCamera(-2.4, 2.4, 2.4, -2.4, 0.1, 30);
  camera.position.z = 10;
  const stack = new Group();
  scene.add(stack);
  const geo = knot
    ? new TorusKnotGeometry(1.19, 0.48, 360, 80, 2, 3)
    : new RoundedBoxGeometry(2.54, 0.085, 2.54, 3, 0.042);
  const mat = new ShaderMaterial({
    vertexShader: `
 varying vec3 n;
 varying vec3 p;
 void main(){
 n=normalMatrix*normal;
 vec4 pos=modelViewMatrix*vec4(position,1.);
 p=pos.xyz;
 gl_Position=projectionMatrix*pos;
 }`,
    fragmentShader: knot ? lacquer : fragmentShader,
  });
  const layers = Array.from({ length: knot ? 1 : 23 }, () => {
    const mesh = new Mesh(geo, mat);
    stack.add(mesh);
    return mesh;
  });
  let dirty = true;
  let x = 0,
    y = 0,
    dx = 0,
    dy = 0,
    t = 0,
    last = 0,
    frame = 0,
    visible = true,
    form = state.index;
  function move(e: PointerEvent) {
    dx = e.clientX / innerWidth - 0.5;
    dy = e.clientY / innerHeight - 0.5;
  }
  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    const dt = Math.min(0.05, (now - last) / 1000);
    if (
      !visible ||
      dt < 0.015 ||
      (!dirty && state.paused && form === state.index)
    )
      return;
    dirty = false;
    last = now;
    if (!state.paused) {
      t += dt;
      x += (dx - x) * 0.08;
      y += (dy - y) * 0.08;
      form += (state.index - form) * 0.105;
    } else form = state.index;
    if (knot) {
      stack.rotation.set(
        0.36 + 0.18 * Math.sin(t * 0.54) + y * 0.48,
        -0.38 + 0.16 * Math.sin(t * 0.73) + x * 0.54,
        0.72 + t * 0.17,
      );
      stack.position.y = 0.07 * Math.sin(t * 0.95);
    } else {
      const wave = 1 - Math.min(1, Math.abs(form - 1)),
        sphere = Math.max(0, form - 1);
      stack.rotation.set(
        0.4 + 0.11 * Math.sin(0.81 * t) + y * 0.55,
        0.18 + 0.22 * Math.sin(t * 0.57) + x * 0.78,
        -0.34 + 0.09 * Math.sin(0.7 * t) + wave * 0.64,
      );
      stack.position.y = Math.sin(t * 1.35) * 0.058;
      layers.forEach((m, i) => {
        const u = i / 11 - 1;
        m.position.y = u * (1.36 + 0.06 * Math.sin(t * 1.3) + sphere * 0.27);
        m.position.x = wave * 0.56 * Math.sin(u * 3 + t);
        m.rotation.y =
          0.54 +
          u * (1.03 + 0.45 * Math.sin(0.93 * t)) * (1 - wave) +
          wave * 0.13 +
          sphere * u * 2;
        const k =
          1 - wave * 0.14 + sphere * (1.14 * Math.sqrt(1 - 0.96 * u * u) - 1);
        m.scale.set(k, 1, k);
      });
    }
    renderer.render(scene, camera);
    canvas.classList.add("ready");
  }
  const resize = new ResizeObserver(() => {
    const size = Math.min(
      1250,
      Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)),
    );
    renderer.setSize(size, size, false);
    dirty = true;
  });
  resize.observe(canvas);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });
  observer.observe(canvas);
  window.addEventListener("pointermove", move);
  draw(performance.now());
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    observer.disconnect();
    window.removeEventListener("pointermove", move);
    mat.dispose();
    geo.dispose();
    renderer.dispose();
  };
}
