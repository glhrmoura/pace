import { StopwatchProps } from '@/types/stopwatch';

interface StopwatchStorage {
  list: StopwatchProps[];
  current: StopwatchProps;
}

const storage: StopwatchStorage = {
  list: [],
  current: null,
};

const data = async (): Promise<StopwatchStorage> => {
  const { stopwatch } = await chrome.storage.local.get('stopwatch');

  return stopwatch;
};

const setCurrent = async (stopwatch: StopwatchProps): Promise<void> => {
  const { current, ...rest } = await data();

  const updated = {
    ...rest,
    current: stopwatch,
  };

  await chrome.storage.local.set({ stopwatch: updated });
};

const addListItem = async (stopwatch: StopwatchProps) => {
  const { list = [], ...rest } = await data();

  const updated = {
    ...rest,
    list: [...list, stopwatch],
  };

  await chrome.storage.local.set({ stopwatch: updated });
};

const resetList = async () => {
  const stopwatch = await data();

  const updated = {
    ...stopwatch,
    list: [],
  };

  await chrome.storage.local.set({ stopwatch: updated });
};

const init = async (stopwatch: StopwatchStorage): Promise<void> => {
  if (stopwatch) return;

  await chrome.storage.local.set({ stopwatch: storage });
};

(async () => {
  init(await data());
})();

export const StopwatchService = {
  data,
  resetList,
  setCurrent,
  addListItem,
};
