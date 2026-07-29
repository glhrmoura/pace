import type { PomodoroPhase } from '@/shared/types/pomodoro'
import { translate } from '@/shared/i18n'
import { PomodoroSound } from '@/shared/services/pomodoro.sound'
import { SettingsService } from '@/shared/services/settings'

const phaseNotice = async (
  completed: PomodoroPhase,
  next: PomodoroPhase | null,
): Promise<{ title: string; message: string }> => {
  const { locale } = await SettingsService.get()

  if (completed === 'focus') {
    return {
      title: translate(locale, 'notify.focusTitle'),
      message: translate(
        locale,
        next === 'longBreak' ? 'notify.focusLong' : 'notify.focusShort',
      ),
    }
  }

  if (completed === 'shortBreak') {
    return {
      title: translate(locale, 'notify.breakTitle'),
      message: translate(locale, 'notify.breakBody'),
    }
  }

  return {
    title: translate(locale, 'notify.longBreakTitle'),
    message: translate(locale, 'notify.longBreakBody'),
  }
}

const notifyPhaseComplete = async (
  completed: PomodoroPhase,
  next: PomodoroPhase | null,
) => {
  const settings = await SettingsService.get()
  if (!settings.notificationsEnabled) return

  const { title, message } = await phaseNotice(completed, next)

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
