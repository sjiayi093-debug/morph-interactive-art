// One clock per candidate. A second hand always cancels the single-fist timer.
export function holds(){
  let single=null,double=null,last=-Infinity,fired=false,armed=false,opened=null,oneId=null
  function reset(){single=double=opened=oneId=null;fired=armed=false;last=-Infinity}
  function sample(hands,now){
    if(now-last>155)reset()
    if(!hands.length||hands.some(h=>h.missing||h.pinched)){reset();return}
    last=now
    const fist=h=>h.form?.curled&&h.form.amount<.30
    if(hands.length===2){
      single=oneId=null
      fired=false
      if(hands.every(fist)){
        double??=now
        if(now-double>=1200)armed=true
        opened=null
      }else if(armed){
        opened??=now
        if(now-opened>560){reset();return}
        if(hands.every(h=>h.form?.spread)){reset();return 'rebirth'}
      }else double=null
      return
    }
    if(double!==null||armed){reset();return}
    const h=hands[0]
    if(h.id!==oneId){oneId=h.id;single=null;fired=false}
    if(!fist(h)){
      single=null
      if(h.form?.amount>.55)fired=false
      return
    }
    single??=now
    if(!fired&&now-single>=800){fired=true;return 'night'}
  }
  return {sample,reset,get armed(){return armed},get dual(){return double!==null},get single(){return single!==null&&!fired}}
}
