// Loads one film and gives the renderer two things: picture(t) and sound().
import { loadBrand } from "./util.js";
import { studio, wav } from "./music.js";

const q = new URLSearchParams(location.search);
const tall = q.has("tall"), W = tall ? 1080 : 1920, H = tall ? 1920 : 1080;
const samples = +(q.get("samples") ?? 6);
await Promise.all(["600 20px Geist", "500 20px 'Geist Mono'", "600 20px Fraunces"].map((f) => document.fonts.load(f)));
const brand = await loadBrand();
// The middle of the part that phone apps don't cover with their own buttons.
const env = { W, H, tall, samples, brand, cx: W / 2, cy: tall ? 880 : 540 };

const { default: film } = await import(`/${q.get("film").includes("/") ? "" : "styles/"}${q.get("film")}/film.js`);
const FPS = film.fps ?? 60;
const draw = await film.make(env);

const page = Object.assign(document.createElement("canvas"), { width: W, height: H });
const ctx = page.getContext("2d");

// Every frame is the average of several moments inside it, added up as real light. That is what motion blur is.
const view = Object.assign(document.createElement("canvas"), { width: W, height: H });
document.body.append(view);
const gl = view.getContext("webgl2", { preserveDrawingBuffer: true, antialias: false });
gl.getExtension("EXT_color_buffer_float");
gl.getExtension("EXT_float_blend");
const program = (body) => {
  const p = gl.createProgram();
  for (const [type, src] of [
    [gl.VERTEX_SHADER, "#version 300 es\nout vec2 v;void main(){v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0,1);}"],
    [gl.FRAGMENT_SHADER, `#version 300 es\nprecision highp float;in vec2 v;out vec4 o;uniform sampler2D s;uniform float a;uniform float b;${body}`],
  ]) {
    const x = gl.createShader(type);
    gl.shaderSource(x, src);
    gl.compileShader(x);
    if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x));
    gl.attachShader(p, x);
  }
  gl.linkProgram(p);
  return { p, a: gl.getUniformLocation(p, "a"), b: gl.getUniformLocation(p, "b") };
};
const add = program("void main(){o=vec4(pow(texture(s,vec2(v.x,1.-v.y)).rgb,vec3(2.2))*a,1);}");
// The last step adds a tiny bit of film grain, which also hides stripes in soft gradients.
const show = program(`float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){vec3 c=pow(texture(s,v).rgb,vec3(1./2.2));vec2 p=gl_FragCoord.xy+b*61.7;o=vec4(c+(h(p)+h(p+17.3)-1.)*a,1);}`);
const texture = () => {
  const t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  for (const [k, x] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, x);
  return t;
};
const input = texture(), sum = texture();
gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, W, H, 0, gl.RGBA, gl.FLOAT, null);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
const buffer = gl.createFramebuffer();
gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, sum, 0);
gl.bindVertexArray(gl.createVertexArray());
gl.viewport(0, 0, W, H);
gl.blendFunc(gl.ONE, gl.ONE);

const paint = (t) => {
  gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.enable(gl.BLEND);
  gl.useProgram(add.p);
  gl.uniform1f(add.a, 1 / samples);
  for (let i = 0; i < samples; i++) {
    ctx.reset();
    draw(ctx, t + ((i / samples) * 0.7) / FPS, i);
    gl.bindTexture(gl.TEXTURE_2D, input);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, page);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.disable(gl.BLEND);
  gl.useProgram(show.p);
  gl.uniform1f(show.a, film.grain ?? 0.012);
  gl.uniform1f(show.b, Math.round(t * FPS) % 97);
  gl.bindTexture(gl.TEXTURE_2D, sum);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
};
const text = (blob) => new Promise((ok) => {
  const r = new FileReader();
  r.onload = () => ok(r.result.slice(r.result.indexOf(",") + 1));
  r.readAsDataURL(blob);
});
window.picture = async (t, type = "image/jpeg") => {
  paint(t);
  return text(await new Promise((ok) => view.toBlob(ok, type, 0.96)));
};
window.sound = async () => text(new Blob([wav(await studio(film.seconds, film.bpm, film.music))]));
window.film = { seconds: film.seconds, bpm: film.bpm, poster: film.poster, rate: film.rate, fps: FPS, small: film.small };
if (q.has("play")) {
  const from = performance.now(), tick = () => (paint(((performance.now() - from) / 1000) % film.seconds), requestAnimationFrame(tick));
  tick();
}
document.title = "ready";
