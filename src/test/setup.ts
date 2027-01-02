import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// Removes each test's components so they cannot affect the next test.
afterEach(cleanup)

// The pretend browser (jsdom) cannot open or close a <dialog>, so these simple
// versions stand in. Focus and Escape have to be checked in a real browser.
HTMLDialogElement.prototype.showModal = function () {
  this.open = true
}
HTMLDialogElement.prototype.close = function () {
  this.open = false
}
