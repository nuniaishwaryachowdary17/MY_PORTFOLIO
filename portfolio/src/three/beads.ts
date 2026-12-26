/** Shared GLSL: draws each point as a small glossy ball lit from the upper left. */
export const beadLight = /* glsl */ `
vec3 beadLight(vec3 base, vec2 uv, float shade, out float alpha){
  vec2 q = vec2(uv.x, 1. - uv.y) * 2. - 1.;
  float r2 = dot(q, q);
  if (r2 > 1.) discard;
  vec3 n = vec3(q, sqrt(1. - r2));
  vec3 l = normalize(vec3(-.45, .8, .55));
  float diffuse = .5 + .5 * dot(n, l);
  float gloss = pow(max(dot(n, normalize(l + vec3(0., 0., 1.))), 0.), 38.);
  float rim = pow(1. - n.z, 3.) * max(n.y, 0.);
  vec3 c = base * mix(.42, 1.12, diffuse) * shade;
  c += vec3(1.) * gloss * .7 + vec3(.98, .8, .87) * rim * .3;
  alpha = 1. - smoothstep(.86, 1., r2);
  return c;
}
/** Depth of the ball's front face, so neighboring beads meet like solid spheres. */
float beadDepth(vec2 uv, float viewZ, float radius, float a, float b){
  vec2 q = uv * 2. - 1.;
  float z = viewZ + sqrt(max(1. - dot(q, q), 0.)) * radius;
  return ((a * z + b) / -z) * .5 + .5;
}`
