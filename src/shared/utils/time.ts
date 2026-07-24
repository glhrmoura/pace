const toHHMMSS = (time: number | string) => {
  const sec = parseInt(String(time), 10)
  const hours = Math.floor(sec / 3600)
  const minutes = Math.floor(sec / 60) % 60
  const seconds = sec % 60

  return [hours, minutes, seconds]
    .map((v) => (v < 10 ? '0' + v : v))
    .join(':')
}

const toMillisecond = (hours: number, minutes: number, seconds: number) => {
  return hours * 60 * 60 * 1000 + minutes * 60 * 1000 + seconds * 1000
}

export const TimeUtil = {
  toHHMMSS,
  toMillisecond,
}
