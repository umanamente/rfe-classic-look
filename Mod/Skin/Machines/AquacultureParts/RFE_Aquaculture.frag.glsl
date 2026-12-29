#version 450
#include "RFE_Aquaculture.glsl"
layout(location=0) in vec4 vColor;
layout(location=1) in vec2 vUv;
layout(location=0) out vec4 outColor;
layout(set=2,binding=0) uniform MaterialUniforms {
    vec4 _MainTex_ST; // @default = vec4(0.0,0.0,1.0,1.0)
    vec4 _TankRow; // @default = vec4(0.0,0.0,0.0,0.0)
} u;
layout(set=2,binding=1) uniform sampler2D _MainTex;
layout(set=2,binding=2) uniform sampler2D _Fish;
layout(set=2,binding=3) uniform sampler2D _TankData;

vec4 state(int column) {
    return texelFetch(_TankData,ivec2(column,int(u._TankRow.x)),0);
}
float box(vec2 p,vec2 extent,float radius) {
    vec2 d=abs(p)-extent+radius;
    return length(max(d,0.))+min(max(d.x,d.y),0.)-radius;
}
float mask(float distanceToEdge,float pixel) {
    return 1.-smoothstep(-.55*pixel,.55*pixel,distanceToEdge);
}

// Material coordinates of a swimming body. Curvature follows the turn
// behind the gills. A traveling muscle wave increases toward the tail.
vec4 body(vec2 point,vec2 dir,float len,vec4 motion,bool sea,float pixel,float deep) {
    vec2 q=vec2(dot(point,dir),dot(point,normalTo(dir)))/len;
    float along=.2-q.x;
    if(along<-.04 || along>1.13 || abs(q.y)>.68)return vec4(0.);
    float aft=max(0.,along-.2);
    float turn=clamp(motion.y*(sea ? .69 : .82),-1.1,1.1);
    float bend=turn*aft*aft*.59;
    float beat=motion.x-6.3*along;
    float swing=.3*motion.w*(sea ? .089 : .107);
    float wave=swing*along*along*sin(beat);
    float slope=turn*aft*1.18+swing*along*(2.*sin(beat)-6.3*along*cos(beat));
    float dy=q.y-bend-wave;
    float x=along+.20*turn*turn*aft*aft*aft+clamp(slope*dy,-.06,.06);
    vec2 uv=vec2(456.-400.*x,(sea ? 384. : 128.)+400.*dy*inversesqrt(1.+slope*slope))/512.;
    if(abs(uv.y-(sea ? .75 : .25))>.24 || abs(uv.x-.5)>.495)return vec4(0.);
    return textureLod(_Fish,uv,deep+max(0.,log2(pixel*400./len)));
}

void main() {
    bool sea=u._TankRow.y>.5;
    vec2 uv=vec2(vUv.x,1.-vUv.y);
    vec2 p=uv*887.;
    float pixel=max(.01,length(dFdx(p)));
    float edge=box(p-vec2(443.5,422.),vec2(373.5,280.),58.);
    if(edge>0.)discard;
    vec4 base=textureLod(_MainTex,uv,max(0.,log2(pixel)));
    vec3 c=base.rgb;
    // Only the shapes of the fish.
    for(int i=0;i<fishCount(sea);i++) {
        vec4 f=state(1+i);
        float len=bodyLength(i,sea);
        vec2 q=p-f.xy;
        if(dot(q,q)>1.18*len*len)continue;
        float deep=0.62*fract(.618*float(i)+.3);
        vec4 fish=body(q,axis(f.z),len,state(7+i),sea,pixel,3.5*deep);
        c=mix(c,vec3(.047,.16,.23),0.80*(1.-deep)*fish.a);
    }
    outColor=vec4(c,base.a);
}
