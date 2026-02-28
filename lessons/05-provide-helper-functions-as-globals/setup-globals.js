async function test(title, callback) {
  try {
    await callback()
    console.log(`✓ ${title}`)
  } catch (error) {
    console.error(`✕ ${title}`)
    console.error(error)
  }
}

function expect(actual) {
  return {
    toBe(expected) {
      if (actual !== expected) {
        throw new Error(`${actual} is not equal to ${expected}`)
      }
    }
  }
}

// we add the following lines to make the functions global. So they can be used without importing them.
global.test = test
global.expect = expect

// Then, when we run the test, we can do:
// node --require ./setup-globals.js index.js
