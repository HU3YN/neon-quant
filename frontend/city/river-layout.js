export const CANAL={left:67,right:77,bottom:-2.7,water:-2.96};
export const CROSSINGS=[{z:-106,half:15.7,road:true},{z:86,half:15.7,road:true},{z:-35,half:2.3,road:false},{z:35,half:2.3,road:false}];
export function bankHeight(x){if(x<=62||x>=82)return .23;if(x<65)return .23-(x-62)/3*2.93;if(x>79)return .23-(82-x)/3*2.93;return -2.7;}
export function riverGround(x,z,y=0){if(x<60||x>84||z< -160||z>150)return null;const bridge=CROSSINGS.find(c=>Math.abs(z-c.z)<=c.half);if(bridge&&y>-.6)return bridge.road&&Math.abs(z-bridge.z)<11.1?0:.23;return x>CANAL.left&&x<CANAL.right?CANAL.water:bankHeight(x);}
