/* Deep blue smoke: a small WebGL shader behind the hero (replaces Aurem's red fluid). */
(function(){
  const cv=document.getElementById('smoke'); if(!cv) return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gl=cv.getContext('webgl',{antialias:false,alpha:true,premultipliedAlpha:false});
  if(!gl){cv.style.display='none';return;}
  const vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs=`precision mediump float;
  uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.02+vec2(1.7,9.2);a*=.5;}return v;}
  void main(){
    vec2 uv=gl_FragCoord.xy/uRes;vec2 p=uv*vec2(uRes.x/uRes.y,1.)*2.2;
    float t=uTime*.07;
    vec2 q=vec2(fbm(p+t),fbm(p+vec2(5.2,1.3)-t));
    vec2 r=vec2(fbm(p+3.*q+vec2(1.7,9.2)+t*1.3),fbm(p+3.*q+vec2(8.3,2.8)-t));
    float f=fbm(p+3.*r+uMouse*.35);
    /* mask: strongest at the right and top like the reference, quiet at left where text sits */
    float mask=smoothstep(.15,.95,uv.x)*.9+.18*smoothstep(1.,.2,uv.y);
    mask*=smoothstep(.0,.35,uv.y+.25);
    vec3 deep=vec3(.01,.02,.07);
    vec3 mid=vec3(.06,.16,.62);
    vec3 hi=vec3(.36,.66,1.);
    vec3 col=mix(deep,mid,smoothstep(.25,.75,f));
    col=mix(col,hi,smoothstep(.62,1.,f*f*1.7)*.75);
    float a=clamp(f*1.25*mask,0.,.92);
    gl_FragColor=vec4(col,a);
  }`;
  function sh(t,s){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o;}
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){cv.style.display='none';return;}
  gl.useProgram(pr);
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const loc=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  const uRes=gl.getUniformLocation(pr,'uRes'),uTime=gl.getUniformLocation(pr,'uTime'),uMouse=gl.getUniformLocation(pr,'uMouse');
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  let w=0,h=0,scale=.5,mx=.5,my=.5,tx=.5,ty=.5,run=true,start=performance.now();
  function size(){w=Math.max(2,Math.floor(innerWidth*scale));h=Math.max(2,Math.floor(innerHeight*scale));cv.width=w;cv.height=h;gl.viewport(0,0,w,h);}
  size();addEventListener('resize',size);
  addEventListener('pointermove',e=>{tx=e.clientX/innerWidth;ty=1-e.clientY/innerHeight;},{passive:true});
  function frame(now){
    if(run){
      mx+=(tx-mx)*.04;my+=(ty-my)*.04;
      gl.uniform2f(uRes,w,h);gl.uniform1f(uTime,reduce?8:(now-start)/1000);gl.uniform2f(uMouse,mx,my);
      gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  /* fade out and pause once the hero has scrolled away */
  function onScroll(){const f=Math.max(0,1-scrollY/(innerHeight*1.15));cv.style.opacity=(.95*f).toFixed(3);run=f>0.01&&!document.hidden;}
  addEventListener('scroll',onScroll,{passive:true});document.addEventListener('visibilitychange',onScroll);onScroll();
})();
