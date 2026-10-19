// Fictional-credit casino rules. No network, brokerage or account dependencies.
export const STAKES=[10,20,50,100];
export const WHEEL=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
const RED=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
export const wheelColor=n=>n===0?'green':RED.has(n)?'red':'black';
const money=n=>Math.round(n*100)/100;
export function shuffledDeck(random=Math.random){const deck=Array.from({length:52},(_,i)=>({rank:i%13+1,suit:Math.floor(i/13)}));for(let i=deck.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}return deck;}
export function handValue(cards){let n=cards.reduce((a,c)=>a+(c.rank===1?11:Math.min(10,c.rank)),0),aces=cards.filter(c=>c.rank===1).length;while(n>21&&aces-- >0)n-=10;return n;}
export const baccaratValue=cards=>cards.reduce((n,c)=>n+Math.min(c.rank,10)%10,0)%10;
export function bankerDraws(total,third){if(third===null)return total<=5;return total<=2||(total===3&&third!==8)||(total===4&&third>=2&&third<=7)||(total===5&&third>=4&&third<=7)||(total===6&&third>=6&&third<=7);}
export function slotOutcome(random=Math.random){
 const grid=Array.from({length:5},()=>Array.from({length:3},()=>Math.floor(random()*8))),lines=[[0,0,0,0,0],[1,1,1,1,1],[2,2,2,2,2],[0,1,2,1,0],[2,1,0,1,2]];let multiple=0;const wins=[];
 for(const rows of lines){const symbols=rows.map((r,c)=>grid[c][r]),symbol=symbols.find(s=>s!==0)??0;let count=0;for(const s of symbols){if(s===symbol||s===0)count++;else break;}if(count>=3){const pay=[0,0,0,1,3,10][count]*(symbol===0?3:1);multiple+=pay/5;wins.push({rows,count});}}
 // Original pearl feature: six or more pearls launch a visible, three-respin hold feature.
 const held=grid.map(col=>col.map(s=>s===1?1+Math.floor(random()*5):0)),history=[];let count=held.flat().filter(Boolean).length;
 if(count>=6){let remaining=3;for(let step=0;step<40&&remaining>0&&count<15;step++){let added=0;for(const col of held)for(let r=0;r<3;r++)if(!col[r]&&random()<.08){col[r]=1+Math.floor(random()*10);added++;}count+=added;remaining=added?3:remaining-1;history.push({held:held.map(c=>[...c]),remaining});}multiple+=held.flat().reduce((a,b)=>a+b,0)/5;}
 return {grid,multiple,wins,bonus:history};
}
export class CasinoEngine {
 constructor(wallet,random=Math.random){this.wallet=wallet;this.random=random;this.round=null;}
 start(kind,bet,choice='red'){
  if(this.round&&!this.round.settled)throw new Error('Finish the current round first.');if(!STAKES.includes(bet))throw new Error('Choose a listed stake.');
  if(!['roulette','slots','blackjack','baccarat'].includes(kind))throw new Error('Unknown table.');
  if(kind==='roulette'&&!['red','black','green'].includes(choice))throw new Error('Choose red, black or green.');
  if(kind==='baccarat'&&!['player','banker','tie'].includes(choice))throw new Error('Choose player, banker or tie.');
  this.wallet.spend(bet);const r=this.round={kind,bet,choice,settled:false,ready:false,stage:'animating',payout:0,player:[],dealer:[],actions:[]};
  if(kind==='roulette'){r.number=Math.floor(this.random()*37);r.color=wheelColor(r.number);r.payout=r.color===choice?bet*(choice==='green'?36:2):0;r.label=`${r.number} ${r.color.toUpperCase()}`;r.ready=true;}
  else if(kind==='slots'){Object.assign(r,slotOutcome(this.random));r.payout=money(bet*r.multiple);r.label=r.bonus.length?'PEARL HOLD FEATURE':r.payout?'WINNING LINE':'NEXT SPIN AWAITS';r.ready=true;}
  else{r.deck=shuffledDeck(this.random);r.player.push(r.deck.pop());r.dealer.push(r.deck.pop());r.player.push(r.deck.pop());r.dealer.push(r.deck.pop());
   if(kind==='blackjack'){r.stage='player';if(handValue(r.player)===21||handValue(r.dealer)===21){const p=handValue(r.player),d=handValue(r.dealer);r.payout=p===d?bet:p===21?money(bet*2.5):0;r.label=p===d?'NATURAL PUSH':p===21?'BLACKJACK':'DEALER BLACKJACK';r.ready=true;}}
   else this.baccarat();
  }return r;
 }
 hit(){const r=this.round;if(!r||r.kind!=='blackjack'||r.ready)return false;r.player.push(r.deck.pop());r.actions.push('hit');if(handValue(r.player)>21){r.payout=0;r.label='BUST';r.ready=true;}else if(handValue(r.player)===21)this.stand();return true;}
 stand(){const r=this.round;if(!r||r.kind!=='blackjack'||r.ready)return;while(handValue(r.dealer)<17)r.dealer.push(r.deck.pop());const p=handValue(r.player),d=handValue(r.dealer);r.payout=p>21?0:d>21||p>d?r.bet*2:p===d?r.bet:0;r.label=p>21?'BUST':d>21?'DEALER BUST':p>d?'PLAYER WINS':p===d?'PUSH':'DEALER WINS';r.ready=true;r.stage='dealer';}
 double(){const r=this.round;if(!r||r.kind!=='blackjack'||r.ready||r.player.length!==2)return false;this.wallet.spend(r.bet);r.bet*=2;r.player.push(r.deck.pop());this.stand();return true;}
 baccarat(){const r=this.round,p=baccaratValue(r.player),b=baccaratValue(r.dealer);if(p<8&&b<8){let third=null;if(p<=5){const card=r.deck.pop();r.player.push(card);third=Math.min(card.rank,10)%10;}if(bankerDraws(b,third))r.dealer.push(r.deck.pop());}const finalP=baccaratValue(r.player),finalB=baccaratValue(r.dealer),winner=finalP>finalB?'player':finalP<finalB?'banker':'tie';r.payout=winner===r.choice?money(r.bet*(winner==='tie'?9:winner==='banker'?1.95:2)):winner==='tie'&&r.choice!=='tie'?r.bet:0;r.label=`${winner.toUpperCase()} / ${finalP} : ${finalB}`;r.ready=true;}
 settle(){const r=this.round;if(!r?.ready||r.settled)return false;r.settled=true;r.stage='complete';this.wallet.credits=Math.min(1000000,money(this.wallet.credits+r.payout));this.wallet.record(`${r.kind}: ${r.label} · ${r.payout} PC returned`);return true;}
 leave(){if(this.round&&!this.round.ready)this.stand();this.settle();}
}
