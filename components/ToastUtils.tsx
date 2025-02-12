import Toast from 'react-native-toast-message';

export const showToast = (type: 'success' | 'error' | 'info', message: string) => {
  Toast.show({
    type: type,
    text1: message,
    position: 'top',
    visibilityTime: 4000, // Toast disappears after 3 seconds
    autoHide: true,
    topOffset: 50,
  });
};
