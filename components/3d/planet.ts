// Orthographic rays intersect a unit sphere and an inclined annulus.
// Compute occlusion in camera space, then rotate the surface for sampling.
export const planetShader = `
uniform sampler2D terrain;
uniform float time, travel, spin;
uniform vec2 aim;
varying vec2 coord;
mat2 rot(float a) { float s=sin(a),c=cos(a); return mat2(c,s,-s,c); }
float hash(vec2 p) {
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float noise(vec2 p) {
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
void main(){
  vec2 p=coord*vec2(2.08,1.48);
  p/=1.+travel*.55;
  p-=aim*.047;
  float r=length(p), z=sqrt(max(0.,1.-r*r));
  vec3 n=vec3(p,z);
  vec3 light=normalize(vec3(-.68,.76,-.44+aim.x*.14));
  float alignment=max(0.,dot(normalize(p+0.0001),light.xy));
  float halo=exp(-abs(r-1.)*5.)*pow(alignment,3.);
  vec3 ice=vec3(.32,.59,1.);
  vec3 col=ice*halo*.58;
  float a=.37+aim.y*.07+travel*.26;
  vec2 plane=rot(-a)*p;
  float slope=.205+aim.y*.065+sin(time*.16)*.025;
  float radius=length(vec2(plane.x,plane.y/slope));
  if (r<1.){
    vec3 q=n;
    q.xy=rot(-a)*q.xy;
    q.xz=rot(spin+time*.027+aim.x*.18+travel*.43)*q.xz;
    vec2 uv=vec2(atan(q.z,q.x)/6.283185+.5,asin(clamp(q.y,-1.,1.))/3.14159+.5);
    float rock=texture2D(terrain,uv).r;
    float fine=texture2D(terrain,fract(uv*3.)).r;
    float detail=clamp(.52+(rock-.47)*2.25+(fine-.48)*.54,.04,1.35);
    float diffuse=max(0.,dot(n,light));
    float fresnel=pow(1.-z,3.);
    col=vec3(.012,.018,.044)+vec3(.06,.088,.16)*detail*(.35+alignment*.65);
    col+=vec3(.68,.8,1.)*pow(diffuse,.64)*detail*1.56;
    col+=ice*pow(alignment,4.)*(fresnel*1.75+.13);
    col+=vec3(.27,.35,.55)*fresnel*.44;
    col+=vec3(.85,.93,1.)*smoothstep(.976,1.,r)*alignment;
  }
  if(r>=1. || plane.y < -z*slope/sqrt(1.-slope*slope)){
    float d=radius;
    float grain=noise(vec2(d*155.,2.));
    float bands=.2+.36*grain+.3*noise(vec2(37.*d,4.))+.14*sin(300.*d);
    float belt=smoothstep(1.14,1.4,d)*(1.-smoothstep(1.6,1.79,d));
    belt*=1.-.88*smoothstep(1.451,1.463,d)*(1.-smoothstep(1.48,1.493,d));
    belt+=.21*exp(-abs(d-1.82)*150.)+.53*exp(-abs(d-1.58)*200.);
    float shine=.38+.8*pow(max(0.,1.-abs(plane.x+.93)*.55),3.);
    col+=vec3(.62,.76,1.)*belt*bands*shine;
  }
  float flare=length(p-vec2(-.667,.746));
  col+=vec3(.7,.87,1.)*(exp(-flare*17.)*.8+exp(-flare*4.)*.19);
  col+=vec3(.36,.53,.95)*exp(-abs(p.y-.746)*250.-abs(p.x+.667)*4.);
  float mask=1.-smoothstep(.86,1.,max(abs(coord.x),abs(coord.y)));
  gl_FragColor=vec4(col*mask,1.);
}`;
