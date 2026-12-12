// ================= studio card: OneM4nArmy, before the title =================
// The studio logo: one man steps out of the dark, then his army fans out behind him. Tap or any key skips it.
// LOGO_MAN is one figure as [x,y,w,h] on the logo's pixel grid; LOGO_ROWS places the copies, back to front, as [shade, shift x, shift y].
const LOGO_MAN=[[12,3,3,1],[11,4,5,3],[12,7,3,1],[9,9,9,1],[8,10,11,3],[8,13,2,6],[11,13,5,6],[17,13,2,6],[11,19,2,10],[14,19,2,10]];
const LOGO_ROWS=[['#616161',8,-3,1.25],['#a0a0a0',4,-1,0.95]];
const SPLASH={on:false,t:0,last:0,skip:false,done:null};
function studioSplash(done){
  const ov=$('studio'),cv=$('studioCv');if(!ov||!cv){done&&done();return;}
  SPLASH.on=true;SPLASH.t=0;SPLASH.skip=false;SPLASH.done=done;SPLASH.last=performance.now();ov.hidden=false;ov.classList.remove('out');
  const skip=e=>{if(!SPLASH.on)return;e.stopPropagation();if(e.cancelable)e.preventDefault();if(SPLASH.t<2.9)SPLASH.t=2.9;};
  SPLASH.skipFn=skip;for(const ev of ['pointerdown','keydown','touchstart'])window.addEventListener(ev,skip,{capture:true,passive:false});
  requestAnimationFrame(splashFrame);
}
function splashEnd(){
  SPLASH.on=false;const ov=$('studio');for(const ev of ['pointerdown','keydown','touchstart'])window.removeEventListener(ev,SPLASH.skipFn,{capture:true});
  ov.classList.add('out');setTimeout(()=>{ov.hidden=true;},420);const d=SPLASH.done;SPLASH.done=null;d&&d();
}
function splashFrame(now){
  if(!SPLASH.on)return;const dt=Math.min(0.05,(now-SPLASH.last)/1000);SPLASH.last=now;SPLASH.t+=dt;const t=SPLASH.t;
  const cv=$('studioCv'),g=cv.getContext('2d'),W=cv.width,H=cv.height;g.imageSmoothingEnabled=false;
  g.fillStyle='#000';g.fillRect(0,0,W,H);
  const fade=t>2.9?Math.max(0,1-(t-2.9)/0.45):1;g.globalAlpha=fade;
  const S=3,ox=Math.round((W-27*S)/2),oy=36;
  const man=(c,dx,dy)=>{g.fillStyle=c;for(const r of LOGO_MAN)g.fillRect(ox+Math.round((r[0]+dx)*S),oy+Math.round((r[1]+dy)*S),r[2]*S,r[3]*S);};
  // the army: copies slide out from behind him, the far row last
  for(const [c,dx,dy,at] of LOGO_ROWS){const u=clamp((t-at)/0.4,0,1);if(u<=0)continue;const e=1-Math.pow(1-u,3);man(c,dx*e,dy*e);man(c,-dx*e,dy*e);}
  // the one in front
  const fa=clamp((t-0.3)/0.4,0,1);if(fa>0){g.globalAlpha=fade*fa;man('#ffffff',0,0);g.globalAlpha=fade;}
  // the name
  const ta=clamp((t-1.85)/0.4,0,1);
  if(ta>0){g.globalAlpha=fade*ta;g.textAlign='center';g.textBaseline='alphabetic';
    g.font="12px DotGothic16, sans-serif";g.fillStyle='#ff4a5c';g.fillText('一騎当千',W/2,24);
    g.font="16px Tiny5, monospace";const name='ONEM4NARMY',sp=3,cw=ch=>g.measureText(ch==='4'?'A':ch).width;let w=0;for(const ch of name)w+=cw(ch)+sp;
    // the font's own 4 is too small beside capitals, so it is drawn by hand at their size
    const put=(ch,x,y)=>{if(ch!=='4'){g.fillText(ch,x,y);return;}x=Math.round(x);for(const [a,b,c,d] of [[0,0,2,6],[0,4,8,2],[6,0,2,10]])g.fillRect(x+a,y-10+b,c,d);};w-=sp;let x=W/2-w/2;
    g.textAlign='left';for(const ch of name){g.fillStyle='#000';put(ch,x+1,159);g.fillStyle='#ece4d7';put(ch,x,158);x+=cw(ch)+sp;}
    g.font="8px Tiny5, monospace";g.textAlign='center';g.fillStyle='#968b97';g.globalAlpha=fade*ta*0.8;g.fillText('PRESENTS',W/2,171);}
  g.globalAlpha=1;
  if(t>3.35){splashEnd();return;}
  requestAnimationFrame(splashFrame);
}
