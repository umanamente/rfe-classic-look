#version 450
#include "RFE_MagneticHopper.glsl"
layout(set=2,binding=1) uniform sampler2D _MainTex;
layout(location=0) in vec2 local;
layout(location=1) flat in vec2 effect;
layout(location=0) out vec4 outColor;

void main() {
    if (effect.x == 4.) {
        outColor = texture(_MainTex,local)*u._PickupTint;
        return;
    }
    float light;
    bool field = u._FieldExit.w > 0.;
    if (field && effect.x == 0.) {
        // Match the strip of the sprout puller.
        float bar = length(vec2(local.x+42.,max(0.,abs(local.y)-34.)));
        light = 1.-smoothstep(2.7,4.5,bar);
    } else if (effect.x == 0.) {
        // The window of the box, 62 by 48 units. Its frame stays dark.
        vec2 edge = abs(local-vec2(0.,2.300))-vec2(27.,24.);
        float inside = 1.-smoothstep(0.,4.,max(edge.x,edge.y));
        float ring = 1.-smoothstep(1.5,5.,abs(max(edge.x,edge.y)+4.));
        light = inside*(.30+.70*ring);
    } else {
        // A narrow curved front, fading at both tips. Positive X always points at the source.
        float d = abs(local.x+1.42*local.y*local.y);
        float aa = max(.01,.55*fwidth(d));
        float core = 1.-smoothstep(.052-aa,.052+aa,d);
        light = (.78*core+.24*(1.-smoothstep(.02,.20,d)))*(1.-smoothstep(.28,.49,abs(local.y)));
    }
    vec3 color = field ? mix(vec3(.35,.78,.32),vec3(.88,1.,.74),light)
                       : mix(vec3(.22,.81,.76),vec3(.66,1.,.91),light);
    outColor = vec4(color,light*effect.y*.90);
}
