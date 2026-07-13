import React, {useEffect, useState} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {View} from 'react-native';
import {RootState} from 'store';
import {setResponse} from 'store/common/response';
import useToast from 'hooks/useToast';

export default function APIResponse() {
  const dispatch = useDispatch();
  const {success, message, status} = useSelector(
    (state: RootState) => state.response,
  );
  const {showError, showSuccess} = useToast(onClose);

  const showResponse = () => {
    if (message) {
      if (success) showSuccess(message);
      else showError(message);
    }
  };

  useEffect(showResponse, [message]);

  function onClose() {
    dispatch(setResponse({message: undefined}));
  }

  return <View></View>;
}
