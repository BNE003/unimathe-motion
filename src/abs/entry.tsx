import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {TOTAL, VideoABS} from './Video';

registerRoot(() => <Composition id="Aufgabe" component={VideoABS} durationInFrames={Math.round(TOTAL * 60)} fps={60} width={1920} height={1080} />);
