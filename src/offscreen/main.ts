const playPartial = (
  context: AudioContext,
  frequency: number,
  startAt: number,
  duration: number,
  volume: number,
) => {
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  const filter = context.createBiquadFilter()

  oscillator.type = 'triangle'
  oscillator.frequency.value = frequency

  filter.type = 'lowpass'
  filter.frequency.value = frequency * 4
  filter.Q.value = 0.7

  oscillator.connect(filter)
  filter.connect(gain)
  gain.connect(context.destination)

  const attack = 0.015
  const release = Math.max(duration - attack, 0.08)

  gain.gain.setValueAtTime(0.0001, startAt)
  gain.gain.exponentialRampToValueAtTime(volume, startAt + attack)
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + attack + release)

  oscillator.start(startAt)
  oscillator.stop(startAt + duration)
}

const playChime = (
  context: AudioContext,
  frequency: number,
  startAt: number,
  duration: number,
  volume: number,
) => {
  playPartial(context, frequency, startAt, duration, volume)
  playPartial(context, frequency * 2, startAt, duration * 0.85, volume * 0.28)
  playPartial(context, frequency * 3, startAt, duration * 0.55, volume * 0.12)
}

const playAlert = async () => {
  const context = new AudioContext()
  const now = context.currentTime

  playChime(context, 523.25, now, 0.42, 0.18)
  playChime(context, 659.25, now + 0.14, 0.48, 0.2)
  playChime(context, 783.99, now + 0.3, 0.7, 0.22)

  await new Promise((resolve) => {
    window.setTimeout(resolve, 1100)
  })

  await context.close()
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type !== 'pomodoro.playAlert') return

  void playAlert()
    .then(() => sendResponse({ ok: true }))
    .catch(() => sendResponse({ ok: false }))

  return true
})
