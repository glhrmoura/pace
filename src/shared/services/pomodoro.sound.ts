const OFFSCREEN_PATH = 'src/offscreen/index.html'

const hasOffscreenDocument = async () => {
  if (!chrome.runtime.getContexts) return false

  const contexts = await chrome.runtime.getContexts({
    contextTypes: [chrome.runtime.ContextType.OFFSCREEN_DOCUMENT],
    documentUrls: [chrome.runtime.getURL(OFFSCREEN_PATH)],
  })

  return contexts.length > 0
}

const ensureOffscreenDocument = async () => {
  if (await hasOffscreenDocument()) return

  try {
    await chrome.offscreen.createDocument({
      url: OFFSCREEN_PATH,
      reasons: [chrome.offscreen.Reason.AUDIO_PLAYBACK],
      justification: 'Play an alert when a pomodoro phase ends',
    })
  } catch {
    return
  }
}

const playAlert = async () => {
  try {
    await ensureOffscreenDocument()

    for (let attempt = 0; attempt < 8; attempt += 1) {
      try {
        await chrome.runtime.sendMessage({ type: 'pomodoro.playAlert' })
        return
      } catch {
        await new Promise((resolve) => {
          setTimeout(resolve, 40)
        })
      }
    }
  } catch {
    return
  }
}

export const PomodoroSound = {
  playAlert,
}
