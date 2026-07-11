const A={first:{speed:.55,bloom:1,warm:1.08},ready:{speed:1.5,bloom:.85,warm:.92},nervous:{speed:.32,bloom:1.25,warm:1.15}},F=`
attribute vec2 a;
void main(){ gl_Position = vec4(a, 0.0, 1.0); }
`,k=`
precision highp float;
uniform vec2 uRes;
uniform float uDist;   // accumulated travel (variable speed)
uniform float uTime;
uniform float uBloom;
uniform float uWarm;
uniform vec2 uMouse;   // -1..1 parallax

float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }

void main(){
  vec2 uv = gl_FragCoord.xy / uRes.xy;
  vec2 p = uv * 2.0 - 1.0;
  p.x *= uRes.x / uRes.y;

  float horizon = 0.16 + uMouse.y * 0.05;
  vec3 amber = vec3(1.0, 0.62, 0.17) * uWarm;
  vec3 cyan  = vec3(0.31, 0.84, 0.77);
  vec3 col;

  if (p.y < horizon) {
    // ── ground plane (perspective) ──
    float depth = 0.34 / (horizon - p.y);
    float z = depth + uDist;
    float x = (p.x - uMouse.x * 0.18) * depth;

    vec3 asphalt = vec3(0.075, 0.068, 0.06);
    // subtle asphalt grain
    float g = hash(floor(vec2(x * 6.0, z * 6.0)));
    asphalt += (g - 0.5) * 0.03;
    col = asphalt;

    float fog = exp(-depth * 0.14);

    // centre dashed line
    float dash = step(0.45, fract(z * 0.55));
    float centre = smoothstep(0.07, 0.0, abs(x)) * dash;
    // solid lane edges
    float edges = smoothstep(0.055, 0.0, abs(abs(x) - 0.92));

    col += amber * centre * 1.5 * uBloom;
    col += cyan * edges * 0.55;

    // streetlight pools receding along both sides
    float lampZ = smoothstep(0.5, 0.0, abs(fract(z * 0.11) - 0.5));
    float lamp = smoothstep(0.14, 0.0, abs(abs(x) - 1.7)) * lampZ;
    col += amber * lamp * 0.7 * uBloom;

    col *= fog + 0.12;
  } else {
    // ── sky ──
    float t = (p.y - horizon) / (1.0 - horizon);
    vec3 skyTop = vec3(0.045, 0.04, 0.037);
    vec3 skyHor = vec3(0.14, 0.09, 0.05);
    col = mix(skyHor, skyTop, pow(t, 0.65));
    // warm horizon bloom
    col += amber * exp(-t * 5.5) * 0.4 * uBloom;
    // faint 7-train / skyline silhouette line at horizon
    float sky = hash(floor(vec2((p.x + uMouse.x * 0.1) * 5.0, 0.0)));
    float ridge = smoothstep(0.045, 0.0, t) * step(0.5, sky) * 0.06;
    col -= ridge;
  }

  // drifting amber streetlight bloom orbs (screen-space)
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float lx = mix(-1.3, 1.3, fract(fi * 0.37 + uDist * 0.03));
    float ly = horizon + 0.06 + fi * 0.03;
    float d = length((p - vec2(lx, ly)) * vec2(1.0, 1.6));
    col += amber * exp(-d * 9.0) * 0.28 * uBloom;
  }

  // bottom cyan dashboard glow
  col += cyan * smoothstep(-1.0, -0.45, -p.y) * 0.06;

  // vignette
  col *= smoothstep(1.65, 0.35, length(p * vec2(0.85, 1.0)));

  // subtle filmic tone
  col = col / (col + 0.72);
  gl_FragColor = vec4(col, 1.0);
}
`;function B(a){const c=window.matchMedia("(prefers-reduced-motion: reduce)").matches,m=window.matchMedia("(pointer: fine)").matches,e=a.getContext("webgl",{antialias:!1,alpha:!1,powerPreference:"low-power",depth:!1})||a.getContext("experimental-webgl");if(!e)return null;const l=(t,r)=>{const y=e.createShader(t);return e.shaderSource(y,r),e.compileShader(y),y},o=e.createProgram();if(e.attachShader(o,l(e.VERTEX_SHADER,F)),e.attachShader(o,l(e.FRAGMENT_SHADER,k)),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))return null;e.useProgram(o);const z=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,z),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const R=e.getAttribLocation(o,"a");e.enableVertexAttribArray(R),e.vertexAttribPointer(R,2,e.FLOAT,!1,0,0);const s={res:e.getUniformLocation(o,"uRes"),dist:e.getUniformLocation(o,"uDist"),time:e.getUniformLocation(o,"uTime"),bloom:e.getUniformLocation(o,"uBloom"),warm:e.getUniformLocation(o,"uWarm"),mouse:e.getUniformLocation(o,"uMouse")};let f=0,d=0;const S=()=>Math.min(window.devicePixelRatio||1,2),g=()=>{const t=a.getBoundingClientRect(),r=S();f=Math.max(1,Math.floor(t.width*r)),d=Math.max(1,Math.floor(t.height*r)),a.width=f,a.height=d,e.viewport(0,0,f,d)};g(),window.addEventListener("resize",g,{passive:!0});let v=0;const i={...A.first},u={...A.first},n={x:0,y:0},h={x:0,y:0};let b=0,p=!1,w=0;m&&!c&&window.addEventListener("pointermove",t=>{h.x=t.clientX/window.innerWidth*2-1,h.y=-(t.clientY/window.innerHeight*2-1)},{passive:!0});const M=t=>{const r=Math.min(1,t*2.2);i.speed+=(u.speed-i.speed)*r,i.bloom+=(u.bloom-i.bloom)*r,i.warm+=(u.warm-i.warm)*r,n.x+=(h.x-n.x)*Math.min(1,t*3),n.y+=(h.y-n.y)*Math.min(1,t*3),v+=t*i.speed,e.uniform2f(s.res,f,d),e.uniform1f(s.dist,v),e.uniform1f(s.time,v),e.uniform1f(s.bloom,i.bloom),e.uniform1f(s.warm,i.warm),e.uniform2f(s.mouse,n.x,n.y),e.drawArrays(e.TRIANGLES,0,3)},L=t=>{if(!p)return;const r=Math.min(.05,(t-b)/1e3||.016);b=t,M(r),w=requestAnimationFrame(L)},T=()=>{p||c||(p=!0,b=performance.now(),w=requestAnimationFrame(L))},x=()=>{p=!1,cancelAnimationFrame(w)};M(.016);const E=new IntersectionObserver(t=>{t[0]?.isIntersecting?T():x()},{threshold:.02});return E.observe(a),a.addEventListener("webglcontextlost",t=>{t.preventDefault(),x()}),{setMode(t){Object.assign(u,A[t])},destroy(){x(),E.disconnect(),window.removeEventListener("resize",g)}}}function D(){const a=document.querySelector("[data-night-drive]");if(!a)return;const c=B(a),m=document.querySelectorAll(".mode-btn");m.forEach(e=>{e.addEventListener("click",()=>{m.forEach(l=>{l.classList.remove("is-active"),l.setAttribute("aria-pressed","false")}),e.classList.add("is-active"),e.setAttribute("aria-pressed","true"),c?.setMode(e.dataset.mode)})})}document.addEventListener("astro:page-load",D);
