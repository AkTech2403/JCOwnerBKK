import {configureStore, combineReducers} from '@reduxjs/toolkit';
import {setupListeners} from '@reduxjs/toolkit/query';
import {
  persistReducer,
  persistStore,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import type {Storage} from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {MMKV} from 'react-native-mmkv';
import {api} from '../services/api';
import type {Reducer} from 'redux';
import {
  RESET_STATE_ACTION_TYPE,
  progress,
  response,
} from './common';
import {unauthenticatedMiddleware} from './common/unauthenticatedMiddleware';

const combinedReducer = combineReducers({
  progress,
  response,
  [api.reducerPath]: api.reducer,
});

export const rootReducer: Reducer<RootState> = (state, action) => {
  if (action.type === RESET_STATE_ACTION_TYPE) {
    state = {} as RootState;
  }

  return combinedReducer(state, action);
};

let mmkv: MMKV | null = null;
try {
  mmkv = new MMKV();
} catch (e) {
  console.warn('MMKV init failed, falling back to AsyncStorage', e);
}

export const reduxStorage: Storage = {
  setItem: (key, value) => {
    if (mmkv) {
      mmkv.set(key, value);
      return Promise.resolve(true);
    }
    return AsyncStorage.setItem(key, value).then(() => true);
  },
  getItem: key => {
    if (mmkv) {
      const value = mmkv.getString(key);
      return Promise.resolve(value);
    }
    return AsyncStorage.getItem(key);
  },
  removeItem: key => {
    if (mmkv) {
      mmkv.delete(key);
      return Promise.resolve();
    }
    return AsyncStorage.removeItem(key);
  },
};

const persistConfig = {
  key: 'root',
  storage: reduxStorage,
  whitelist: ['login'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware => {
    const middlewares = getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat([unauthenticatedMiddleware, api.middleware]);

    // if (__DEV__ && !process.env.JEST_WORKER_ID) {
    //   const createDebugger = require('redux-flipper').default;
    //   middlewares.push(createDebugger());
    // }

    return middlewares;
  },
});

const persistor = persistStore(store);

setupListeners(store.dispatch);
export type RootState = ReturnType<typeof combinedReducer>;

export {store, persistor};
