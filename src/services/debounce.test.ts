import { debounce } from './debounce'

jest.useFakeTimers()

describe('debounce', () => {
  it('calls the function once after the delay', () => {
    const fn = jest.fn()
    const d = debounce(fn, 100)
    d('a'); d('b'); d('c')
    expect(fn).not.toHaveBeenCalled()
    jest.advanceTimersByTime(100)
    expect(fn).toHaveBeenCalledTimes(1)
    expect(fn).toHaveBeenCalledWith('c')
  })
})
