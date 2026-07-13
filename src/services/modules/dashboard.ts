import { api } from 'services/api';

export type Agent = {
  userData: null;
  token: null;
  result: any;
};

export const dashboardApi = api.injectEndpoints({
  endpoints: build => ({
    login: build.mutation<Agent, any>({
      query: data => ({
        url: 'api/Login/Login',
        method: 'POST',
        data: data,
        headers: {
          'Content-Type': 'application/json',
        },
      }),
    }),
    getLocationPaymentList: build.mutation<Agent, any>({
      query: data => ({
        url: 'api/Order/GetLocationPaymentList',
        method: 'POST',
        data: data,
        headers: {
          'Content-Type': 'application/json',
        },
      }),
    }),
    getLocationPaymentDetail: build.mutation<Agent, any>({
      query: data => ({
        url: 'api/Order/GetLocationPaymentDetail',
        method: 'POST',
        data: data,
        headers: {
          'Content-Type': 'application/json',
        },
      }),
    }),
    getCommissionDetails: build.mutation<Agent, any>({
      query: data => ({
        url: 'api/Order/GetCommissionDetails',
        method: 'POST',
        data: data,
        headers: {
          'Content-Type': 'application/json',
        },
      }),
    }),
    getRoleCommissionDetail: build.mutation<Agent, any>({
      query: data => ({
        url: 'api/Order/GetRoleCommissionDetail',
        method: 'POST',
        data: data,
        headers: {
          'Content-Type': 'application/json',
        },
      }),
    }),
    getExpensesDetail: build.mutation<Agent, any>({
      query: data => ({
        url: 'api/Order/GetExpensesDetail',
        method: 'POST',
        data: data,
        headers: {
          'Content-Type': 'application/json',
        },
      }),
    }),
    getStockReport: build.mutation<Agent, any>({
      query: data => ({
        url: 'api/Order/GetStockReport',
        method: 'POST',
        data: data,
        headers: {
          'Content-Type': 'application/json',
        },
      }),
    }),
    getBookedResourceList: build.mutation<Agent, any>({
      query: data => ({
        url: 'api/Order/GetBookedResourceList',
        method: 'POST',
        data: data,
        headers: {
          'Content-Type': 'application/json',
        },
      }),
    }),
    getDayOpenDate: build.mutation<Agent, any>({
      query: data => ({
        url: 'api/Order/GetDayOpenDate',
        method: 'POST',
        data: data,
        headers: {
          'Content-Type': 'application/json',
        },
      }),
    }),
    getPaymentSummary: build.mutation<Agent, any>({
      query: data => ({
        url: 'api/Order/GetPaymentSummary',
        method: 'POST',
        data: data,
        headers: {
          'Content-Type': 'application/json',
        },
      }),
    }),
    verifyAppVersion: build.mutation<Agent, any>({
      query: () => {
        return {
          url: 'api/Login/VerifyMobileVersion',
          method: 'post',
          data: {},
        };
      },
    }),
    changePassword: build.mutation<Agent, any>({
      query: data => ({
        url: 'api/Login/ChangePassword',
        method: 'POST',
        data: data,
        headers: {
          accept: '*/*',
          'Content-Type': 'application/json',
        },
      }),
    }),
    getMobileAppList: build.mutation<Agent, any>({
      query: data => ({
        url: 'api/Login/GetMobileAppList',
        method: 'POST',
        data: data,
        headers: {
          accept: '*/*',
          'Content-Type': 'application/json',
        },
      }),
    }),
  }),
  overrideExisting: true,
});

export const {
  useLoginMutation,
  useGetLocationPaymentListMutation,
  useGetCommissionDetailsMutation,
  useGetLocationPaymentDetailMutation,
  useGetRoleCommissionDetailMutation,
  useGetExpensesDetailMutation,
  useGetStockReportMutation,
  useGetBookedResourceListMutation,
  useGetDayOpenDateMutation,
  useGetPaymentSummaryMutation,
  useChangePasswordMutation,
  useGetMobileAppListMutation
} = dashboardApi;
