import { StopwatchProps } from '@/core/types/stopwatch';

interface StopwatchStorage {
  list: StopwatchProps[];
  current: StopwatchProps | null;
}

const storage: StopwatchStorage = {
  list: [],
  current: null,
};

const data = async (): Promise<StopwatchStorage> => {
  const { stopwatch } = await chrome.storage.local.get('stopwatch');
  return stopwatch ?? storage;
};

const setCurrent = async (stopwatch: StopwatchProps): Promise<void> => {
  const currentData = await data();
  const updated = { ...currentData, current: stopwatch };
  await chrome.storage.local.set({ stopwatch: updated });
};

const addListItem = async (stopwatch: StopwatchProps): Promise<void> => {
  const { list, ...rest } = await data();
  const updated = { ...rest, list: [...list, stopwatch] };
  await chrome.storage.local.set({ stopwatch: updated });
};

const resetList = async (): Promise<void> => {
  const currentData = await data();
  const updated = { ...currentData, list: [] };
  await chrome.storage.local.set({ stopwatch: updated });
};

const init = async (): Promise<void> => {
  if (await data()) return;
  await chrome.storage.local.set({ stopwatch: storage });
};

(async () => {
  await init();
})();

export const StopwatchService = {
  data,
  resetList,
  setCurrent,
  addListItem,
};
