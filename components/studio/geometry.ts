// Three closed curves share one tube mesh. The normal frame follows the tangent.
const vertex = `
precision highp float;
attribute vec2 uv;
uniform float t;
uniform vec2 tilt;
uniform vec3 weights;
varying vec3 N;
varying vec3 P;
varying vec2 tex;
const float tau=6.283185307;
vec3 curve(float a){
  float r=.52+.20*cos(3.*a);
  vec3 knot=vec3(r*cos(2.*a),r*sin(2.*a),.29*sin(3.*a));
  vec3 wave=vec3(.68*cos(a),.39*sin(2.*a),.33*sin(a));
  float d=.55+.125*sin(5.*a);
  vec3 orbit=vec3(d*cos(a),d*sin(a),.22*cos(5.*a));
  return (knot*weights.x+wave*weights.y+orbit*weights.z)*1.04;
}
mat2 rot(float angle){
  float c=cos(angle),s=sin(angle);
  return mat2(c,s,-s,c);
}
vec3 point(float a,float b){
  vec3 pos=curve(a);
  vec3 tangent=normalize(curve(a+.003)-curve(a-.003));
  vec3 normal=normalize(cross(tangent,vec3(0.,0.,1.)));
  vec3 binormal=cross(tangent,normal);
  float radius=.196+.028*sin(3.*a+t)+.018*cos(5.*a-.8*t);
  float twist=b+2.*a+.5*sin(t+a*3.);
  vec3 p=pos+radius*(normal*cos(twist)+binormal*sin(twist)*1.13);
  p.xy=rot(-.37+t*.14)*p.xy;
  p.yz=rot(.26*sin(t*.63)+tilt.y)*p.yz;
  p.xz=rot(.27*cos(t*.51)+tilt.x)*p.xz;
  return p;
}
void main(){
  float a=uv.x*tau,b=uv.y*tau;
  P=point(a,b);
  N=normalize(cross(point(a+.001,b)-P,point(a,b+.001)-P));
  tex=uv;
  gl_Position=vec4(P.xy*.96,-P.z*.42,1.-P.z*.13);
}`;

const fragment = `
precision highp float;
varying vec3 N;
varying vec3 P;
varying vec2 tex;
uniform vec3 weights;
uniform float t;
float stripe(float x,float center,float size){
  float v=(x-center)/size;
  return exp(-v*v);
}
void main(){
  vec3 n=normalize(N);
  vec3 v=normalize(vec3(-P.xy*.13,1.));
  vec3 r=reflect(-v,n);
  float edge=1.-abs(dot(n,v));
  float u=r.y+.42*r.x+.19*sin(4.*r.z+.8*t+P.x*2.);
  float f=clamp(.5+.48*P.x+.18*P.y+.21*r.z,0.,1.);
  vec3 left=vec3(.025,.82,1.)*weights.x+vec3(.14,1.,.67)*weights.y+vec3(1.,.3,.08)*weights.z;
  vec3 mid=vec3(.105,.24,1.)*weights.x+vec3(.03,.48,.96)*weights.y+vec3(.99,.09,.39)*weights.z;
  vec3 right=vec3(.82,.35,1.)*weights.x+vec3(.36,.97,1.)*weights.y+vec3(.55,.17,.99)*weights.z;
  vec3 pigment=mix(mix(left,mid,smoothstep(.03,.53,f)),right,smoothstep(.52,.98,f));
  float band=.10+.46*stripe(u,.52,.42)+.78*stripe(u,-.43,.16)+.38*stripe(u,-.83,.21);
  float rib=cos(6.2831853*(tex.y*84.+tex.x*168.));
  vec3 c=pigment*(band+.14*rib*band+.4*edge);
  c+=vec3(.66,.83,1.)*(.9*stripe(u,.7,.064)+.75*stripe(u,-.47,.042)+.36*stripe(u,.14,.13));
  c+=mix(pigment,vec3(1.),.5)*(.7*pow(edge,3.)+.6*stripe(u,-.16,.018));
  c+=vec3(.24,.16,.32)*stripe(r.x,.71,.22);
  c*=smoothstep(-.8,.3,P.z)*.75+.34;
  c+=.44*pow(edge,6.)*vec3(.56,.86,1.);
  gl_FragColor=vec4(c,1.);
}`;

export function createSculpture(canvas: HTMLCanvasElement) {
  const gl=canvas.getContext('webgl',{antialias:true,alpha:true,powerPreference:'low-power'});
  if(!gl) return null;
  const program=gl.createProgram()!;
  for(const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]] as const){
    const shader=gl.createShader(type)!;
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) {
      console.warn(gl.getShaderInfoLog(shader));
      gl.deleteShader(shader);gl.deleteProgram(program);return null;
    }
    gl.attachShader(program,shader);gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);return null;}
  gl.useProgram(program);
  const path=300, around=64, vertices=[], indices=[];
  for(let i=0;i<=path;i++)for(let j=0;j<=around;j++){
    vertices.push(i/path,j/around);
    if(i===path||j===around)continue;
    const a=i*(around+1)+j,b=a+around+1;
    indices.push(a,b,a+1,b,b+1,a+1);
  }
  const array=gl.createBuffer(),elements=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,array);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,elements);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
  const uv=gl.getAttribLocation(program,'uv');
  gl.enableVertexAttribArray(uv);gl.vertexAttribPointer(uv,2,gl.FLOAT,false,0,0);
  gl.enable(gl.DEPTH_TEST);
  const time=gl.getUniformLocation(program,'t'), tilt=gl.getUniformLocation(program,'tilt'), weights=gl.getUniformLocation(program,'weights');
  return {
    draw(t:number,x:number,y:number,w:number[]){
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(time,t);gl.uniform2f(tilt,x,y);gl.uniform3fv(weights,w);
      gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
    },
    dispose(){gl.deleteBuffer(array);gl.deleteBuffer(elements);gl.deleteProgram(program);}
  };
}
