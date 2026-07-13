import {Dimensions} from 'react-native';
const SCREEN_HEIGHT = Dimensions.get('window').height;
const SCREEN_WIDTH = Dimensions.get('window').width;
import {
  widthPercentageToDP,
  heightPercentageToDP,
  listenOrientationChange,
  removeOrientationListener,
} from 'react-native-responsive-screen';

const Colors = {
  white: "#FFFFFF",
  black: "#000000",
  yellow: "#EDD68E",
  yellowBackground: "#E6DA77",
  lightGreen: "#CEEC17",
  red: "red",
  selectPhotoSubText: "#999999",
  calculation: "#110D0E",
  modalBackground: "#1F1F1F",
  brown: "#4D0000",
  brownDark: "#1A0000",
  transparent: "rgba(52, 52, 52, 0.1)",
  dashBoardDateBackGround: "#340000",
  redCost: "#FF0707"
};

const Screen = {
  height: SCREEN_HEIGHT,
  width: SCREEN_WIDTH,
  wp: widthPercentageToDP,
  hp: heightPercentageToDP,
  scale: Dimensions.get('window').scale,
  fontScale: Dimensions.get('window').fontScale,
  OrientationChange: listenOrientationChange,
  OrientationListener: removeOrientationListener,
};

const Fonts = {
  Regular_Koulen: 'Koulen-Regular',
  Bold_KumbhSans: 'KumbhSans-Bold',
  ExtraBold_KumbhSans: 'KumbhSans-ExtraBold',
  Medium_KumbhSans: 'KumbhSans-Medium',
  Regular_KumbhSans: 'KumbhSans-Regular',
  SemiBold_KumbhSans: 'KumbhSans-SemiBold',
  Thin_KumbhSans: 'KumbhSans-Thin',
  Light_KumbhSans: 'KumbhSans-Light',
  ExtraLight_KumbhSans: 'KumbhSans-ExtraLight',
  Bold_Mohave: 'Mohave-Bold',
  Light_Mohave: 'Mohave-Light',
  Medium_Mohave: 'Mohave-Medium',
  Regular_Mohave: 'Mohave-Regular',
  SemiBold_Mohave: 'Mohave-SemiBold',
  Regular_MySoul: 'MySoul-Regular',
  Regular_GildaDisplay: 'GildaDisplay-Regular',
};

const AppConstant = {
  DATE_FORMAT: "dd/MM/yyyy",
  API_DATE_FORMAT: "YYYY-MM-DD hh:mm:ss",
  DATE_TIME_DISPLAY_FORMAT: "DD/MM/yyyy hh:mm A",
  DATE_DISPLAY_FORMAT: "DD/MM/yyyy",
  TIME_DISPLAY_FORMAT: "HH:mm",
  REPORT_API_FORMAT: "YYYY-MM-DD"
};

const ClubImages = [
  {id: 1, name: 'Jalwa', image: require('../assets/image/jalwa_club.jpg')},
  {id: 1, name: 'Thalaiva', image: require('../assets/image/thaliva_club.jpg')},
];

const Celebration = [
  {key: '1', value: 'Birthday Celebration', label: 'Birthday Celebration'},
  {key: '2', value: 'Celebration 2', label: 'Celebration 2'},
  {key: '3', value: 'Celebration 3', label: 'Celebration 2'},
];

const Club = [
  {key: '1', value: 'Jalwa Club', label: 'Jalwa Club'},
  {key: '2', value: 'Thalaiva Club', label: 'Thalaiva Club'},
];

const Stage = [
  {key: '1', value: 'Celebration Stage - 01', label: 'Celebration Stage - 01'},
  {key: '2', value: 'Celebration Stage - 02', label: 'Celebration Stage - 02'},
  {key: '3', value: 'Celebration Stage - 03', label: 'Celebration Stage - 03'},
];

const Resource = [
  {key: '1', value: '1', label: '1'},
  {key: '2', value: '1', label: '1'},
];

