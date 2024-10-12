const toHHMMSS = (time) => {
  const sec = parseInt(time, 10);
  const hours = Math.floor(sec / 3600);
  const minutes = Math.floor(sec / 60) % 60;
  const seconds = sec % 60;

  return [hours, minutes, seconds].map((v) => (v < 10 ? '0' + v : v)).join(':');
};

export const TimeUtil = {
  toHHMMSS,
};
