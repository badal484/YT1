import React from 'react';import {Composition} from 'remotion';import {Short} from './Short';import {Thumb} from './Thumb';import cues from './data/cues.json';
const N=Math.ceil(cues.end*30);
export const Root:React.FC=()=>(<>
 <Composition id="ShortA" component={Short} durationInFrames={N} fps={30} width={1080} height={1920} defaultProps={{vfx:false,guides:false}}/>
 <Composition id="ShortB" component={Short} durationInFrames={N} fps={30} width={1080} height={1920} defaultProps={{vfx:true,guides:false}}/>
 <Composition id="Thumb1" component={Thumb} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{v:1}}/>
 <Composition id="Thumb2" component={Thumb} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{v:2}}/>
</>);
