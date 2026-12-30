import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {TOTAL, VideoAKD} from './Video';

registerRoot(() => <Composition id="Aufgabe" component={VideoAKD} durationInFrames={Math.round(TOTAL * 60)} fps={60} width={1920} height={1080} />);
