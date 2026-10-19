import * as T from 'three';
import {createFood} from './food.js';
import {reachHand} from './characters.js';
export function createEating(scene,player){
 let food=null,elapsed=0;const duration=3.6;
 return {get active(){return !!food;},start(item){this.stop();food=createFood(item);scene.add(food.root);elapsed=0;},stop(){food?.dispose();food=null;},update(dt){if(!food)return false;elapsed+=dt;const phase=Math.min(1,elapsed/duration),lift=Math.sin(Math.min(1,phase*1.45)*Math.PI),bite=.5+.5*Math.sin(phase*Math.PI*6);
  const target=new T.Vector3(.15-lift*.08,1.13+lift*(food.drink?.47:.36),-.39+lift*.19);reachHand(player,1,target);if(!food.drink)reachHand(player,0,new T.Vector3(-.12,1.14+lift*.32,-.32+lift*.15));player.root.updateWorldMatrix(true,true);
  const hand=player.arms[1].hand.getWorldPosition(new T.Vector3());food.root.position.copy(hand);food.root.quaternion.copy(player.root.quaternion);food.root.rotateX(food.drink?-lift*.6:0);food.root.scale.setScalar(food.drink?.75:.8);food.root.position.y-=food.drink?.28:.10;player.head.rotation.x=lift*.10+bite*.025;
  if(elapsed>=duration){this.stop();return true;}return false;},snapshot:()=>food?{kind:food.kind,drink:food.drink,progress:elapsed/duration}:null};
}
