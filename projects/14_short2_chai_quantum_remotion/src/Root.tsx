import React from 'react';import {Composition} from 'remotion';import {Short2} from './Short2';import {END} from './time';
export const Root:React.FC=()=>(<><Composition id="Short2" component={Short2} durationInFrames={Math.ceil(END*30)} fps={30} width={1080} height={1920} defaultProps={{guides:false}}/></>);
