<template>
  <div class="inline-flex items-center">
    <input
      ref="inputRef"
      :name="name"
      :disabled="disabled"
      :placeholder="placeholder"
      :aria-label="ariaLabel"
      :value="formatted"
      class="border-b border-gray-300 outline-none bg-transparent"
      type="text"
      :style="{ width: widthPx }"
      @keydown="onKeydown"
      @input="onInput"
    />
    <span ref="measureRef" class="invisible absolute -z-10 whitespace-pre px-0"></span>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { stripNonDigits, formatWithSpaces, isEditKey, nextCaretPosAfterFormat } from '@/utils/numberFormat'

type Props = {
  modelValue: string | null
  placeholder?: string
  disabled?: boolean
  name?: string
  ariaLabel?: string
  minWidth?: number
  maxWidth?: number
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: null,
  placeholder: '',
  disabled: false,
  name: undefined,
  ariaLabel: 'Numeric input',
  minWidth: 72,
  maxWidth: undefined,
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | null): void
}>()

const inputRef = ref<HTMLInputElement | null>(null)
const measureRef = ref<HTMLSpanElement | null>(null)

// raw value to backend, formatted for display
const raw = ref<string>(props.modelValue ? stripNonDigits(props.modelValue) : '')
const formatted = computed(() => formatWithSpaces(raw.value))

// auto width
const widthPx = ref<string>(`${props.minWidth}px`)
function updateWidth() {
  const span = measureRef.value
  if (!span) return
  // apply the same font styles as the input using getComputedStyle
  const input = inputRef.value
  if (input) {
    const cs = getComputedStyle(input)
    span.style.font = cs.font
    span.style.letterSpacing = cs.letterSpacing
    span.style.padding = cs.padding
    span.style.border = '0'
  }
  span.textContent = formatted.value || props.placeholder || '0'
  const rect = span.getBoundingClientRect()
  const desired = Math.ceil(rect.width)
  const min = props.minWidth
  const max = props.maxWidth ?? Infinity
  widthPx.value = `${Math.min(Math.max(desired, min), max)}px`
}

function onKeydown(e: KeyboardEvent) {
  // allow editing keys; digits — through input; others — block
  if (isEditKey(e)) return
  if (/^\d$/.test(e.key)) return
  e.preventDefault()
}

function onInput(e: Event) {
  const target = e.target as HTMLInputElement
  const prev = formatted.value
  const prevCaret = target.selectionStart ?? prev.length
  const next = stripNonDigits(target.value)

  const changed = next !== raw.value
  // update raw and display
  raw.value = next

  nextTick(() => {
    const input = inputRef.value
    if (!input) return
    // correct caret
    const caret = nextCaretPosAfterFormat(prev, prevCaret, next)
    input.setSelectionRange(caret, caret)
  })

  if (changed) {
    emit('update:modelValue', next || null)
  }
  updateWidth()
}

watch(
  () => props.modelValue,
  (v) => {
    const digits = v ? stripNonDigits(v) : ''
    if (digits !== raw.value) {
      raw.value = digits
      nextTick(updateWidth)
    }
  },
  { immediate: true }
)

onMounted(() => {
  updateWidth()
})
</script>

<style scoped>
/* inherit font for exact measurement */
input {
  padding: 0;
}
</style>
