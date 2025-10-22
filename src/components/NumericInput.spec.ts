import { describe, it, expect, vi } from 'vitest'
import { render, fireEvent } from '@testing-library/vue'
import NumericInput from './NumericInput.vue'

function getInput(container: HTMLElement): HTMLInputElement {
  const input = container.querySelector('input') as HTMLInputElement
  if (!input) throw new Error('input not found')
  return input
}

describe('NumericInput', () => {
  it('renders and shows formatted value while emitting raw digits', async () => {
    const onUpdate = vi.fn()
    const { container, rerender } = render(NumericInput, {
      props: {
        modelValue: null,
        'onUpdate:modelValue': onUpdate,
        placeholder: '0',
      },
    })

    const input = getInput(container)

    // type letters and digits; letters should be ignored
    await fireEvent.keyDown(input, { key: 'a' })
    await fireEvent.input(input, { target: { value: 'a' } })
    expect(onUpdate).not.toHaveBeenCalled()

    await fireEvent.keyDown(input, { key: '1' })
    await fireEvent.input(input, { target: { value: '1' } })
    expect(onUpdate).toHaveBeenLastCalledWith('1')

    await fireEvent.keyDown(input, { key: '2' })
    await fireEvent.input(input, { target: { value: '12' } })
    expect(onUpdate).toHaveBeenLastCalledWith('12')

    await fireEvent.keyDown(input, { key: '3' })
    await fireEvent.input(input, { target: { value: '123' } })
    expect(onUpdate).toHaveBeenLastCalledWith('123')

    await fireEvent.keyDown(input, { key: '4' })
    await fireEvent.input(input, { target: { value: '1234' } })
    expect(onUpdate).toHaveBeenLastCalledWith('1234')

    // Rerender with the latest raw value to reflect controlled v-model
    await rerender({ modelValue: '1234', 'onUpdate:modelValue': onUpdate })

    // input should show formatted with space
    expect(getInput(container).value).toBe('1 234')
  })

  it('allows paste with non-digit characters and keeps only digits', async () => {
    const onUpdate = vi.fn()
    const { container, rerender } = render(NumericInput, {
      props: { modelValue: null, 'onUpdate:modelValue': onUpdate },
    })
    const input = getInput(container)

    await fireEvent.input(input, { target: { value: 'abc12-34x' } })
    expect(onUpdate).toHaveBeenLastCalledWith('1234')
    await rerender({ modelValue: '1234', 'onUpdate:modelValue': onUpdate })
    expect(getInput(container).value).toBe('1 234')
  })
})
