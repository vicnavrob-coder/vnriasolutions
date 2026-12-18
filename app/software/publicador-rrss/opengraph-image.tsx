import { ImageResponse } from 'next/og';

export const alt = 'Publicador RRSS de VnR · De directos a clips para redes · En desarrollo';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const runtime = 'edge';

export default function Image() {
  return new ImageResponse(
    <div style={{display:'flex', flexDirection:'column', width:'100%', height:'100%', background:'linear-gradient(125deg, #14112b, #4b228b)', padding:72, color:'white'}}>
      <div style={{display:'flex', justifyContent:'space-between', fontSize:32, color:'#99f6e4'}}>
        <span>VnR IA Solutions</span><span>En desarrollo</span>
      </div>
      <div style={{fontSize:104, fontWeight:700, marginTop:62, letterSpacing:-5}}>Publicador RRSS</div>
      <div style={{fontSize:48, marginTop:12}}>De directos de Kick a clips para tus redes.</div>
      <div style={{display:'flex', alignItems:'center', marginTop:60, height:128}}>
        {Array.from({length:88},(_,i)=><span key={i} style={{width:8,marginRight:4,borderRadius:6,height:22+((i*43)%105),background:i>31 && i<54?'#99f6e4':'#aa95f4'}}/>)}
      </div>
    </div>, size
  );
}
