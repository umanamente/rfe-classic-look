#version 450
layout(location = 0) in vec4 tint;
layout(location = 1) in vec3 surface;
layout(location = 0) out vec4 outColor;
void main(){
    vec3 n=normalize(cross(dFdx(surface),dFdy(surface)));
    if(dot(n,vec3(0.,1.,-.33))<0.)n=-n;
    // Flat paint in three steps: the top, the slopes and the sides.
    float light=dot(n,normalize(vec3(-.35,1.,.40)));
    float value=mix(.52,.78,smoothstep(.22,.30,light));
    value=mix(value,1.,smoothstep(.74,.82,light));
    float shade=dot(tint.rgb,vec3(.30,.59,.11));
    // The paint turns to a light grey with a trace of its color, dark parts stay dark, lamps keep their color.
    vec3 color=mix(vec3(.16+.70*smoothstep(.10,.55,shade)),tint.rgb,.14);
    outColor=vec4(mix(color*value,tint.rgb*1.15,tint.a),1.);
}
