import moment from 'moment';
import { AppConstant } from '../../constant/appConstants';

export const getCurrentDate = () => {
  return moment().toDate();
};

export const getMomentDate = (date: any) => {
  return moment(date, [
    AppConstant.API_DATE_FORMAT,
    AppConstant.DATE_DISPLAY_FORMAT,
    'YYYY-MM-DD hh:mm:ss',
  ]);
};

export const convertToDate = (date: any) => {
  return getMomentDate(date).toDate();
};

export const formatDisplayDateTime = (date: any) => {
  if (date) {
    return moment(date, AppConstant.API_DATE_FORMAT).format(
      `${AppConstant.DATE_TIME_DISPLAY_FORMAT}`,
    );
  }

  return '';
};

export const formatDisplayDate = (date: any) => {
  if (date) {
    return moment(date, AppConstant.API_DATE_FORMAT).format(
      `${AppConstant.DATE_DISPLAY_FORMAT}`,
    );
  }

  return '';
};

export const formatTime = (date: any) => {
  if (date) {
    return moment(date, AppConstant.TIME_DISPLAY_FORMAT).format(
      `${AppConstant.TIME_DISPLAY_FORMAT}`,
    );
  }

  return '';
};

export const firstDay = () => {
  const date = new Date();
  const start_date = moment(date)
    .startOf('month')
    .format(`${AppConstant.REPORT_API_FORMAT}`);
  const first = new Date(start_date);
  return first;
};

export const getReportAPIDateFormat = (date: any) => {
  if (date) {
    return moment(date, AppConstant.REPORT_API_FORMAT).format(
      `${AppConstant.REPORT_API_FORMAT}`,
    );
  }

  return '';
};

export const formatDisplayTime = (datetime: string) => {
  return new Date(datetime).toLocaleTimeString('en-GB');
};
