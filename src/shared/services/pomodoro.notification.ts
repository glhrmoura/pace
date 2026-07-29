import type { PomodoroPhase } from '@/shared/types/pomodoro'
import { PomodoroSound } from '@/shared/services/pomodoro.sound'

const phaseNotice = (
  completed: PomodoroPhase,
  next: PomodoroPhase,
): { title: string; message: string } => {
  if (completed === 'focus') {
    return {
      title: 'Focus complete',
      message:
        next === 'longBreak'
          ? 'Time for a long break'
          : 'Time for a short break',
    }
  }

  if (completed === 'shortBreak') {
    return {
      title: 'Break over',
      message: 'Back to focus',
    }
  }

  return {
    title: 'Long break over',
    message: 'Starting a new cycle',
  }
}

const notifyPhaseComplete = async (
  completed: PomodoroPhase,
  next: PomodoroPhase,
) => {
  const { title, message } = phaseNotice(completed, next)

  void PomodoroSound.playAlert()

  try {
    await chrome.notifications.create({
      type: 'basic',
      iconUrl: chrome.runtime.getURL('icons/icon-128.png'),
      title,
      message,
      silent: true,
    })
  } catch {
    return
  }
}

export const PomodoroNotification = {
  notifyPhaseComplete,
}
