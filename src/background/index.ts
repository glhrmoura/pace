import { PomodoroRuntime } from '@/shared/services/pomodoro.runtime'

chrome.runtime.onInstalled.addListener(() => {
  void PomodoroRuntime.syncFromStorage()
})

chrome.runtime.onStartup.addListener(() => {
  void PomodoroRuntime.syncFromStorage()
})

chrome.alarms.onAlarm.addListener((alarm) => {
  void PomodoroRuntime.handleAlarm(alarm.name)
})

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type !== 'pomodoro.completeIfDue') return

  void PomodoroRuntime.completeIfDue().then((session) => {
    sendResponse({ session })
  })

  return true
})
