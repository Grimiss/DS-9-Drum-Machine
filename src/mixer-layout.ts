// Design the control surface in logical pixels; cover the entire viewport with
// an opaque dialog. Landscape uses all available height; very tall portrait
// viewports get a bounded, centered surface rather than unreasonably long faders.
export function mixerLayout(viewWidth:number,viewHeight:number){
  const w=Math.max(1,viewWidth),h=Math.max(1,viewHeight);
  const scale=Math.min(w/1600,h/760);
  const width=w/scale,height=Math.min(h/scale,1320);
  return {scale,width,height,left:(w-width*scale)/2,top:(h-height*scale)/2};
}
