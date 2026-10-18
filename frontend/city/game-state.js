import {VENUE_BY_ID,VENUES} from './venues.js';
export const SAVE_KEY='neon-meridian-play-v3';
const RED=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
export class GameState {
 constructor(storage=null){this.storage=storage;this.credits=5000;this.inventory=[];this.jacket='#486073';this.energy=100;this.bestReaction=null;this.home=false;this.log=[];
  try{const s=JSON.parse(storage?.getItem(SAVE_KEY)||'null');if(s&&Number.isFinite(s.credits)&&s.credits>=0){this.credits=Math.min(1000000,Math.floor(s.credits));const catalog=VENUES.flatMap(v=>v.menu||[]);this.inventory=Array.isArray(s.inventory)?s.inventory.slice(0,100).flatMap(x=>{const item=x&&catalog.find(i=>i.id===x.id);return item&&typeof x.uid==='string'?[{...item,uid:x.uid}]:[];}):[];this.jacket=/^#[0-9a-f]{6}$/i.test(s.jacket)?s.jacket:this.jacket;this.home=!!s.home;this.bestReaction=Number.isFinite(s.bestReaction)?s.bestReaction:null;}}catch{}
 }
 save(){try{this.storage?.setItem(SAVE_KEY,JSON.stringify({credits:this.credits,inventory:this.inventory,jacket:this.jacket,home:this.home,bestReaction:this.bestReaction}));}catch{}}
 record(message){this.log.unshift(message);this.log=this.log.slice(0,8);this.save();}
 spend(amount){if(!Number.isFinite(amount)||amount<0||!Number.isInteger(amount))throw new Error('Invalid play-credit amount.');if(this.credits<amount)throw new Error('Not enough play credits. Refill them from your phone.');this.credits-=amount;}
 buy(venueId,itemId){const item=VENUE_BY_ID[venueId]?.menu?.find(i=>i.id===itemId);if(!item)throw new Error('Item unavailable.');if(this.inventory.length>=100)throw new Error('Inventory is full. Eat a meal before ordering more.');this.spend(item.price);this.inventory.push({...item,uid:globalThis.crypto?.randomUUID?.()||`${Date.now()}-${Math.random()}`});if(item.type==='jacket')this.jacket=item.color;this.record(`Purchased ${item.name} · ${item.price} play credits`);return item;}
 eat(uid){const i=this.inventory.findIndex(x=>x.uid===uid&&x.type==='food');if(i<0)throw new Error('That meal is no longer in your inventory.');const [item]=this.inventory.splice(i,1);this.energy=Math.min(100,this.energy+35);this.record(`Enjoyed ${item.name}`);return item;}
 equip(uid){const item=this.inventory.find(x=>x.uid===uid&&x.type==='jacket');if(!item)throw new Error('Choose a jacket you own.');this.jacket=item.color;this.record('Equipped '+item.name);}
 bet(game,amount,choice,random=Math.random){if(![10,25,50,100].includes(amount))throw new Error('Choose a listed play-credit bet.');this.spend(amount);let payout=0,result;
  if(game==='roulette'){if(!['red','black','green'].includes(choice)){this.credits+=amount;throw new Error('Choose red, black or green.');}const number=Math.min(36,Math.floor(random()*37)),color=number===0?'green':RED.has(number)?'red':'black';payout=color===choice?amount*(color==='green'?36:2):0;result=`${number} · ${color.toUpperCase()}`;}
  else if(game==='slots'){const icons=['◇','⚡','☾','◎','✦'],reels=Array.from({length:3},()=>Math.min(4,Math.floor(random()*5)));payout=reels.every(v=>v===reels[0])?amount*12:reels[0]===reels[1]||reels[1]===reels[2]?amount*2:0;result=reels.map(v=>icons[v]).join('   ');}
  else{this.credits+=amount;throw new Error('Unknown game.');}
  this.credits=Math.min(1000000,this.credits+payout);this.record(`${game}: ${result} · ${payout?`returned ${payout}`:'no return'} play credits`);return {result,payout,net:payout-amount};
 }
 refill(){this.credits=Math.max(this.credits,5000);this.record('Fictional play credits refilled. No money or account connection.');}
}
