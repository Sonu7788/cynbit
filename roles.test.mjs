import test from 'node:test';
import assert from 'node:assert/strict';
import {roles,toggleRole} from './app/roles.mjs';
import {orderRolesByIds,parseCompareIds} from './lib/compareRoles.js';
test('first selection enables picking a second role',()=>assert.deepEqual(toggleRole([],'full-stack'),['full-stack']));
test('second selection preserves order and leaves original selection unchanged',()=>{
 const first=['full-stack'];
 assert.deepEqual(toggleRole(first,'backend'),['full-stack','backend']);
 assert.deepEqual(first,['full-stack']);
});
test('third selection cannot enter a two-role comparison',()=>assert.deepEqual(toggleRole(['full-stack','backend'],'qa'),['full-stack','backend']));
test('deselecting a role allows another pair',()=>{
 const remaining=toggleRole(['full-stack','backend'],'full-stack');
 assert.deepEqual(toggleRole(remaining,'qa'),['backend','qa']);
});
test('unknown roles are ignored',()=>assert.deepEqual(toggleRole(['backend'],'missing'),['backend']));
test('each role has a unique ID, comparison fields and an official posting',()=>{
 assert.equal(new Set(roles.map(role=>role.id)).size,roles.length);
 for(const role of roles){
  assert.ok(role.title&&role.focus&&role.mode&&role.skills.length&&role.work.length);
  assert.equal(new URL(role.url).origin,'https://www.cynbit.in');
  assert.ok(new URL(role.url).pathname.startsWith('/careers/'));
 }
});
test('parseCompareIds normalizes comma-separated and array inputs without duplicates',()=>{
 assert.deepEqual(parseCompareIds('full-stack, backend , full-stack'),['full-stack','backend']);
 assert.deepEqual(parseCompareIds(['qa','backend']),['qa','backend']);
 assert.deepEqual(parseCompareIds(''),[]);
});
test('orderRolesByIds preserves requested ID sequence',()=>{
 const ordered=orderRolesByIds(roles,['qa','full-stack']);
 assert.deepEqual(ordered.map(r=>r.id),['qa','full-stack']);
});