const EventImages = [
  {text: 'cat', value: 'https://i.imgur.com/CzXTtJV.jpg'},
  {text: 'dog', value: 'https://i.imgur.com/OB0y6MR.jpg'},
  {
    text: 'cheetah',
    value: 'https://farm2.staticflickr.com/1533/26541536141_41abe98db3_z_d.jpg',
  },
  {
    text: 'bird',
    value: 'https://farm4.staticflickr.com/3075/3168662394_7d7103de7d_z_d.jpg',
  },
  {
    text: 'whale',
    value: 'https://farm9.staticflickr.com/8505/8441256181_4e98d8bff5_z_d.jpg',
  },
  {text: 'bridge', value: 'https://i.imgur.com/OnwEDW3.jpg'},
  {
    text: 'lighthouse',
    value: 'https://farm3.staticflickr.com/2220/1572613671_7311098b76_z_d.jpg',
  },
  {
    text: 'airplane',
    value: 'https://farm6.staticflickr.com/5590/14821526429_5c6ea60405_z_d.jpg',
  },
  {
    text: 'sailboat',
    value: 'https://farm7.staticflickr.com/6089/6115759179_86316c08ff_z_d.jpg',
  },
  {
    text: 'cello',
    value: 'https://farm2.staticflickr.com/1090/4595137268_0e3f2b9aa7_z_d.jpg',
  },
  {
    text: 'piano',
    value: 'https://farm4.staticflickr.com/3224/3081748027_0ee3d59fea_z_d.jpg',
  },
  {
    text: 'apple',
    value: 'https://farm8.staticflickr.com/7377/9359257263_81b080a039_z_d.jpg',
  },
  {
    text: 'flower',
    value: 'https://farm9.staticflickr.com/8295/8007075227_dc958c1fe6_z_d.jpg',
  },
  {
    text: 'mushroom',
    value: 'https://farm2.staticflickr.com/1449/24800673529_64272a66ec_z_d.jpg',
  },
  {
    text: 'coffee',
    value: 'https://farm4.staticflickr.com/3752/9684880330_9b4698f7cb_z_d.jpg',
  },
  {
    text: 'wine',
    value: 'https://farm4.staticflickr.com/3827/11349066413_99c32dee4a_z_d.jpg',
  },
];

const ImagePreURL = 'https://api.clubjalwa.com/';

const JalvaMoneyAndPhoto = {
  MONEY: 'JalwaMoney',
  PHOTO: 'PhotoOnScreen',
  VIP_SERVICE: 'PersonalBodyguard,PersonalCompanion',
  REQUEST_SONG: 'RequestSong',
};

const DropDownEnum = {
  PHOTO_SHOOT: 'Photoshoot',
  REUNION: 'FriendsReUnionGetTogether',
  BIRTHDAY: 'Birthday Celebration',
  PICK_DROP: 'PickDrop',
  PRIVATE_PARTY: 'Bad Boyz Private Party',
  PRIVATE_PARTY_GROUP: 'BadBoyzPrivatePartyGroup',
};

const PersonType = {
  AGENT: 'Agent',
  CUSTOMER: 'Customer',
};

const BankOption = [
  {
    id: '1',
    label: 'From Thai Bank',
    value: 'ThaiBank',
    selected: false,
    labelStyle: {
      fontSize: 16,
      color: Colors.black,
      fontFamily: Fonts.Medium_KumbhSans,
    },
  },
  {
    id: '2',
    label: 'From Overseas Bank',
    value: 'OverseasBank',
    selected: false,
    labelStyle: {
      fontSize: 16,
      color: Colors.black,
      fontFamily: Fonts.Medium_KumbhSans,
    },
  },
];

const LocalStorage = "USER_TOKEN";
const LoginCred = "LOGIN_CRED";

const API_URL = "https://api-bkk.clubjalwa.com/";
const TEST_API_URL = "https://api.nifty-bhaskara.103-177-225-105.plesk.page/";

export {
  Colors,
  AppConstant,
  Screen,
  Fonts,
  ClubImages,
  Celebration,
  Club,
  Stage,
  Resource,
  EventImages,
  ImagePreURL,
  JalvaMoneyAndPhoto,
  DropDownEnum,
  PersonType,
  BankOption,
  LocalStorage,
  LoginCred,
  API_URL,
  TEST_API_URL,
};
