import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {TOTAL, VideoAGP} from './Video';

registerRoot(() => <Composition id="Aufgabe" component={VideoAGP} durationInFrames={Math.round(TOTAL * 60)} fps={60} width={1920} height={1080} />);
