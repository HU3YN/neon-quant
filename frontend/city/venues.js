const food=(id,name,price,color)=>({id,name,price,color,type:'food'});
const goods=(id,name,price,type='item',color)=>({id,name,price,type,color});
export const VENUES=[
 {id:'food',name:'Noodle / 88',kind:'food',x:-27,z:30,angle:Math.PI/2,color:'#ffbd76',menu:[food('ramen','Midnight ramen',24,'#efbd72'),food('gyoza','Crispy gyoza',12,'#c6df9c')]},
 {id:'repair',name:'Patch Bay',kind:'repair',x:-27,z:-48,angle:Math.PI/2,color:'#7bf6cf'},
 {id:'arcade',name:'Pixel District',kind:'arcade',x:-27,z:-86,angle:Math.PI/2,color:'#b39cff'},
 {id:'icecream',name:'Zero Kelvin',kind:'food',x:98,z:-132,angle:0,color:'#9fe5ff',menu:[food('gelato','Aurora gelato',10,'#b7d4ff'),food('sundae','Pink comet sundae',14,'#ffa9d7')]},
 {id:'dessert',name:'Sugar Circuit',kind:'food',x:98,z:-80,angle:Math.PI,color:'#ff9bd0',menu:[food('mochi','Citrus mochi',9,'#f1c5df'),food('cake','Starlight cake',16,'#ffe5b6')]},
 {id:'books',name:'Orbital Books',kind:'shop',x:140,z:-80,angle:Math.PI,color:'#c9e3ad',menu:[goods('book','Stories from Meridian',18),goods('atlas','Orbital atlas',32)]},
 {id:'clothing',name:'Thread / Future',kind:'clothing',x:165,z:-62,angle:Math.PI/2,color:'#ff86c7',menu:[goods('coat-cyan','Ion blue jacket',85,'jacket','#329caf'),goods('coat-pink','Fuchsia street coat',85,'jacket','#c95791'),goods('coat-gold','Amber flight jacket',95,'jacket','#ba894b'),goods('coat-black','Obsidian jacket',70,'jacket','#26303c')]},
 {id:'sushi',name:'Koi / Station',kind:'food',x:165,z:-24,angle:Math.PI/2,color:'#ff927e',menu:[food('sushi','Neon maki set',28,'#ef907a'),food('miso','Miso and rice',14,'#dfc990')]},
 {id:'club',name:'Pulse / 2089',kind:'club',x:165,z:16,angle:Math.PI/2,color:'#d17aff'},
 {id:'casino',name:'Probability Club',kind:'casino',x:165,z:56,angle:Math.PI/2,color:'#f7d481'},
 {id:'restaurant',name:'Solar Kitchen',kind:'food',x:219,z:-70,angle:-Math.PI/2,color:'#f5b975',menu:[food('curry','Solar vegetable curry',26,'#e9b75a'),food('rice','Garden rice bowl',20,'#a9d78a')]},
 {id:'bar',name:'Low Orbit',kind:'bar',x:219,z:-32,angle:-Math.PI/2,color:'#76c8ff',menu:[food('tonic','Electric citrus tonic',12,'#a4eafd'),food('fizz','Violet nebula fizz',15,'#b8a7ee')]},
 {id:'apartments',name:'Skyline Residences',kind:'home',x:219,z:8,angle:-Math.PI/2,color:'#92ead8'},
 {id:'shop',name:'Night Market',kind:'shop',x:219,z:48,angle:-Math.PI/2,color:'#f4c96e',menu:[goods('companion','Pocket robot figurine',45),goods('camera','Instant city camera',65),goods('plant','Bioluminescent plant',35)]},
 {id:'diner',name:'Chrome Diner',kind:'food',x:27,z:59,angle:0,color:'#fcaa80',menu:[food('burger','Meridian veggie burger',22,'#dca769'),food('fries','Comet fries',8,'#f0c574')]},
 {id:'garden',name:'Battery Bloom',kind:'shop',x:98,z:59,angle:0,color:'#a4e7a5',menu:[goods('bonsai','Circuit bonsai',55),goods('fern','Luminous fern',25)]},
 {id:'tea',name:'Boba Transit',kind:'food',x:27,z:112,angle:Math.PI,color:'#eda8dc',menu:[food('boba','Moon milk tea',10,'#deb394'),food('matcha','Iced matcha',11,'#aad3a2')]},
 {id:'homes',name:'Arc Light Homes',kind:'home',x:98,z:112,angle:Math.PI,color:'#a5ccff'},
 {id:'loft',name:'Meridian Skyhome',kind:'home',x:98,z:-5,angle:0,color:'#c0e5e8',size:26},
];
// Compact infill follows the existing block, preserving road and canal clearance.
const infill=[
 ['wire-mart','Wire Mart',-27,11.5,10,Math.PI/2],['volt-mart','Volt Stop',-27,-28.5,12,Math.PI/2],['tiny-mart','Tiny Market',-27,-67,10,Math.PI/2],
 ['west-home','Westward Apartments',-27,68,24,Math.PI/2,'home'],['west-charge','West Charge & Go',-27,109,22,Math.PI/2,'convenience',true],
 ['east-charge','Ion Fuel & Market',219,-100,22,-Math.PI/2,'convenience',true],['mint-mart','Mint Market',219,-51,10,-Math.PI/2],['byte-mart','Byte Bites',219,-12,10,-Math.PI/2],['orbit-mart','Orbit Express',219,28,10,-Math.PI/2],
 ['east-home','Eastbank Living',219,83,22,-Math.PI/2,'home'],['north-home','Northlight Homes',219,-130,22,-Math.PI/2,'home'],
 ['north-mart','Northstar Market',27,-132,22,0],['canal-mart','Canal Pantry',51,-132,14,0],['north-charge','Neon Fuel & Go',134,-132,22,0,'convenience',true],['north-rise','Rainhouse Apartments',170,-132,22,0,'home'],
 ['inner-mart','Signal Supply',51,-80,18,Math.PI],['south-mart','Afterhours Market',51,112,14,Math.PI],['south-rise','Sunset Apartments',134,112,22,Math.PI,'home'],['south-charge','South Grid Charging',170,112,22,Math.PI,'convenience',true],['south-shop','Lantern Market',134,59,22,0],
 ['canal-home-a','Canal House One',51,-55,18,-Math.PI/2,'home'],['canal-shop-a','Canal Corner',51,-27,18,-Math.PI/2],['canal-home-b','Canal House Two',51,1,18,-Math.PI/2,'home'],['canal-shop-b','Copper Pantry',51,29,18,-Math.PI/2],['canal-home-c','Canal House Three',51,57,18,-Math.PI/2,'home'],
 ['inner-home-a','Atlas Apartments',133,-50,22,-Math.PI/2,'home'],['inner-shop-a','Jade Market',133,-18,22,-Math.PI/2],['inner-home-b','Kinetic Apartments',133,14,22,-Math.PI/2,'home'],
 ['central-home','Prism Residences',98,-48,22,0,'home'],['central-shop','Midnight Convenience',98,28,20,0],
];
for(const [id,name,x,z,size,angle,kind='convenience',station=false] of infill)VENUES.push({id,name,x,z,size,angle,kind,station,color:kind==='home'?'#9dc8ff':'#8cf2c1',menu:kind==='convenience'?[food(id+'-chips','Crispy seaweed chips',6,'#cfb77a'),food(id+'-beans','Warm can of beans',8,'#bd704c'),food(id+'-soda','Citrus soda',5,'#8ddbd3')]:undefined});
export const VENUE_BY_ID=Object.fromEntries(VENUES.map(v=>[v.id,v]));
export const isDining=v=>['food','bar'].includes(v.kind);
export function activities(v){return isDining(v)?['sit','order','eat']:v.kind==='club'?['dance','music']:v.kind==='casino'?['slots','roulette']:v.kind==='arcade'?['reaction','memory']:v.kind==='repair'?['repair']:v.kind==='home'?['rest','wardrobe']:['buy','inventory'];}
