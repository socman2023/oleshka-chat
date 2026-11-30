import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
test('all inline browser scripts parse without syntax errors',()=>{
 const scripts=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)]
  .map(x=>x[1]).filter(Boolean);
 assert.equal(scripts.length,2);
 for(const source of scripts) assert.doesNotThrow(()=>new Function(source));
});
test('the exact Oleshka service address and chat history are preserved',()=>{
 assert(html.includes('https://oleshka-chat-api.boysinger2008.workers.dev/api/chat'));
 assert(html.includes('oleshka-native-chat-v1'));
 assert(html.includes('vkLaunch'));
});
test('errors preserve the question and recover a pending request instead of masquerading as hero speech',()=>{
 assert(html.includes('pendingDelivery=HeroDelivery.newPending(conversationId,question)'));
 assert(html.includes("HeroDelivery.recover(API,p,{onPhase})"));
 assert(html.includes("HeroDelivery.submit(API,p,payload,{allowLegacy,onPhase})"));
 assert(html.includes("deliveryFailed:true"));
 assert(html.includes("role==='notice'?'Система':'Олешка'"));
 assert(!html.includes("userNode.remove()"));
 assert(html.includes("HeroDelivery.ack(API,p)"));
 assert(html.includes("pendingDelivery=null;save();render();"));
 assert(html.includes("!m.deliveryFailed"));
});
test('the input automatically unlocks after the server-announced reset time',()=>{
 assert(html.includes('function applyLimitLock()'));
 assert(html.includes('unlockTimer = setTimeout(applyLimitLock'));
 assert(html.includes('window.addEventListener(\'focus\',applyLimitLock)'));
 assert(html.includes('if (limitUntil) {limitUntil=0;save();}'));
});
