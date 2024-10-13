const toHHMMSS = (time) => {
  const sec = parseInt(time, 10);
  const hours = Math.floor(sec / 3600);
  const minutes = Math.floor(sec / 60) % 60;
  const seconds = sec % 60;

  return [hours, minutes, seconds].map((v) => (v < 10 ? '0' + v : v)).join(':');
};

const toMillisecond = (hours, minutes, seconds) => {
  return (hours * 60 * 60 * 1000) + (minutes * 60 * 1000) + (seconds * 1000);
};

export const TimeUtil = {
  toHHMMSS,
  toMillisecond,
};
