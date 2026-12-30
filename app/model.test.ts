import { expect, test } from 'vitest'
import { Visitor, Clerk, Model } from './model'

test('Visitor', () => {
  let arrived = new Date()
  let v1 = new Visitor(1, 'License', arrived)

  expect(v1.id).toBe(1)
  expect(v1.reason).toBe('License')
  expect(v1.arrived).toBe(arrived)
})

test('Clerk', () => {
  let c1 = new Clerk('Reece James', undefined, 0)

  expect(c1.name).toBe('Reece James')
  expect(c1.helpingNow).toBeUndefined()
  expect(c1.numHelped).toBe(0)
})

test('Clerk helps a visitor', () => {
  let c1 = new Clerk('Reece James', undefined, 0)
  let v1 = new Visitor(1, 'License', new Date())

  // assigned after creation, the way the system does it
  c1.helpingNow = v1
  expect(c1.helpingNow).toBe(v1)

  // cleared: clerk is free again and the count goes up
  c1.helpingNow = undefined
  c1.numHelped++
  expect(c1.helpingNow).toBeUndefined()
  expect(c1.numHelped).toBe(1)
})

test('Model', () => {
  let m = new Model()

  expect(m.visitors.length).toBe(0)
  expect(m.clerks.length).toBe(0)
})

test('Model holds visitors and clerks', () => {
  let m = new Model()
  let v1 = new Visitor(1, 'License', new Date())
  let c1 = new Clerk('Reece James', undefined, 0)

  m.visitors.push(v1)
  m.clerks.push(c1)

  expect(m.visitors.length).toBe(1)
  expect(m.visitors[0]).toStrictEqual(v1)
  expect(m.clerks.length).toBe(1)
  expect(m.clerks[0]).toStrictEqual(c1)
})

test('visitor is assigned to open clerk', () => {
  let m = new Model()
  let v1 = new Visitor(1, 'License', new Date())
  let c1 = new Clerk('Reece James', undefined, 0)
  m.visitors.push(v1)
  m.clerks.push(c1)

  c1.helpingNow = v1
  m.visitors = m.visitors.filter(v => v.id !== 1)

  expect(m.visitors.length).toBe(0)
  expect(c1.helpingNow?.id).toBe(1)
})

test('Model remove clerk by name leaves the others', () => {
  let m = new Model()
  m.clerks.push(new Clerk('Reece James', undefined, 0))
  m.clerks.push(new Clerk('Joao Pedro', undefined, 0))

  m.clerks = m.clerks.filter(c => c.name !== 'Reece James')

  expect(m.clerks.length).toBe(1)
  expect(m.clerks[0].name).toBe('Joao Pedro')
})