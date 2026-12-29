#version 450
layout(std430,set=2,binding=2) readonly buffer _Transit { vec4 info[]; };
layout(set=2,binding=0) uniform MaterialUniforms { vec4 _RFETransitTick; } clockData;
layout(location=0) in vec3 local;
layout(location=1) flat in float tier;
layout(location=2) flat in vec4 tint;
layout(location=0) out vec4 outColor;

float stripe(float d, float width, float aa) {
    return 1.-smoothstep(width-aa,width+aa,abs(d));
}

void main() {
    // x runs along the belt, y across it, from -0.5 to 0.5. Above zero, z is the front side below the belt.
    float y = abs(local.y), x = fract(local.x+.5)-.5;
    float aa = max(.002,.55*fwidth(local.x)), across = max(.002,.55*fwidth(local.y));
    if (local.z > 0.) {
        outColor = vec4(mix(vec3(.50),vec3(0.),smoothstep(.55,.85,local.z)),1.)*tint;
        return;
    }
    // The seams of the plates: four rows to a tile, each with two teeth.
    float tooth = step(.082,y)-step(.235,y), row = fract((x-.08*tooth)*4.)-.5;
    float across_seam = stripe(abs(row)*.25-.125,.013,aa);
    float side = min(abs(y-.082),abs(y-.235)), along = fract(x*4.)*.25;
    float seam = max(across_seam,stripe(side,.013,across)*(1.-smoothstep(.08-aa,.08+aa,along)));
    vec3 rubber = mix(vec3(.122,.118,.165),vec3(.080,.076,.106),seam);
    // The arrow of the old belts runs with the rubber. Its tip is at x = .14, the notch is behind.
    float front = .14-x, edge = y-.40*front, notch = (front-.215)*1.9-y;
    float arrow = (1.-smoothstep(-across,across,edge))*(1.-smoothstep(-across,across,notch))*step(0.,front);
    vec3 paint = tier<1.5 ? vec3(.85,.66,.27) : tier<2.5 ? vec3(.88,.28,.29) : vec3(.29,.61,.86);
    rubber = mix(rubber,paint,.9*arrow);
    vec3 rail = mix(vec3(0.),mix(vec3(.54),vec3(.84),stripe(y-.368,.017,across)),stripe(y-.366,.029,across));
    outColor = vec4(mix(rail,rubber,stripe(y,.303,across)),1.)*tint;
}
