import React from 'react';
import {Image} from 'react-native';

type ImageProps = any & {
  source: string;
  style: any;
  resizeMode: string;
};

const ImageView = ({source, style, resizeMode}: ImageProps) => {
  return <Image source={source} resizeMode={resizeMode} style={style} />;
};

export default ImageView;
