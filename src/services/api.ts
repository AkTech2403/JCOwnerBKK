import AsyncStorage from '@react-native-async-storage/async-storage';
import { BaseQueryFn, createApi } from '@reduxjs/toolkit/query/react';
import axios, { AxiosError } from 'axios';
import { API_URL, LocalStorage, TEST_API_URL } from '../constant/appConstants';
import { hideProgress, showProgress } from '../store/common/progress';
import { setResponse } from '../store/common/response';
import autoLogin from "../utils/helpers/autoLogin";
import { getVersion, getBundleId } from 'react-native-device-info';
let isAutoLoginExecuted = false;

let axiosInstance: ReturnType<typeof axios.create> | null = null;

const getAxiosInstance = () => {
  if (!axiosInstance) {
    axiosInstance = axios.create({
      baseURL: API_URL,
      headers: {
        Accept: 'application/json',
        PackageId: getBundleId(),
        Version: getVersion(),
      },
    });
  }
  return axiosInstance;
};

const getToken = async () => {
  try {
    const token = await AsyncStorage.getItem(LocalStorage);
    return token;
  } catch (e) {
    console.log(e);
  }
};

const axiosBaseQuery =
  (): BaseQueryFn<any> =>
    async (requestOpts, { getState, dispatch }) => {
      try {
        dispatch(showProgress());
        //const token = (getState() as RootState).login.token;
        const token = await getToken();
        const response = await getAxiosInstance()({
          ...requestOpts,
          headers: {
            Authorization: `Bearer ${token}`,
            ...requestOpts.headers,
          },
        });
        const { result, message, success } = response.data ?? {};
        dispatch(setResponse({ message, status: response?.status, success }));
        dispatch(hideProgress());
        const combineResult = { ...result, message, success };
        return { data: combineResult };
      } catch (axiosError) {
        const err = axiosError as AxiosError;
        const { message }: any = err.response?.data;
        /* if (err.response!.status === 401 && !isAutoLoginExecuted) {
          isAutoLoginExecuted = true;
          autoLogin();
        } */
        dispatch(hideProgress());
        dispatch(
          setResponse({
            message: message,
            status: err.response!.status,
            success: false,
          }),
        );
        return {
          error: { status: err.response?.status, message: message, success: false },
        };
      }
    };

export const api = createApi({
  baseQuery: axiosBaseQuery(),
  endpoints: () => ({}),
});
