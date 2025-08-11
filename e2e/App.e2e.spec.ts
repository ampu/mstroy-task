import {test, expect} from '@playwright/test'

/** @see https://playwright.dev/docs/intro */
test.describe(`App`, () => {
  test(`renders`, async ({page}) => {
    await page.goto(`/`)
    await expect(page.locator(`#app`)).toMatchAriaSnapshot()
  })
})
