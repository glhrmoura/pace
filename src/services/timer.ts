import { TimerProps } from '@/types/timer';

interface TimerStorage {
  list: TimerProps[];
  current: TimerProps;
}

const storage: TimerStorage = {
  list: [],
  current: null,
};

const data = async (): Promise<TimerStorage> => {
  const { timer } = await chrome.storage.local.get('timer');

  return timer;
};

const getCurrent = async (): Promise<TimerProps> => {
  const { current } = await data();

  return current;
};

const setCurrent = async (timer: TimerProps): Promise<void> => {
  const { current, ...rest } = await data();

  const updated = {
    ...rest,
    current: timer,
  };

  await chrome.storage.local.set({ timer: updated });
};

const addListItem = async (timer: TimerProps) => {
  const { list = [], ...rest } = await data();

  const updated = {
    ...rest,
    list: [...list, timer],
  };

  await chrome.storage.local.set({ timer: updated });
};

const resetList = async () => {
  const { list = [], ...rest } = await data();

  const updated = {
    ...rest,
    list: [],
  };

  await chrome.storage.local.set({ timer: updated });
};

const init = async (timer: TimerStorage): Promise<void> => {
  if (timer) return;

  await chrome.storage.local.set({ timer: storage });
};

(async () => {
  init(await data());
})();

export const TimerService = {
  data,
  getCurrent,
  resetList,
  setCurrent,
  addListItem,
};
