<h1 align="center">
  JavaScript Testing Fundamentals
</h1>

<p align="center" style="font-size: 1.2rem;">
  Learn how automated JavaScript testing works by building your own framework!
</p>

<hr />

Order of material:

1.  `simple.js`
2.  `assertion-library.js`
3.  `testing-framework.js`
4.  `async-await.js`
5.  `globals.js`
6.  `jest.test.js`

The files are intended to test the `math` module.

To run the files, run `node lessons/<lesson-filename>.js`.

> For the `global` one, run `node -r ./setup-globals.js ./lessons/globals.js`
>
> For the `jest.test.js` one, run `npx jest`.

I preferred to use vitest:
- pnpm vitest -D -E
- pnpm vitest

Vitest requires to import testing utilities by default.
In order to enable globals, this is required:

// vitest.config.ts
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    globals: true,
  },
})

In my case, it didn't work because the esbuild version requires a more recent macOS version