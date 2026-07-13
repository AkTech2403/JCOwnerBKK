import React, {Component} from 'react';
import {
  View,
  Image,
  ActivityIndicator,
  TouchableHighlight,
  Dimensions,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {Colors} from 'constant/appConstants';
import Carousel, {Pagination} from 'react-native-snap-carousel';

const width = Dimensions.get('window').width;

export default class SliderBox extends Component {
  constructor(props) {
    super(props);
    this.state = {
      currentImage: props.firstItem || 0,
      loading: [],
    };
    this.onCurrentImagePressedHandler =
      this.onCurrentImagePressedHandler.bind(this);
    this.onSnap = this.onSnap.bind(this);
    this._renderItem = this._renderItem.bind(this);
  }

  onCurrentImagePressedHandler() {
    if (this.props.onCurrentImagePressed) {
      this.props.onCurrentImagePressed(this.state.currentImage);
    }
  }

  onSnap(index) {
    this._ref.snapToItem(index);
    const {currentImageEmitter} = this.props;
    this.setState({currentImage: index}, () => {
      if (currentImageEmitter) {
        currentImageEmitter(this.state.currentImage);
      }
    });
  }

  _renderItem({item, index}) {
    const {
      ImageComponent,
      ImageComponentStyle = {},
      LoaderComponent,
      sliderBoxHeight,
      disableOnPress,
      resizeMethod,
      resizeMode,
      imageLoadingColor = Colors.white,
      underlayColor = 'transparent',
      activeOpacity = 0.85,
    } = this.props;
    return (
      <View
        style={{
          position: 'relative',
          justifyContent: 'center',
        }}>
        <TouchableHighlight
          key={index}
          underlayColor={underlayColor}
          disabled={disableOnPress}
          onPress={this.onCurrentImagePressedHandler}
          activeOpacity={activeOpacity}>
          <ImageComponent
            style={[
              {
                width: '100%',
                height: sliderBoxHeight || 200,
                alignSelf: 'center',
                marginTop: 10,
              },
              ImageComponentStyle,
            ]}
            source={typeof item === 'string' ? {uri: item} : item}
            resizeMethod={resizeMethod || 'cover'}
            resizeMode={resizeMode || 'contain'}
            onLoadEnd={() => {
              let t = this.state.loading;
              t[index] = true;
              this.setState({loading: t});
            }}
            {...this.props}
          />
        </TouchableHighlight>
        {!this.state.loading[index] && (
          <LoaderComponent
            index={index}
            size="large"
            color={imageLoadingColor}
            style={{
              position: 'absolute',
              alignSelf: 'center',
            }}
          />
        )}
      </View>
    );
  }

  get pagination() {
    const {currentImage} = this.state;
    const {
      images,
      dotStyle,
      dotColor,
      inactiveDotColor,
      paginationBoxStyle,
      paginationBoxVerticalPadding,
    } = this.props;
    return (
      <Pagination
        borderRadius={2}
        dotsLength={images.length}
        activeDotIndex={currentImage}
        dotStyle={dotStyle || s.dotStyle}
        dotColor={dotColor || colors.dotColors}
        inactiveDotColor={inactiveDotColor || colors.white}
        inactiveDotScale={0.8}
        carouselRef={this._ref}
        inactiveDotOpacity={0.8}
        tappableDots={!!this._ref}
        containerStyle={[
          s.paginationBoxStyle,
          paginationBoxVerticalPadding
            ? {paddingVertical: paginationBoxVerticalPadding}
            : {},
          paginationBoxStyle ? paginationBoxStyle : {},
        ]}
        {...this.props}
      />
    );
  }

  render() {
    const {
      images,
      circleLoop,
      autoplay,
      parentWidth,
      loopClonesPerSide,
      autoplayDelay,
      useScrollView,
      autoplayInterval,
    } = this.props;

    return (
      <>
        {this.state.currentImage !== 0 ? (
          <TouchableOpacity
            onPress={() => {
              if (this.state.currentImage > 0) {
                this._ref.snapToPrev();
              }
            }}
            style={s.imageRenderView}>
            <Image
              source={require('../assets/image/ic_back.png')}
              style={s.arrow}
            />
          </TouchableOpacity>
        ) : null}
        <View style={{justifyContent: 'center'}}>
          <Carousel
            autoplayDelay={autoplayDelay}
            autoplayInterval={autoplayInterval || 3000}
            layout={'default'}
            useScrollView={useScrollView}
            data={images}
            ref={c => (this._ref = c)}
            loop={circleLoop || false}
            enableSnap={true}
            autoplay={autoplay || false}
            itemWidth={parentWidth || width}
            sliderWidth={parentWidth || width}
            loopClonesPerSide={loopClonesPerSide || 5}
            renderItem={this._renderItem}
            onSnapToItem={index => this.onSnap(index)}
            {...this.props}
          />
          {/* {images.length > 1 && this.pagination} */}
        </View>
        {this.state.currentImage + 1 === images.length ? null : (
          <TouchableOpacity
            onPress={() => {
              if (this.state.currentImage < images.length - 1) {
                this._ref.snapToNext();
              }
            }}
            style={s.imageRenderViewRight}>
            <Image
              source={require('../assets/image/ic_back.png')}
              style={s.arrowRight}
            />
          </TouchableOpacity>
        )}
      </>
    );
  }
}

const colors = {
  dotColors: '#BDBDBD',
  white: '#FFFFFF',
};

SliderBox.defaultProps = {
  ImageComponent: Image,
  LoaderComponent: ActivityIndicator,
};

const s = StyleSheet.create({
  paginationBoxStyle: {
    position: 'absolute',
    bottom: 0,
    padding: 0,
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },
  dotStyle: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 0,
    padding: 0,
    margin: 0,
    backgroundColor: 'rgba(128, 128, 128, 0.92)',
  },
  arrow: {
    height: 25,
    width: 25,
    tintColor: Colors.yellow,
  },
  arrowRight: {
    height: 25,
    width: 25,
    tintColor: Colors.yellow,
    //position: 'absolute',
    //right: 30,
    transform: [{rotate: '180deg'}],
  },
  imageRenderView: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    top: 0,
    alignSelf: 'center',
    justifyContent: 'center',
    zIndex: 2000,
  },
  imageRenderViewRight: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    top: 0,
    alignSelf: 'center',
    justifyContent: 'center',
    zIndex: 2000,
  },
});
